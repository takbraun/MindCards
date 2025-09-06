import OpenAI from "openai";

if (!process.env.OPENAI_API_KEY) {
  throw new Error("OPENAI_API_KEY environment variable is required");
}

// the newest OpenAI model is "gpt-5" which was released August 7, 2025. do not change this unless explicitly requested by the user
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export interface CategorySuggestion {
  category: string;
  confidence: number;
  reasoning: string;
  suggestedTags: string[];
}

export interface ContentModerationResult {
  flagged: boolean;
  categories: string[];
  severity: "low" | "medium" | "high";
  reasoning: string;
}

export interface SimilarityResult {
  contentId: string;
  title: string;
  similarity: number;
  reasoning: string;
}

export interface AIResponse {
  response: string;
  suggestions: string[];
  relatedTopics: string[];
}

// Categorize content using AI
export async function categorizeContent(
  title: string, 
  content: string
): Promise<CategorySuggestion> {
  try {
    const prompt = `Analyze the following content and suggest the most appropriate category, confidence level (0-100), reasoning, and relevant tags.

Title: ${title}
Content: ${content}

Respond with JSON in this exact format: {
  "category": "string",
  "confidence": number,
  "reasoning": "string",
  "suggestedTags": ["tag1", "tag2", "tag3"]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert knowledge categorization system. Analyze content and provide precise categorization with high confidence scores for clear matches."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      category: result.category || "General",
      confidence: Math.max(0, Math.min(100, result.confidence || 0)),
      reasoning: result.reasoning || "No reasoning provided",
      suggestedTags: Array.isArray(result.suggestedTags) ? result.suggestedTags : []
    };
  } catch (error) {
    console.error("Error categorizing content:", error);
    return {
      category: "General",
      confidence: 0,
      reasoning: "Failed to analyze content",
      suggestedTags: []
    };
  }
}

// Moderate content for policy violations
export async function moderateContent(
  title: string,
  content: string
): Promise<ContentModerationResult> {
  try {
    // First use OpenAI's built-in moderation
    const moderationResponse = await openai.moderations.create({
      input: `${title}\n\n${content}`,
    });

    const moderation = moderationResponse.results[0];
    
    if (moderation.flagged) {
      const flaggedCategories = Object.entries(moderation.categories)
        .filter(([_, flagged]) => flagged)
        .map(([category, _]) => category);

      return {
        flagged: true,
        categories: flaggedCategories,
        severity: "high",
        reasoning: "Content flagged by OpenAI moderation system"
      };
    }

    // Additional custom moderation check
    const customPrompt = `Analyze this content for potential policy violations including but not limited to:
- Sexual content
- Violence or harmful content
- Harassment or hate speech
- Illegal activities
- Spam or misleading information
- Copyright violations

Title: ${title}
Content: ${content}

Respond with JSON: {
  "flagged": boolean,
  "categories": ["category1", "category2"],
  "severity": "low|medium|high",
  "reasoning": "string"
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a content moderation expert. Be thorough but fair in identifying policy violations."
        },
        {
          role: "user",
          content: customPrompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.1,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      flagged: result.flagged || false,
      categories: Array.isArray(result.categories) ? result.categories : [],
      severity: ["low", "medium", "high"].includes(result.severity) ? result.severity : "low",
      reasoning: result.reasoning || "Content appears to comply with policies"
    };
  } catch (error) {
    console.error("Error moderating content:", error);
    return {
      flagged: false,
      categories: [],
      severity: "low",
      reasoning: "Failed to analyze content for moderation"
    };
  }
}

// Find similar content
export async function findSimilarContent(
  searchContent: string,
  existingContent: Array<{id: string, title: string, content: string}>
): Promise<SimilarityResult[]> {
  try {
    if (existingContent.length === 0) {
      return [];
    }

    const contentSummary = existingContent.map(item => 
      `ID: ${item.id}\nTitle: ${item.title}\nContent: ${item.content.substring(0, 200)}...`
    ).join("\n\n");

    const prompt = `Find the most similar content to the search query from the existing content below. Rank by similarity and provide reasoning.

Search Query: ${searchContent}

Existing Content:
${contentSummary}

Respond with JSON array of the top 5 most similar items: [
  {
    "contentId": "string",
    "title": "string", 
    "similarity": number (0-100),
    "reasoning": "string"
  }
]`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are an expert at finding semantic similarity between content. Focus on conceptual relationships, not just keyword matching."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.2,
    });

    const result = JSON.parse(response.choices[0].message.content || "[]");
    const results = Array.isArray(result) ? result : result.results || [];
    
    return results
      .map((item: any) => ({
        contentId: item.contentId || "",
        title: item.title || "",
        similarity: Math.max(0, Math.min(100, item.similarity || 0)),
        reasoning: item.reasoning || ""
      }))
      .filter((item: SimilarityResult) => item.similarity > 30)
      .sort((a: SimilarityResult, b: SimilarityResult) => b.similarity - a.similarity)
      .slice(0, 5);
  } catch (error) {
    console.error("Error finding similar content:", error);
    return [];
  }
}

// AI-powered search and chat
export async function aiSearch(
  query: string,
  userContent: Array<{id: string, title: string, content: string}>,
  context?: string
): Promise<AIResponse> {
  try {
    const contentContext = userContent.length > 0 
      ? userContent.map(item => `${item.title}: ${item.content.substring(0, 300)}...`).join("\n\n")
      : "No content available";

    const prompt = `You are an AI assistant helping with knowledge management. Answer the user's query based on their existing content and provide helpful suggestions.

User Query: ${query}

User's Knowledge Base:
${contentContext}

${context ? `Additional Context: ${context}` : ""}

Respond with JSON: {
  "response": "Direct answer to the user's query",
  "suggestions": ["suggestion1", "suggestion2", "suggestion3"],
  "relatedTopics": ["topic1", "topic2", "topic3"]
}`;

    const response = await openai.chat.completions.create({
      model: "gpt-5",
      messages: [
        {
          role: "system",
          content: "You are a knowledgeable AI assistant specializing in helping users organize and understand their personal knowledge base. Be helpful, accurate, and provide actionable suggestions."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      response: result.response || "I couldn't find relevant information to answer your query.",
      suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
      relatedTopics: Array.isArray(result.relatedTopics) ? result.relatedTopics : []
    };
  } catch (error) {
    console.error("Error performing AI search:", error);
    return {
      response: "Sorry, I encountered an error while processing your query.",
      suggestions: [],
      relatedTopics: []
    };
  }
}

// Generate topic image suggestions
export async function generateTopicImage(topicTitle: string, description?: string): Promise<string> {
  try {
    const prompt = `Create a modern, minimalist illustration for a knowledge topic called "${topicTitle}"${description ? ` about ${description}` : ""}. Style: clean geometric shapes, subtle gradients, professional color palette with dark theme compatibility. No text in image.`;

    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      n: 1,
      size: "1024x1024",
      quality: "standard",
    });

    return response.data[0].url || "";
  } catch (error) {
    console.error("Error generating topic image:", error);
    return "";
  }
}

// Count tokens for billing/usage tracking
export function estimateTokens(text: string): number {
  // Rough estimation: ~4 characters per token for English text
  return Math.ceil(text.length / 4);
}
