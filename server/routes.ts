import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema, insertSuggestionSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import { promises as fs } from "fs";

const upload = multer({
  dest: "uploads/",
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    }
    cb(new Error("Only images are allowed (jpeg, jpg, png, webp)"));
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all projects
  app.get("/api/projects", async (req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  // Get single project
  app.get("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  // Create new project
  app.post("/api/projects", async (req, res) => {
    try {
      const validatedData = insertProjectSchema.parse(req.body);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      res.status(400).json({ error: "Invalid project data" });
    }
  });

  // Update project
  app.patch("/api/projects/:id", async (req, res) => {
    try {
      const project = await storage.updateProject(req.params.id, req.body);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.json(project);
    } catch (error) {
      res.status(500).json({ error: "Failed to update project" });
    }
  });

  // Delete project
  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteProject(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Project not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  // Upload product image
  app.post("/api/upload", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      const imageUrl = `/uploads/${req.file.filename}`;
      res.json({ 
        url: imageUrl,
        filename: req.file.originalname,
        size: req.file.size
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to upload image" });
    }
  });

  // Get suggestions for a project
  app.get("/api/projects/:id/suggestions", async (req, res) => {
    try {
      const suggestions = await storage.getSuggestionsByProject(req.params.id);
      res.json(suggestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch suggestions" });
    }
  });

  // Generate AI suggestions for a project
  app.post("/api/projects/:id/generate-suggestions", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      // Placeholder for AI generation - will be implemented with OpenAI
      const suggestionTypes = ['models', 'poses', 'scenes'];
      const createdSuggestions = [];

      for (const type of suggestionTypes) {
        for (let i = 0; i < 3; i++) {
          const suggestion = await storage.createSuggestion({
            projectId: req.params.id,
            type,
            title: `${type.slice(0, -1)} ${i + 1}`,
            subtitle: `AI-generated ${type.slice(0, -1)}`,
            confidence: String(85 + Math.floor(Math.random() * 10)),
            badges: [type === 'models' ? 'Professional' : 'Natural'],
            imageUrl: '/placeholder-image.jpg',
            metadata: null,
          });
          createdSuggestions.push(suggestion);
        }
      }

      res.json(createdSuggestions);
    } catch (error) {
      res.status(500).json({ error: "Failed to generate suggestions" });
    }
  });

  // Export project in various formats
  app.post("/api/projects/:id/export", async (req, res) => {
    try {
      const project = await storage.getProject(req.params.id);
      if (!project) {
        return res.status(404).json({ error: "Project not found" });
      }

      const { format } = req.body;
      
      // Placeholder for actual export logic
      res.json({
        success: true,
        format,
        downloadUrl: `/exports/${req.params.id}-${format}.png`,
        message: `Export for ${format} format is ready`
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to export project" });
    }
  });

  // Serve uploaded files
  app.use("/uploads", (req, res, next) => {
    const uploadDir = path.join(process.cwd(), "uploads");
    require("express").static(uploadDir)(req, res, next);
  });

  const httpServer = createServer(app);

  return httpServer;
}
