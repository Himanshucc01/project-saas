const express = require("express");
const router = express.Router();

const {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
} = require("../controllers/projectController");

const { protect } = require("../middleware/authMiddleware");

// Create Project
// POST /api/projects
router.post("/", protect, createProject);

// Get All Projects
// GET /api/projects
router.get("/", protect, getProjects);

// Get Project by ID
// GET /api/projects/:id
router.get("/:id", protect, getProjectById);

// Update Project
// PUT /api/projects/:id
router.put("/:id", protect, updateProject);

// Delete Project
// DELETE /api/projects/:id
router.delete("/:id", protect, deleteProject);

module.exports = router;
