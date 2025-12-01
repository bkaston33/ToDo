import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTaskSchema, updateTaskSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/tasks", async (req, res) => {
    try {
      const allTasks = await storage.getAllTasks();
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      // Auto-archive completed tasks from before today
      for (const task of allTasks) {
        if (task.completed && !task.archived && task.createdAt) {
          const taskDate = new Date(task.createdAt);
          taskDate.setHours(0, 0, 0, 0);
          if (taskDate.getTime() < today.getTime()) {
            await storage.updateTask(task.id, { archived: true });
          }
        }
      }
      
      const tasks = await storage.getAllTasks();
      const activeTasks = tasks.filter((t) => !t.archived);
      res.json(activeTasks);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res.status(500).json({ error: "Failed to fetch tasks" });
    }
  });

  app.get("/api/tasks/archived/all", async (req, res) => {
    try {
      const allTasks = await storage.getAllTasks();
      const archivedTasks = allTasks.filter((t) => t.archived);
      res.json(archivedTasks);
    } catch (error) {
      console.error("Error fetching archived tasks:", error);
      res.status(500).json({ error: "Failed to fetch archived tasks" });
    }
  });

  app.get("/api/tasks/:id", async (req, res) => {
    try {
      const task = await storage.getTask(req.params.id);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      console.error("Error fetching task:", error);
      res.status(500).json({ error: "Failed to fetch task" });
    }
  });

  app.post("/api/tasks", async (req, res) => {
    try {
      const validatedData = insertTaskSchema.parse(req.body);
      const task = await storage.createTask(validatedData);
      res.status(201).json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation error", 
          details: error.errors 
        });
      }
      console.error("Error creating task:", error);
      res.status(500).json({ error: "Failed to create task" });
    }
  });

  app.patch("/api/tasks/:id", async (req, res) => {
    try {
      const validatedData = updateTaskSchema.parse(req.body);
      
      const task = await storage.updateTask(req.params.id, validatedData);
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          error: "Validation error", 
          details: error.errors 
        });
      }
      console.error("Error updating task:", error);
      res.status(500).json({ error: "Failed to update task" });
    }
  });

  app.delete("/api/tasks/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteTask(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting task:", error);
      res.status(500).json({ error: "Failed to delete task" });
    }
  });

  app.post("/api/tasks/:id/unarchive", async (req, res) => {
    try {
      const task = await storage.updateTask(req.params.id, { archived: false });
      if (!task) {
        return res.status(404).json({ error: "Task not found" });
      }
      res.json(task);
    } catch (error) {
      console.error("Error unarchiving task:", error);
      res.status(500).json({ error: "Failed to unarchive task" });
    }
  });

  app.post("/api/tasks/reorder", async (req, res) => {
    try {
      const { taskIds } = req.body;
      if (!Array.isArray(taskIds)) {
        return res.status(400).json({ error: "taskIds must be an array" });
      }
      
      const updates = taskIds.map((id: string, index: number) => ({
        id,
        order: String(index)
      }));

      const updatedTasks = [];
      for (const update of updates) {
        const task = await storage.updateTask(update.id, { order: update.order });
        if (task) updatedTasks.push(task);
      }
      
      res.json(updatedTasks);
    } catch (error) {
      console.error("Error reordering tasks:", error);
      res.status(500).json({ error: "Failed to reorder tasks" });
    }
  });

  return httpServer;
}
