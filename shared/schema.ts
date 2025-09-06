import { sql } from 'drizzle-orm';
import {
  boolean,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table for authentication and subscription management
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  
  // Subscription fields
  stripeCustomerId: varchar("stripe_customer_id"),
  stripeSubscriptionId: varchar("stripe_subscription_id"),
  subscriptionStatus: varchar("subscription_status").default("free"), // free, active, canceled, past_due
  subscriptionTier: varchar("subscription_tier").default("free"), // free, pro
  
  // Usage tracking for freemium limits
  noteCount: integer("note_count").default(0),
  aiSearchCount: integer("ai_search_count").default(0),
  monthlySearchResetDate: timestamp("monthly_search_reset_date").defaultNow(),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Topics - main knowledge categories (like Spotify playlists)
export const topics = pgTable("topics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url"), // User uploaded or AI generated
  color: varchar("color", { length: 7 }).default("#1DB954"), // Hex color for theming
  isPublic: boolean("is_public").default(false),
  
  // AI categorization metadata
  aiSuggestedCategory: varchar("ai_suggested_category"),
  aiConfidenceScore: integer("ai_confidence_score"), // 0-100
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Subtopics - nested categories within topics
export const subtopics = pgTable("subtopics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  topicId: varchar("topic_id").notNull().references(() => topics.id, { onDelete: "cascade" }),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  order: integer("order").default(0), // For manual ordering
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Notes - individual knowledge items
export const notes = pgTable("notes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  subtopicId: varchar("subtopic_id").references(() => subtopics.id, { onDelete: "cascade" }),
  topicId: varchar("topic_id").references(() => topics.id, { onDelete: "cascade" }), // Can be direct to topic
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  
  title: varchar("title", { length: 255 }).notNull(),
  content: text("content").notNull(), // Rich text JSON from TipTap
  
  // AI features
  aiSummary: text("ai_summary"),
  aiTags: text("ai_tags").array(), // AI-generated tags
  moderationStatus: varchar("moderation_status").default("approved"), // pending, approved, rejected
  moderationFlags: text("moderation_flags").array(), // Content moderation issues
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// AI search history for usage tracking and recommendations
export const aiSearches = pgTable("ai_searches", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  query: text("query").notNull(),
  response: text("response"),
  tokensUsed: integer("tokens_used").default(0),
  searchType: varchar("search_type").default("general"), // general, categorization, similarity
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Content connections suggested by AI
export const connections = pgTable("connections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sourceId: varchar("source_id").notNull(), // note or topic id
  targetId: varchar("target_id").notNull(), // note or topic id
  sourceType: varchar("source_type").notNull(), // note, topic, subtopic
  targetType: varchar("target_type").notNull(), // note, topic, subtopic
  
  connectionType: varchar("connection_type").default("related"), // related, similar, prerequisite
  aiConfidence: integer("ai_confidence").default(0), // 0-100
  userApproved: boolean("user_approved").default(false),
  
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  topics: many(topics),
  subtopics: many(subtopics),
  notes: many(notes),
  aiSearches: many(aiSearches),
  connections: many(connections),
}));

export const topicsRelations = relations(topics, ({ one, many }) => ({
  user: one(users, {
    fields: [topics.userId],
    references: [users.id],
  }),
  subtopics: many(subtopics),
  notes: many(notes),
}));

export const subtopicsRelations = relations(subtopics, ({ one, many }) => ({
  topic: one(topics, {
    fields: [subtopics.topicId],
    references: [topics.id],
  }),
  user: one(users, {
    fields: [subtopics.userId],
    references: [users.id],
  }),
  notes: many(notes),
}));

export const notesRelations = relations(notes, ({ one }) => ({
  topic: one(topics, {
    fields: [notes.topicId],
    references: [topics.id],
  }),
  subtopic: one(subtopics, {
    fields: [notes.subtopicId],
    references: [subtopics.id],
  }),
  user: one(users, {
    fields: [notes.userId],
    references: [users.id],
  }),
}));

// Zod schemas for validation
export const insertTopicSchema = createInsertSchema(topics).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSubtopicSchema = createInsertSchema(subtopics).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertNoteSchema = createInsertSchema(notes).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const upsertUserSchema = createInsertSchema(users).pick({
  id: true,
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
});

// Types
export type User = typeof users.$inferSelect;
export type UpsertUser = z.infer<typeof upsertUserSchema>;
export type Topic = typeof topics.$inferSelect;
export type InsertTopic = z.infer<typeof insertTopicSchema>;
export type Subtopic = typeof subtopics.$inferSelect;
export type InsertSubtopic = z.infer<typeof insertSubtopicSchema>;
export type Note = typeof notes.$inferSelect;
export type InsertNote = z.infer<typeof insertNoteSchema>;
export type AISearch = typeof aiSearches.$inferSelect;
export type Connection = typeof connections.$inferSelect;
