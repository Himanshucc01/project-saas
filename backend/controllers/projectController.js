const Project = require("../models/Project");
const Task = require("../models/Task");

// @desc Create new project
// @route POST /api/projects
// @access Protected
const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({
        message: "Project name is required"
      });
    }

    const project = await Project.create({
      name,
      description,
      owner: req.user._id,
      status: "active",
      members: [req.user._id]
    });

    const populatedProject = await project.populate([
      { path: "owner", select: "name email" },
      { path: "members", select: "name email role" }
    ]);

    res.status(201).json(populatedProject);

  } catch (error) {
    console.error("Create project error:", error);
    res.status(500).json({
      message: error.message || "Failed to create project"
    });
  }
};

// @desc Get all projects of logged in user
// @route GET /api/projects
// @access Protected
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      $or: [
        { owner: req.user._id },
        { members: req.user._id }
      ]
    })
      .populate("owner", "name email")
      .populate("members", "name email role")
      .sort({ createdAt: -1 });

    // Add task count to each project
    const projectsWithCounts = await Promise.all(
      projects.map(async (project) => {
        const taskCount = await Task.countDocuments({ project: project._id });
        return {
          ...project.toObject(),
          taskCount
        };
      })
    );

    res.json(projectsWithCounts);

  } catch (error) {
    console.error("Get projects error:", error);
    res.status(500).json({
      message: error.message || "Failed to get projects"
    });
  }
};

// @desc Get project by ID
// @route GET /api/projects/:id
// @access Protected
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner", "name email")
      .populate("members", "name email role");

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    // Check if user has access
    if (
      project.owner._id.toString() !== req.user._id.toString() &&
      !project.members.some(m => m._id.toString() === req.user._id.toString())
    ) {
      return res.status(403).json({
        message: "You don't have access to this project"
      });
    }

    const taskCount = await Task.countDocuments({ project: project._id });

    res.json({
      ...project.toObject(),
      taskCount
    });

  } catch (error) {
    console.error("Get project by ID error:", error);
    res.status(500).json({
      message: error.message || "Failed to get project"
    });
  }
};

// @desc Update project
// @route PUT /api/projects/:id
// @access Protected
const updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    // Check authorization
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You don't have permission to update this project"
      });
    }

    // Update allowed fields
    const { name, description, status } = req.body;
    if (name) project.name = name;
    if (description) project.description = description;
    if (status) project.status = status;

    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate("owner", "name email")
      .populate("members", "name email role");

    res.json(updatedProject);

  } catch (error) {
    console.error("Update project error:", error);
    res.status(500).json({
      message: error.message || "Failed to update project"
    });
  }
};

// @desc Delete project
// @route DELETE /api/projects/:id
// @access Protected
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        message: "Project not found"
      });
    }

    // Check authorization
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: "You don't have permission to delete this project"
      });
    }

    // Delete all tasks in the project
    await Task.deleteMany({ project: project._id });

    await project.deleteOne();

    res.json({
      message: "Project deleted successfully"
    });

  } catch (error) {
    console.error("Delete project error:", error);
    res.status(500).json({
      message: error.message || "Failed to delete project"
    });
  }
};

module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};
