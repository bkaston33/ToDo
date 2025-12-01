import { type User, type InsertUser, type Task, type InsertTask, type UpdateTask } from "@shared/schema";
import { randomUUID } from "crypto";
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";
import { join } from "path";

const DATA_FILE = join(process.cwd(), "data", "tasks.json");

interface StorageData {
  users: Record<string, User>;
  tasks: Record<string, Task>;
}

function ensureDataDir() {
  const dataDir = join(process.cwd(), "data");
  if (!existsSync(dataDir)) {
    mkdirSync(dataDir, { recursive: true });
  }
}

function readData(): StorageData {
  ensureDataDir();
  try {
    const data = readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return { users: {}, tasks: {} };
  }
}

function writeData(data: StorageData) {
  ensureDataDir();
  writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getAllTasks(): Promise<Task[]>;
  getTask(id: string): Promise<Task | undefined>;
  createTask(task: InsertTask): Promise<Task>;
  updateTask(id: string, task: UpdateTask): Promise<Task | undefined>;
  deleteTask(id: string): Promise<boolean>;
}

export class FileStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const data = readData();
    return data.users[id];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const data = readData();
    return Object.values(data.users).find((user) => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const data = readData();
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    data.users[id] = user;
    writeData(data);
    return user;
  }

  async getAllTasks(): Promise<Task[]> {
    const data = readData();
    return Object.values(data.tasks).sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }

  async getTask(id: string): Promise<Task | undefined> {
    const data = readData();
    return data.tasks[id];
  }

  async createTask(insertTask: InsertTask): Promise<Task> {
    const data = readData();
    const id = randomUUID();
    const now = new Date();
    const task: Task = {
      id,
      title: insertTask.title,
      description: insertTask.description || null,
      category: insertTask.category,
      priority: insertTask.priority,
      completed: insertTask.completed ?? false,
      dueDate: insertTask.dueDate ? new Date(insertTask.dueDate) : null,
      recurrence: insertTask.recurrence ?? "none",
      parentTaskId: null,
      archived: false,
      order: null,
      createdAt: now,
    };
    data.tasks[id] = task;
    writeData(data);
    return task;
  }

  async updateTask(id: string, updates: UpdateTask): Promise<Task | undefined> {
    const data = readData();
    const existingTask = data.tasks[id];
    if (!existingTask) {
      return undefined;
    }

    const updatedTask: Task = {
      ...existingTask,
      order: existingTask.order || null,
    };

    if (updates.title !== undefined) {
      updatedTask.title = updates.title;
    }
    if (updates.description !== undefined) {
      updatedTask.description = updates.description;
    }
    if (updates.category !== undefined) {
      updatedTask.category = updates.category;
    }
    if (updates.priority !== undefined) {
      updatedTask.priority = updates.priority;
    }
    if (updates.completed !== undefined) {
      updatedTask.completed = updates.completed;
      
      // Handle recurring tasks: create next occurrence when completed
      if (updates.completed && existingTask.recurrence && existingTask.recurrence !== "none" && existingTask.dueDate) {
        const nextDueDate = this.calculateNextDueDate(new Date(existingTask.dueDate), existingTask.recurrence);
        const nextTaskId = randomUUID();
        const now = new Date();
        
        const nextTask: Task = {
          id: nextTaskId,
          title: existingTask.title,
          description: existingTask.description,
          category: existingTask.category,
          priority: existingTask.priority,
          completed: false,
          dueDate: nextDueDate,
          recurrence: existingTask.recurrence,
          parentTaskId: id,
          archived: false,
          order: null,
          createdAt: now,
        };
        
        data.tasks[nextTaskId] = nextTask;
      }
    }
    if (updates.dueDate !== undefined) {
      updatedTask.dueDate = updates.dueDate ? new Date(updates.dueDate) : null;
    }
    if (updates.recurrence !== undefined) {
      updatedTask.recurrence = updates.recurrence;
    }
    if (updates.archived !== undefined) {
      updatedTask.archived = updates.archived;
    }
    if (updates.order !== undefined) {
      updatedTask.order = updates.order;
    }

    data.tasks[id] = updatedTask;
    writeData(data);
    return updatedTask;
  }

  private calculateNextDueDate(currentDate: Date, recurrence: string): Date {
    const nextDate = new Date(currentDate);
    switch (recurrence) {
      case "daily":
        nextDate.setDate(nextDate.getDate() + 1);
        break;
      case "weekly":
        nextDate.setDate(nextDate.getDate() + 7);
        break;
      case "monthly":
        nextDate.setMonth(nextDate.getMonth() + 1);
        break;
    }
    return nextDate;
  }

  async deleteTask(id: string): Promise<boolean> {
    const data = readData();
    if (data.tasks[id]) {
      delete data.tasks[id];
      writeData(data);
      return true;
    }
    return false;
  }
}

export const storage = new FileStorage();
