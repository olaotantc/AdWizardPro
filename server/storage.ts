import { type User, type InsertUser, type Project, type InsertProject, type Suggestion, type InsertSuggestion } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createProject(project: InsertProject): Promise<Project>;
  getProject(id: string): Promise<Project | undefined>;
  getAllProjects(): Promise<Project[]>;
  updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  createSuggestion(suggestion: InsertSuggestion): Promise<Suggestion>;
  getSuggestionsByProject(projectId: string): Promise<Suggestion[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, Project>;
  private suggestions: Map<string, Suggestion>;

  constructor() {
    this.users = new Map();
    this.projects = new Map();
    this.suggestions = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const now = new Date();
    const project: Project = {
      id,
      title: insertProject.title,
      productImageUrl: insertProject.productImageUrl || null,
      status: insertProject.status || 'draft',
      platforms: insertProject.platforms || null,
      metadata: insertProject.metadata || null,
      createdAt: now,
      updatedAt: now,
    };
    this.projects.set(id, project);
    return project;
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values()).sort(
      (a, b) => b.updatedAt.getTime() - a.updatedAt.getTime()
    );
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updated: Project = {
      ...project,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    this.projects.set(id, updated);
    return updated;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  async createSuggestion(insertSuggestion: InsertSuggestion): Promise<Suggestion> {
    const id = randomUUID();
    const suggestion: Suggestion = {
      id,
      projectId: insertSuggestion.projectId,
      type: insertSuggestion.type,
      title: insertSuggestion.title,
      subtitle: insertSuggestion.subtitle || null,
      confidence: insertSuggestion.confidence || null,
      badges: insertSuggestion.badges || null,
      imageUrl: insertSuggestion.imageUrl || null,
      metadata: insertSuggestion.metadata || null,
    };
    this.suggestions.set(id, suggestion);
    return suggestion;
  }

  async getSuggestionsByProject(projectId: string): Promise<Suggestion[]> {
    return Array.from(this.suggestions.values()).filter(
      (s) => s.projectId === projectId
    );
  }
}

export const storage = new MemStorage();
