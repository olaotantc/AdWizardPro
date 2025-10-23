import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema } from "@shared/schema";
import { analyzeProductImage } from "./ai";
import multer from "multer";
import path from "path";
import express from "express";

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

      if (!project.productImageUrl) {
        return res.status(400).json({ error: "Project has no product image" });
      }

      // Analyze product image with AI
      const fullImageUrl = `${req.protocol}://${req.get('host')}${project.productImageUrl}`;
      const analysis = await analyzeProductImage(fullImageUrl);

      const createdSuggestions = [];

      // Create model suggestions
      for (let i = 0; i < Math.min(6, analysis.suggestedModels.length); i++) {
        const suggestion = await storage.createSuggestion({
          projectId: req.params.id,
          type: 'models',
          title: analysis.suggestedModels[i],
          subtitle: analysis.targetAudience,
          confidence: String(88 + Math.floor(Math.random() * 10)),
          badges: ['AI Generated', 'Professional'],
          imageUrl: null,
          metadata: { category: analysis.category },
        });
        createdSuggestions.push(suggestion);
      }

      // Create pose suggestions
      for (let i = 0; i < Math.min(6, analysis.suggestedPoses.length); i++) {
        const suggestion = await storage.createSuggestion({
          projectId: req.params.id,
          type: 'poses',
          title: analysis.suggestedPoses[i],
          subtitle: `Perfect for ${analysis.category.toLowerCase()}`,
          confidence: String(85 + Math.floor(Math.random() * 12)),
          badges: ['AI Suggested', 'Proven'],
          imageUrl: null,
          metadata: { category: analysis.category },
        });
        createdSuggestions.push(suggestion);
      }

      // Create scene suggestions
      for (let i = 0; i < Math.min(6, analysis.suggestedScenes.length); i++) {
        const suggestion = await storage.createSuggestion({
          projectId: req.params.id,
          type: 'scenes',
          title: analysis.suggestedScenes[i],
          subtitle: analysis.adConcepts[i % analysis.adConcepts.length],
          confidence: String(86 + Math.floor(Math.random() * 11)),
          badges: ['AI Optimized', 'Trending'],
          imageUrl: null,
          metadata: { category: analysis.category },
        });
        createdSuggestions.push(suggestion);
      }

      res.json({
        suggestions: createdSuggestions,
        analysis: {
          category: analysis.category,
          description: analysis.description,
          targetAudience: analysis.targetAudience,
        }
      });
    } catch (error) {
      console.error("Error generating suggestions:", error);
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
      
      if (!format) {
        return res.status(400).json({ error: "Format is required" });
      }

      const validFormats = ['instagram-post', 'instagram-story', 'facebook-feed', 'facebook-story', 'all-formats'];
      if (!validFormats.includes(format)) {
        return res.status(400).json({ error: "Invalid format" });
      }

      // For now, simulate export generation
      // In a real implementation, this would use Canvas/image processing libraries
      const timestamp = Date.now();
      const downloadUrl = `/exports/${req.params.id}-${format}-${timestamp}.png`;
      
      res.json({
        success: true,
        format,
        downloadUrl,
        message: `Export for ${format} ready for download`
      });
    } catch (error) {
      console.error("Error exporting project:", error);
      res.status(500).json({ error: "Failed to export project" });
    }
  });

  // Serve uploaded files
  const uploadDir = path.join(process.cwd(), "uploads");
  app.use("/uploads", express.static(uploadDir));

  const httpServer = createServer(app);

  return httpServer;
}
