const Project = require("../models/Project");
const User = require("../models/User");
const ProjectInvite = require("../models/ProjectInvite");
const Notification = require("../models/Notification");

// @desc Add member to project
// @route POST /api/projects/:projectId/members
// @access Protected
const addProjectMember = async (req, res) => {
  try {
    const { userId, role } = req.body;
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is project owner or admin
    const userProjectMember = project.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userProjectMember || (userProjectMember.role !== "owner" && userProjectMember.role !== "admin")) {
      return res.status(403).json({ message: "You don't have permission to add members" });
    }

    // Check if user already in project
    const memberExists = project.members.some(
      (m) => m.user.toString() === userId
    );

    if (memberExists) {
      return res.status(400).json({ message: "User is already a project member" });
    }

    // Add member
    project.members.push({
      user: userId,
      role: role || "member",
    });

    await project.save();

    // Create notification
    await Notification.create({
      recipient: userId,
      sender: req.user._id,
      type: "project_invited",
      title: "Added to Project",
      message: `${req.user.name} added you to project "${project.name}"`,
      relatedTo: {
        type: "project",
        id: project._id,
      },
      actionUrl: `/project/${project._id}`,
    });

    const updatedProject = await Project.findById(project._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar")
      .populate("team");

    res.json(updatedProject);
  } catch (error) {
    console.error("Add project member error:", error);
    res.status(500).json({ message: error.message || "Failed to add member" });
  }
};

// @desc Remove member from project
// @route DELETE /api/projects/:projectId/members/:memberId
// @access Protected
const removeProjectMember = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is project owner or admin
    const userProjectMember = project.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userProjectMember || (userProjectMember.role !== "owner" && userProjectMember.role !== "admin")) {
      return res.status(403).json({ message: "You don't have permission to remove members" });
    }

    // Cannot remove owner
    const memberToRemove = project.members.find(
      (m) => m.user.toString() === req.params.memberId
    );

    if (memberToRemove && memberToRemove.role === "owner") {
      return res.status(400).json({ message: "Cannot remove project owner" });
    }

    project.members = project.members.filter(
      (m) => m.user.toString() !== req.params.memberId
    );

    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedProject);
  } catch (error) {
    console.error("Remove project member error:", error);
    res.status(500).json({ message: error.message || "Failed to remove member" });
  }
};

// @desc Update project member role
// @route PUT /api/projects/:projectId/members/:memberId
// @access Protected
const updateProjectMemberRole = async (req, res) => {
  try {
    const { role } = req.body;
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is project owner
    if (project.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only project owner can update member role" });
    }

    const memberIndex = project.members.findIndex(
      (m) => m.user.toString() === req.params.memberId
    );

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found" });
    }

    project.members[memberIndex].role = role;
    await project.save();

    const updatedProject = await Project.findById(project._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedProject);
  } catch (error) {
    console.error("Update project member role error:", error);
    res.status(500).json({ message: error.message || "Failed to update member role" });
  }
};

// @desc Get project members
// @route GET /api/projects/:projectId/members
// @access Protected
const getProjectMembers = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId)
      .populate("members.user", "name email avatar");

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    res.json(project.members);
  } catch (error) {
    console.error("Get project members error:", error);
    res.status(500).json({ message: error.message || "Failed to get members" });
  }
};

module.exports = {
  addProjectMember,
  removeProjectMember,
  updateProjectMemberRole,
  getProjectMembers,
};
