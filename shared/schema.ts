import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const CATEGORIES = ["Work", "Personal", "Study", "Health", "Other"] as const;
export type Category = typeof CATEGORIES[number];

export const PRIORITIES = ["High", "Medium", "Low"] as const;
export type Priority = typeof PRIORITIES[number];

export const RECURRENCES = ["none", "daily", "weekly", "monthly"] as const;
export type Recurrence = typeof RECURRENCES[number];

export const tasks = pgTable("tasks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description"),
  category: text("category").notNull().$type<Category>(),
  priority: text("priority").notNull().$type<Priority>(),
  completed: boolean("completed").notNull().default(false),
  dueDate: timestamp("due_date"),
  recurrence: text("recurrence").notNull().default("none").$type<Recurrence>(),
  parentTaskId: varchar("parent_task_id"),
  archived: boolean("archived").notNull().default(false),
  order: text("order"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters"),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional().nullable(),
  category: z.enum(CATEGORIES),
  priority: z.enum(PRIORITIES),
  completed: z.boolean().default(false),
  dueDate: z.string().optional().nullable(),
  recurrence: z.enum(RECURRENCES).default("none"),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title must be less than 200 characters").optional(),
  description: z.string().max(1000, "Description must be less than 1000 characters").optional().nullable(),
  category: z.enum(CATEGORIES).optional(),
  priority: z.enum(PRIORITIES).optional(),
  completed: z.boolean().optional(),
  dueDate: z.string().optional().nullable(),
  recurrence: z.enum(RECURRENCES).optional(),
  archived: z.boolean().optional(),
  order: z.string().optional(),
});

export type InsertTask = z.infer<typeof insertTaskSchema>;
export type UpdateTask = z.infer<typeof updateTaskSchema>;
export type Task = typeof tasks.$inferSelect;

export const CATEGORY_COLORS: Record<Category, { bg: string; text: string; border: string; dot: string }> = {
  Work: { bg: "bg-blue-500/10", text: "text-blue-600 dark:text-blue-400", border: "border-blue-500", dot: "bg-blue-500" },
  Personal: { bg: "bg-emerald-500/10", text: "text-emerald-600 dark:text-emerald-400", border: "border-emerald-500", dot: "bg-emerald-500" },
  Study: { bg: "bg-violet-500/10", text: "text-violet-600 dark:text-violet-400", border: "border-violet-500", dot: "bg-violet-500" },
  Health: { bg: "bg-orange-500/10", text: "text-orange-600 dark:text-orange-400", border: "border-orange-500", dot: "bg-orange-500" },
  Other: { bg: "bg-gray-500/10", text: "text-gray-600 dark:text-gray-400", border: "border-gray-500", dot: "bg-gray-500" },
};

export const PRIORITY_COLORS: Record<Priority, { bg: string; text: string }> = {
  High: { bg: "bg-red-500/10", text: "text-red-600 dark:text-red-400" },
  Medium: { bg: "bg-amber-500/10", text: "text-amber-600 dark:text-amber-400" },
  Low: { bg: "bg-green-500/10", text: "text-green-600 dark:text-green-400" },
};
