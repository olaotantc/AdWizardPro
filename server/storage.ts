import { type User, type InsertUser, type Project, type ProjectDB, type InsertProject, type Suggestion, type InsertSuggestion } from "@shared/schema";
import { randomUUID } from "crypto";

// Helper to convert DB project to API project
function serializeProject(project: ProjectDB): Project {
  return {
    ...project,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  };
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createProject(project: InsertProject): Promise<Project>;
  getProject(id: string): Promise<Project | undefined>;
  getAllProjects(): Promise<Project[]>;
  updateProject(id: string, updates: Partial<ProjectDB>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  createSuggestion(suggestion: InsertSuggestion): Promise<Suggestion>;
  getSuggestionsByProject(projectId: string): Promise<Suggestion[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private projects: Map<string, ProjectDB>;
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
    const project: ProjectDB = {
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
    return serializeProject(project);
  }

  async getProject(id: string): Promise<Project | undefined> {
    const project = this.projects.get(id);
    return project ? serializeProject(project) : undefined;
  }

  async getAllProjects(): Promise<Project[]> {
    return Array.from(this.projects.values())
      .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
      .map(serializeProject);
  }

  async updateProject(id: string, updates: Partial<ProjectDB>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updated: ProjectDB = {
      ...project,
      ...updates,
      id,
      updatedAt: new Date(),
    };
    this.projects.set(id, updated);
    return serializeProject(updated);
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
