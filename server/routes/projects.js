import express from "express";
import { createProject, getAllProjects, addComment } from "../controllers/projectsController.js";

const router = express.Router();

// Create a new project
router.post("/", createProject);

// Get all projects
router.get("/", getAllProjects);

// Add a comment to a project
router.post("/:id/comments", addComment);

export default router;