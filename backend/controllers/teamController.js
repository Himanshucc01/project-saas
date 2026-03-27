const Team = require("../models/Team");
const User = require("../models/User");
const TeamInvite = require("../models/TeamInvite");

// @desc Create a new team
// @route POST /api/teams
// @access Protected
const createTeam = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Team name is required" });
    }

    const team = await Team.create({
      name,
      description,
      owner: req.user._id,
      members: [
        {
          user: req.user._id,
          role: "owner",
        },
      ],
    });

    const populatedTeam = await Team.findById(team._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    // Add team to user's teams
    await User.findByIdAndUpdate(req.user._id, {
      $push: { teams: team._id },
    });

    res.status(201).json(populatedTeam);
  } catch (error) {
    console.error("Create team error:", error);
    res.status(500).json({ message: error.message || "Failed to create team" });
  }
};

// @desc Get all teams for current user
// @route GET /api/teams
// @access Protected
const getTeams = async (req, res) => {
  try {
    const teams = await Team.find({
      "members.user": req.user._id,
    })
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar")
      .sort({ createdAt: -1 });

    res.json(teams);
  } catch (error) {
    console.error("Get teams error:", error);
    res.status(500).json({ message: error.message || "Failed to get teams" });
  }
};

// @desc Get team by ID
// @route GET /api/teams/:id
// @access Protected
const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar")
      .populate("projects")
      .populate("invitations");

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is member of team
    const isMember = team.members.some(
      (m) => m.user._id.toString() === req.user._id.toString()
    );

    if (!isMember) {
      return res.status(403).json({ message: "You don't have access to this team" });
    }

    res.json(team);
  } catch (error) {
    console.error("Get team by ID error:", error);
    res.status(500).json({ message: error.message || "Failed to get team" });
  }
};

// @desc Update team
// @route PUT /api/teams/:id
// @access Protected
const updateTeam = async (req, res) => {
  try {
    let team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is owner
    if (team.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only team owner can update team" });
    }

    const { name, description, settings } = req.body;

    if (name) team.name = name;
    if (description) team.description = description;
    if (settings) team.settings = { ...team.settings, ...settings };

    await team.save();

    const updatedTeam = await Team.findById(team._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedTeam);
  } catch (error) {
    console.error("Update team error:", error);
    res.status(500).json({ message: error.message || "Failed to update team" });
  }
};

// @desc Delete team
// @route DELETE /api/teams/:id
// @access Protected
const deleteTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is owner
    if (team.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only team owner can delete team" });
    }

    // Remove team from all users
    await User.updateMany(
      { teams: team._id },
      { $pull: { teams: team._id } }
    );

    await team.deleteOne();

    res.json({ message: "Team deleted successfully" });
  } catch (error) {
    console.error("Delete team error:", error);
    res.status(500).json({ message: error.message || "Failed to delete team" });
  }
};

// @desc Add member to team
// @route POST /api/teams/:id/members
// @access Protected
const addTeamMember = async (req, res) => {
  try {
    const { userId, role } = req.body;
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is admin or owner
    const userTeamMember = team.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userTeamMember || (userTeamMember.role !== "admin" && userTeamMember.role !== "owner")) {
      return res.status(403).json({ message: "You don't have permission to add members" });
    }

    // Check if user already in team
    const memberExists = team.members.some(
      (m) => m.user.toString() === userId
    );

    if (memberExists) {
      return res.status(400).json({ message: "User is already a team member" });
    }

    // Add member
    team.members.push({
      user: userId,
      role: role || "member",
    });

    await team.save();

    // Add team to user's teams
    await User.findByIdAndUpdate(userId, {
      $addToSet: { teams: team._id },
    });

    const updatedTeam = await Team.findById(team._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedTeam);
  } catch (error) {
    console.error("Add team member error:", error);
    res.status(500).json({ message: error.message || "Failed to add member" });
  }
};

// @desc Remove member from team
// @route DELETE /api/teams/:id/members/:memberId
// @access Protected
const removeTeamMember = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is admin or owner
    const userTeamMember = team.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userTeamMember || (userTeamMember.role !== "admin" && userTeamMember.role !== "owner")) {
      return res.status(403).json({ message: "You don't have permission to remove members" });
    }

    // Cannot remove owner
    const memberToRemove = team.members.find(
      (m) => m.user.toString() === req.params.memberId
    );

    if (memberToRemove && memberToRemove.role === "owner") {
      return res.status(400).json({ message: "Cannot remove team owner" });
    }

    team.members = team.members.filter(
      (m) => m.user.toString() !== req.params.memberId
    );

    await team.save();

    // Remove team from user's teams
    await User.findByIdAndUpdate(req.params.memberId, {
      $pull: { teams: team._id },
    });

    const updatedTeam = await Team.findById(team._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedTeam);
  } catch (error) {
    console.error("Remove team member error:", error);
    res.status(500).json({ message: error.message || "Failed to remove member" });
  }
};

// @desc Update member role
// @route PUT /api/teams/:id/members/:memberId
// @access Protected
const updateMemberRole = async (req, res) => {
  try {
    const { role } = req.body;
    const team = await Team.findById(req.params.id);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is owner
    if (team.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Only team owner can update member role" });
    }

    const memberIndex = team.members.findIndex(
      (m) => m.user.toString() === req.params.memberId
    );

    if (memberIndex === -1) {
      return res.status(404).json({ message: "Member not found" });
    }

    team.members[memberIndex].role = role;
    await team.save();

    const updatedTeam = await Team.findById(team._id)
      .populate("owner", "name email avatar")
      .populate("members.user", "name email avatar");

    res.json(updatedTeam);
  } catch (error) {
    console.error("Update member role error:", error);
    res.status(500).json({ message: error.message || "Failed to update member role" });
  }
};

module.exports = {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  addTeamMember,
  removeTeamMember,
  updateMemberRole,
};
