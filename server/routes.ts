import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  categorizeContent, 
  moderateContent, 
  aiSearch, 
  generateTopicImage,
  estimateTokens 
} from "./openai";
import { 
  insertTopicSchema, 
  insertSubtopicSchema, 
  insertNoteSchema 
} from "@shared/schema";
import Stripe from "stripe";

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('Missing required Stripe secret: STRIPE_SECRET_KEY');
}

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2023-10-16",
});

const FREE_TIER_LIMITS = {
  maxNotes: 25,
  maxAISearches: 10,
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Usage and subscription routes
  app.get('/api/user/usage', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const usage = await storage.getUserUsage(userId);
      res.json(usage);
    } catch (error) {
      console.error("Error fetching usage:", error);
      res.status(500).json({ message: "Failed to fetch usage data" });
    }
  });

  // Check if user can perform action based on tier limits
  async function checkUsageLimits(userId: string, action: 'note' | 'aiSearch') {
    const usage = await storage.getUserUsage(userId);
    
    if (usage.subscriptionTier === 'pro') {
      return true; // Pro users have unlimited access
    }
    
    if (action === 'note' && usage.noteCount >= FREE_TIER_LIMITS.maxNotes) {
      return false;
    }
    
    if (action === 'aiSearch' && usage.aiSearchCount >= FREE_TIER_LIMITS.maxAISearches) {
      return false;
    }
    
    return true;
  }

  // Subscription management
  app.post('/api/create-subscription', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (!user?.email) {
        return res.status(400).json({ message: 'User email required for subscription' });
      }

      // Check if user already has active subscription
      if (user.stripeSubscriptionId) {
        const subscription = await stripe.subscriptions.retrieve(user.stripeSubscriptionId);
        
        if (subscription.status === 'active') {
          return res.json({
            subscriptionId: subscription.id,
            clientSecret: subscription.latest_invoice?.payment_intent?.client_secret,
          });
        }
      }

      // Create or retrieve customer
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripe.customers.create({
          email: user.email,
          name: `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.email,
        });
        customerId = customer.id;
        await storage.updateUserSubscription(userId, { stripeCustomerId: customerId });
      }

      // Create subscription
      const subscription = await stripe.subscriptions.create({
        customer: customerId,
        items: [{
          price: process.env.STRIPE_PRICE_ID, // Set this in environment variables
        }],
        payment_behavior: 'default_incomplete',
        expand: ['latest_invoice.payment_intent'],
      });

      await storage.updateUserSubscription(userId, {
        stripeSubscriptionId: subscription.id,
        subscriptionStatus: subscription.status,
        subscriptionTier: 'pro',
      });

      res.json({
        subscriptionId: subscription.id,
        clientSecret: subscription.latest_invoice?.payment_intent?.client_secret,
      });
    } catch (error: any) {
      console.error("Error creating subscription:", error);
      res.status(500).json({ message: "Failed to create subscription: " + error.message });
    }
  });

  // Topic routes
  app.get('/api/topics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const topics = await storage.getTopics(userId);
      res.json(topics);
    } catch (error) {
      console.error("Error fetching topics:", error);
      res.status(500).json({ message: "Failed to fetch topics" });
    }
  });

  app.get('/api/topics/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const topic = await storage.getTopicById(id, userId);
      
      if (!topic) {
        return res.status(404).json({ message: "Topic not found" });
      }
      
      res.json(topic);
    } catch (error) {
      console.error("Error fetching topic:", error);
      res.status(500).json({ message: "Failed to fetch topic" });
    }
  });

  app.post('/api/topics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const topicData = insertTopicSchema.parse({ ...req.body, userId });
      
      // AI categorization and moderation
      const [categorization, moderation] = await Promise.all([
        categorizeContent(topicData.title, topicData.description || ""),
        moderateContent(topicData.title, topicData.description || "")
      ]);
      
      if (moderation.flagged) {
        return res.status(400).json({ 
          message: "Content violates our policies", 
          details: moderation.reasoning 
        });
      }
      
      // Generate image if not provided
      let imageUrl = topicData.imageUrl;
      if (!imageUrl) {
        imageUrl = await generateTopicImage(topicData.title, topicData.description);
      }
      
      const topic = await storage.createTopic({
        ...topicData,
        imageUrl,
        aiSuggestedCategory: categorization.category,
        aiConfidenceScore: categorization.confidence,
      });
      
      res.json(topic);
    } catch (error) {
      console.error("Error creating topic:", error);
      res.status(500).json({ message: "Failed to create topic" });
    }
  });

  app.put('/api/topics/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      const updates = insertTopicSchema.partial().parse(req.body);
      
      const topic = await storage.updateTopic(id, userId, updates);
      res.json(topic);
    } catch (error) {
      console.error("Error updating topic:", error);
      res.status(500).json({ message: "Failed to update topic" });
    }
  });

  app.delete('/api/topics/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { id } = req.params;
      
      await storage.deleteTopic(id, userId);
      res.json({ message: "Topic deleted successfully" });
    } catch (error) {
      console.error("Error deleting topic:", error);
      res.status(500).json({ message: "Failed to delete topic" });
    }
  });

  // Subtopic routes
  app.get('/api/topics/:topicId/subtopics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { topicId } = req.params;
      const subtopics = await storage.getSubtopics(topicId, userId);
      res.json(subtopics);
    } catch (error) {
      console.error("Error fetching subtopics:", error);
      res.status(500).json({ message: "Failed to fetch subtopics" });
    }
  });

  app.post('/api/subtopics', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const subtopicData = insertSubtopicSchema.parse({ ...req.body, userId });
      
      const subtopic = await storage.createSubtopic(subtopicData);
      res.json(subtopic);
    } catch (error) {
      console.error("Error creating subtopic:", error);
      res.status(500).json({ message: "Failed to create subtopic" });
    }
  });

  // Note routes
  app.get('/api/notes', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { topicId, subtopicId } = req.query;
      
      const notes = await storage.getNotes(
        userId, 
        topicId as string, 
        subtopicId as string
      );
      res.json(notes);
    } catch (error) {
      console.error("Error fetching notes:", error);
      res.status(500).json({ message: "Failed to fetch notes" });
    }
  });

  app.post('/api/notes', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      
      // Check usage limits
      const canCreate = await checkUsageLimits(userId, 'note');
      if (!canCreate) {
        return res.status(403).json({ 
          message: "Note limit reached for free tier. Upgrade to Pro for unlimited notes." 
        });
      }
      
      const noteData = insertNoteSchema.parse({ ...req.body, userId });
      
      // Content moderation
      const moderation = await moderateContent(noteData.title, noteData.content);
      
      if (moderation.flagged) {
        return res.status(400).json({ 
          message: "Content violates our policies", 
          details: moderation.reasoning 
        });
      }
      
      const note = await storage.createNote({
        ...noteData,
        moderationStatus: "approved",
      });
      
      // Increment user note count
      await storage.incrementNoteCount(userId);
      
      res.json(note);
    } catch (error) {
      console.error("Error creating note:", error);
      res.status(500).json({ message: "Failed to create note" });
    }
  });

  // AI search routes
  app.post('/api/ai/search', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { query, context } = req.body;
      
      // Check usage limits
      const canSearch = await checkUsageLimits(userId, 'aiSearch');
      if (!canSearch) {
        return res.status(403).json({ 
          message: "AI search limit reached for free tier. Upgrade to Pro for unlimited searches." 
        });
      }
      
      // Get user's content for context
      const [topics, notes] = await Promise.all([
        storage.getTopics(userId),
        storage.getNotes(userId)
      ]);
      
      const userContent = [
        ...topics.map(t => ({ id: t.id, title: t.title, content: t.description || "" })),
        ...notes.map(n => ({ id: n.id, title: n.title, content: n.content }))
      ];
      
      const response = await aiSearch(query, userContent, context);
      const tokensUsed = estimateTokens(query + response.response);
      
      // Record search
      await storage.recordAISearch(userId, query, response.response, tokensUsed);
      await storage.incrementAISearchCount(userId);
      
      res.json(response);
    } catch (error) {
      console.error("Error performing AI search:", error);
      res.status(500).json({ message: "Failed to perform AI search" });
    }
  });

  // Search routes
  app.get('/api/search', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { q } = req.query;
      
      if (!q || typeof q !== 'string') {
        return res.status(400).json({ message: "Search query required" });
      }
      
      const results = await storage.searchContent(userId, q);
      res.json(results);
    } catch (error) {
      console.error("Error performing search:", error);
      res.status(500).json({ message: "Failed to perform search" });
    }
  });

  app.get('/api/search/recent', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const searches = await storage.getRecentSearches(userId, 10);
      res.json(searches);
    } catch (error) {
      console.error("Error fetching recent searches:", error);
      res.status(500).json({ message: "Failed to fetch recent searches" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
