import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, timestamp, jsonb, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const aiAgents = pgTable("ai_agents", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // customer-service, data-analysis, marketing, etc.
  status: text("status").notNull().default("onboarding"), // onboarding, training, active, inactive
  complianceStatus: text("compliance_status").notNull().default("pending"), // pending, compliant, non-compliant
  trainingProgress: real("training_progress").notNull().default(0), // 0-100
  currentModule: text("current_module"),
  estimatedTimeRemaining: real("estimated_time_remaining"), // in hours
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  lastActivity: timestamp("last_activity").notNull().default(sql`now()`),
});

export const trainingModules = pgTable("training_modules", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  difficulty: text("difficulty").notNull(), // beginner, intermediate, advanced
  duration: real("duration").notNull(), // in hours
  category: text("category").notNull(), // customer-service, data-privacy, ai-ethics, etc.
  icon: text("icon").notNull().default("fas fa-book"),
  content: jsonb("content"), // structured training content
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const trainingProgress = pgTable("training_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => aiAgents.id),
  moduleId: varchar("module_id").notNull().references(() => trainingModules.id),
  progress: real("progress").notNull().default(0), // 0-100
  status: text("status").notNull().default("not-started"), // not-started, in-progress, completed, failed
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  score: real("score"), // final score if completed
});

export const simulations = pgTable("simulations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  scenario: text("scenario").notNull(), // customer-complaint, data-breach, etc.
  difficulty: text("difficulty").notNull(),
  estimatedDuration: real("estimated_duration").notNull(), // in hours
  successCriteria: jsonb("success_criteria"),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const simulationResults = pgTable("simulation_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => aiAgents.id),
  simulationId: varchar("simulation_id").notNull().references(() => simulations.id),
  score: real("score").notNull(), // 0-100
  status: text("status").notNull(), // passed, failed, in-progress
  startedAt: timestamp("started_at").notNull().default(sql`now()`),
  completedAt: timestamp("completed_at"),
  results: jsonb("results"), // detailed results
});

export const certifications = pgTable("certifications", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  agentId: varchar("agent_id").notNull().references(() => aiAgents.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  badgeIcon: text("badge_icon").notNull().default("fas fa-certificate"),
  earnedAt: timestamp("earned_at").notNull().default(sql`now()`),
  expiresAt: timestamp("expires_at"),
});

export const activities = pgTable("activities", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  type: text("type").notNull(), // completion, certification, simulation, compliance-issue
  description: text("description").notNull(),
  agentId: varchar("agent_id").references(() => aiAgents.id),
  icon: text("icon").notNull().default("fas fa-info"),
  iconColor: text("icon_color").notNull().default("blue"),
  timestamp: timestamp("timestamp").notNull().default(sql`now()`),
});

// Insert schemas
export const insertAiAgentSchema = createInsertSchema(aiAgents).omit({
  id: true,
  createdAt: true,
  lastActivity: true,
});

export const insertTrainingModuleSchema = createInsertSchema(trainingModules).omit({
  id: true,
  createdAt: true,
});

export const insertTrainingProgressSchema = createInsertSchema(trainingProgress).omit({
  id: true,
});

export const insertSimulationSchema = createInsertSchema(simulations).omit({
  id: true,
  createdAt: true,
});

export const insertSimulationResultSchema = createInsertSchema(simulationResults).omit({
  id: true,
  startedAt: true,
});

export const insertCertificationSchema = createInsertSchema(certifications).omit({
  id: true,
  earnedAt: true,
});

export const insertActivitySchema = createInsertSchema(activities).omit({
  id: true,
  timestamp: true,
});

// Types
export type AiAgent = typeof aiAgents.$inferSelect;
export type InsertAiAgent = z.infer<typeof insertAiAgentSchema>;

export type TrainingModule = typeof trainingModules.$inferSelect;
export type InsertTrainingModule = z.infer<typeof insertTrainingModuleSchema>;

export type TrainingProgress = typeof trainingProgress.$inferSelect;
export type InsertTrainingProgress = z.infer<typeof insertTrainingProgressSchema>;

export type Simulation = typeof simulations.$inferSelect;
export type InsertSimulation = z.infer<typeof insertSimulationSchema>;

export type SimulationResult = typeof simulationResults.$inferSelect;
export type InsertSimulationResult = z.infer<typeof insertSimulationResultSchema>;

export type Certification = typeof certifications.$inferSelect;
export type InsertCertification = z.infer<typeof insertCertificationSchema>;

export type Activity = typeof activities.$inferSelect;
export type InsertActivity = z.infer<typeof insertActivitySchema>;

// Dashboard stats type
export type DashboardStats = {
  activeAgents: number;
  inTraining: number;
  complianceRate: number;
  avgTrainingTime: number;
  atRiskCount: number;
};

// At-risk agent type with failure reasons
export type AtRiskAgent = {
  id: string;
  name: string;
  type: string;
  riskReason: 'failed_training' | 'low_score' | 'compliance_failure';
  failureDetails: string;
  lastAttemptDate: Date;
  score?: number;
  modulesFailed?: string[];
};
