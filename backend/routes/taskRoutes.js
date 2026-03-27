const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasksByProject,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

// Create Task
// POST /api/tasks
router.post("/", protect, createTask);

// Get Tasks by Project
// GET /api/tasks/project/:projectId
router.get("/project/:projectId", protect, getTasksByProject);

// Get Task by ID
// GET /api/tasks/:id
router.get("/:id", protect, getTaskById);

// Update Task
// PUT /api/tasks/:id
router.put("/:id", protect, updateTask);

// Delete Task
// DELETE /api/tasks/:id
router.delete("/:id", protect, deleteTask);

module.exports = router;
