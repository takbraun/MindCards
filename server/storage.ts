import {
  users,
  topics,
  subtopics,
  notes,
  aiSearches,
  connections,
  type User,
  type UpsertUser,
  type Topic,
  type InsertTopic,
  type Subtopic,
  type InsertSubtopic,
  type Note,
  type InsertNote,
  type AISearch,
  type Connection,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql, count, gte } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  updateUserSubscription(userId: string, subscriptionData: {
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    subscriptionStatus?: string;
    subscriptionTier?: string;
  }): Promise<User>;
  
  // Usage tracking
  incrementNoteCount(userId: string): Promise<void>;
  incrementAISearchCount(userId: string): Promise<void>;
  resetMonthlyUsage(userId: string): Promise<void>;
  getUserUsage(userId: string): Promise<{
    noteCount: number;
    aiSearchCount: number;
    subscriptionTier: string;
  }>;
  
  // Topic operations
  getTopics(userId: string): Promise<Topic[]>;
  getTopicById(id: string, userId: string): Promise<Topic | undefined>;
  createTopic(topic: InsertTopic): Promise<Topic>;
  updateTopic(id: string, userId: string, updates: Partial<InsertTopic>): Promise<Topic>;
  deleteTopic(id: string, userId: string): Promise<void>;
  
  // Subtopic operations
  getSubtopics(topicId: string, userId: string): Promise<Subtopic[]>;
  createSubtopic(subtopic: InsertSubtopic): Promise<Subtopic>;
  updateSubtopic(id: string, userId: string, updates: Partial<InsertSubtopic>): Promise<Subtopic>;
  deleteSubtopic(id: string, userId: string): Promise<void>;
  
  // Note operations
  getNotes(userId: string, topicId?: string, subtopicId?: string): Promise<Note[]>;
  getNoteById(id: string, userId: string): Promise<Note | undefined>;
  createNote(note: InsertNote): Promise<Note>;
  updateNote(id: string, userId: string, updates: Partial<InsertNote>): Promise<Note>;
  deleteNote(id: string, userId: string): Promise<void>;
  
  // Search operations
  searchContent(userId: string, query: string): Promise<{
    topics: Topic[];
    notes: Note[];
  }>;
  recordAISearch(userId: string, query: string, response: string, tokensUsed: number): Promise<AISearch>;
  getRecentSearches(userId: string, limit: number): Promise<AISearch[]>;
  
  // Connection operations
  getConnections(userId: string): Promise<Connection[]>;
  createConnection(connection: Omit<Connection, 'id' | 'createdAt'>): Promise<Connection>;
  updateConnection(id: string, userId: string, userApproved: boolean): Promise<Connection>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserSubscription(userId: string, subscriptionData: {
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
    subscriptionStatus?: string;
    subscriptionTier?: string;
  }): Promise<User> {
    const [user] = await db
      .update(users)
      .set({
        ...subscriptionData,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Usage tracking
  async incrementNoteCount(userId: string): Promise<void> {
    await db
      .update(users)
      .set({
        noteCount: sql`${users.noteCount} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async incrementAISearchCount(userId: string): Promise<void> {
    await db
      .update(users)
      .set({
        aiSearchCount: sql`${users.aiSearchCount} + 1`,
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async resetMonthlyUsage(userId: string): Promise<void> {
    await db
      .update(users)
      .set({
        aiSearchCount: 0,
        monthlySearchResetDate: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(users.id, userId));
  }

  async getUserUsage(userId: string): Promise<{
    noteCount: number;
    aiSearchCount: number;
    subscriptionTier: string;
  }> {
    const user = await this.getUser(userId);
    if (!user) throw new Error("User not found");
    
    return {
      noteCount: user.noteCount || 0,
      aiSearchCount: user.aiSearchCount || 0,
      subscriptionTier: user.subscriptionTier || "free",
    };
  }

  // Topic operations
  async getTopics(userId: string): Promise<Topic[]> {
    return await db
      .select()
      .from(topics)
      .where(eq(topics.userId, userId))
      .orderBy(desc(topics.updatedAt));
  }

  async getTopicById(id: string, userId: string): Promise<Topic | undefined> {
    const [topic] = await db
      .select()
      .from(topics)
      .where(and(eq(topics.id, id), eq(topics.userId, userId)));
    return topic;
  }

  async createTopic(topic: InsertTopic): Promise<Topic> {
    const [newTopic] = await db.insert(topics).values(topic).returning();
    return newTopic;
  }

  async updateTopic(id: string, userId: string, updates: Partial<InsertTopic>): Promise<Topic> {
    const [topic] = await db
      .update(topics)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(topics.id, id), eq(topics.userId, userId)))
      .returning();
    return topic;
  }

  async deleteTopic(id: string, userId: string): Promise<void> {
    await db
      .delete(topics)
      .where(and(eq(topics.id, id), eq(topics.userId, userId)));
  }

  // Subtopic operations
  async getSubtopics(topicId: string, userId: string): Promise<Subtopic[]> {
    return await db
      .select()
      .from(subtopics)
      .where(and(eq(subtopics.topicId, topicId), eq(subtopics.userId, userId)))
      .orderBy(subtopics.order, desc(subtopics.updatedAt));
  }

  async createSubtopic(subtopic: InsertSubtopic): Promise<Subtopic> {
    const [newSubtopic] = await db.insert(subtopics).values(subtopic).returning();
    return newSubtopic;
  }

  async updateSubtopic(id: string, userId: string, updates: Partial<InsertSubtopic>): Promise<Subtopic> {
    const [subtopic] = await db
      .update(subtopics)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(subtopics.id, id), eq(subtopics.userId, userId)))
      .returning();
    return subtopic;
  }

  async deleteSubtopic(id: string, userId: string): Promise<void> {
    await db
      .delete(subtopics)
      .where(and(eq(subtopics.id, id), eq(subtopics.userId, userId)));
  }

  // Note operations
  async getNotes(userId: string, topicId?: string, subtopicId?: string): Promise<Note[]> {
    let query = db.select().from(notes).where(eq(notes.userId, userId));
    
    if (topicId) {
      query = query.where(eq(notes.topicId, topicId));
    }
    if (subtopicId) {
      query = query.where(eq(notes.subtopicId, subtopicId));
    }
    
    return await query.orderBy(desc(notes.updatedAt));
  }

  async getNoteById(id: string, userId: string): Promise<Note | undefined> {
    const [note] = await db
      .select()
      .from(notes)
      .where(and(eq(notes.id, id), eq(notes.userId, userId)));
    return note;
  }

  async createNote(note: InsertNote): Promise<Note> {
    const [newNote] = await db.insert(notes).values(note).returning();
    return newNote;
  }

  async updateNote(id: string, userId: string, updates: Partial<InsertNote>): Promise<Note> {
    const [note] = await db
      .update(notes)
      .set({ ...updates, updatedAt: new Date() })
      .where(and(eq(notes.id, id), eq(notes.userId, userId)))
      .returning();
    return note;
  }

  async deleteNote(id: string, userId: string): Promise<void> {
    await db
      .delete(notes)
      .where(and(eq(notes.id, id), eq(notes.userId, userId)));
  }

  // Search operations
  async searchContent(userId: string, query: string): Promise<{
    topics: Topic[];
    notes: Note[];
  }> {
    const searchPattern = `%${query.toLowerCase()}%`;
    
    const searchTopics = await db
      .select()
      .from(topics)
      .where(
        and(
          eq(topics.userId, userId),
          sql`LOWER(${topics.title}) LIKE ${searchPattern} OR LOWER(${topics.description}) LIKE ${searchPattern}`
        )
      )
      .limit(10);

    const searchNotes = await db
      .select()
      .from(notes)
      .where(
        and(
          eq(notes.userId, userId),
          sql`LOWER(${notes.title}) LIKE ${searchPattern} OR LOWER(${notes.content}) LIKE ${searchPattern}`
        )
      )
      .limit(20);

    return {
      topics: searchTopics,
      notes: searchNotes,
    };
  }

  async recordAISearch(userId: string, query: string, response: string, tokensUsed: number): Promise<AISearch> {
    const [search] = await db
      .insert(aiSearches)
      .values({
        userId,
        query,
        response,
        tokensUsed,
      })
      .returning();
    return search;
  }

  async getRecentSearches(userId: string, limit: number = 10): Promise<AISearch[]> {
    return await db
      .select()
      .from(aiSearches)
      .where(eq(aiSearches.userId, userId))
      .orderBy(desc(aiSearches.createdAt))
      .limit(limit);
  }

  // Connection operations
  async getConnections(userId: string): Promise<Connection[]> {
    return await db
      .select()
      .from(connections)
      .where(eq(connections.userId, userId))
      .orderBy(desc(connections.createdAt));
  }

  async createConnection(connection: Omit<Connection, 'id' | 'createdAt'>): Promise<Connection> {
    const [newConnection] = await db.insert(connections).values(connection).returning();
    return newConnection;
  }

  async updateConnection(id: string, userId: string, userApproved: boolean): Promise<Connection> {
    const [connection] = await db
      .update(connections)
      .set({ userApproved })
      .where(and(eq(connections.id, id), eq(connections.userId, userId)))
      .returning();
    return connection;
  }
}

export const storage = new DatabaseStorage();
