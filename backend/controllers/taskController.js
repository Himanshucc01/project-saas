const Task = require("../models/Task");
const Project = require("../models/Project");

// @desc Create new task
// @route POST /api/tasks
// @access Protected
const createTask = async (req, res) => {
  try {
    const {
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate,
      status,
      tags
    } = req.body;

    if (!title || !project) {
      return res.status(400).json({
        message: "Title and project are required"
      });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignedTo,
      priority: priority || "medium",
      dueDate,
      status: status || "todo",
      tags: tags || []
    });

    const populatedTask = await Task.findById(task._id)
      .populate("assignedTo", "name email")
      .populate("project", "name");

    // Emit real-time event
    const io = req.app.get("io");
    if (io) {
      io.emit("taskCreated", populatedTask);
    }

    res.status(201).json(populatedTask);

  } catch (error) {
    console.error("Create task error:", error);
    res.status(500).json({
      message: error.message || "Failed to create task"
    });
  }
};

// @desc Get tasks by project
// @route GET /api/tasks/project/:projectId
// @access Protected
const getTasksByProject = async (req, res) => {
  try {
    const tasks = await Task.find({
      project: req.params.projectId
    })
      .populate("assignedTo", "name email")
      .populate("project", "name")
      .sort({ createdAt: -1 });

    res.json(tasks);

  } catch (error) {
    console.error("Get tasks error:", error);
    res.status(500).json({
      message: error.message || "Failed to get tasks"
    });
  }
};

// @desc Get task by ID
// @route GET /api/tasks/:id
// @access Protected
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
      .populate("assignedTo", "name email")
      .populate("project", "name")
      .populate("comments");

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    res.json(task);

  } catch (error) {
    console.error("Get task by ID error:", error);
    res.status(500).json({
      message: error.message || "Failed to get task"
    });
  }
};

// @desc Update task
// @route PUT /api/tasks/:id
// @access Protected
const updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    // Update allowed fields
    const allowedFields = ["title", "description", "status", "priority", "assignedTo", "dueDate", "tags", "subtasks"];
    allowedFields.forEach(field => {
      if (req.body[field] !== undefined) {
        task[field] = req.body[field];
      }
    });

    const updatedTask = await task.save();

    const populatedTask = await Task.findById(updatedTask._id)
      .populate("assignedTo", "name email")
      .populate("project", "name");

    // Emit real-time event
    const io = req.app.get("io");
    if (io) {
      io.emit("taskUpdated", populatedTask);
    }

    res.json(populatedTask);

  } catch (error) {
    console.error("Update task error:", error);
    res.status(500).json({
      message: error.message || "Failed to update task"
    });
  }
};

// @desc Delete task
// @route DELETE /api/tasks/:id
// @access Protected
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({
        message: "Task not found"
      });
    }

    const taskId = task._id;
    await task.deleteOne();

    // Emit real-time event
    const io = req.app.get("io");
    if (io) {
      io.emit("taskDeleted", taskId);
    }

    res.json({
      message: "Task deleted successfully"
    });

  } catch (error) {
    console.error("Delete task error:", error);
    res.status(500).json({
      message: error.message || "Failed to delete task"
    });
  }
};

module.exports = {
  createTask,
  getTasksByProject,
  getTaskById,
  updateTask,
  deleteTask
};
