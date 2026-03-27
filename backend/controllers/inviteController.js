const crypto = require("crypto");
const TeamInvite = require("../models/TeamInvite");
const ProjectInvite = require("../models/ProjectInvite");
const Team = require("../models/Team");
const Project = require("../models/Project");
const User = require("../models/User");
const Notification = require("../models/Notification");

// Generate invite token
const generateInviteToken = () => {
  return crypto.randomBytes(32).toString("hex");
};

// ====== TEAM INVITES ======

// @desc Send team invite
// @route POST /api/invites/team/:teamId
// @access Protected
const sendTeamInvite = async (req, res) => {
  try {
    const { email, role } = req.body;
    const team = await Team.findById(req.params.teamId);

    if (!team) {
      return res.status(404).json({ message: "Team not found" });
    }

    // Check if user is team owner or admin
    const userTeamMember = team.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userTeamMember || (userTeamMember.role !== "owner" && userTeamMember.role !== "admin")) {
      return res.status(403).json({ message: "You don't have permission to send invites" });
    }

    // Check if invite already exists
    const existingInvite = await TeamInvite.findOne({
      team: team._id,
      email: email.toLowerCase(),
      status: "pending",
    });

    if (existingInvite) {
      return res.status(400).json({ message: "Invite already sent to this email" });
    }

    // Check if user already in team
    const user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      const isMember = team.members.some(
        (m) => m.user.toString() === user._id.toString()
      );
      if (isMember) {
        return res.status(400).json({ message: "User is already a team member" });
      }
    }

    const inviteToken = generateInviteToken();

    const invite = await TeamInvite.create({
      team: team._id,
      invitedBy: req.user._id,
      email: email.toLowerCase(),
      inviteToken,
      role: role || "member",
    });

    // Create notification if user exists
    if (user) {
      await Notification.create({
        recipient: user._id,
        sender: req.user._id,
        type: "team_invited",
        title: "Team Invitation",
        message: `${req.user.name} invited you to join team "${team.name}"`,
        relatedTo: {
          type: "team",
          id: team._id,
        },
        actionUrl: `/invites/team/${invite._id}/${inviteToken}`,
        metadata: { inviteToken },
      });
    }

    res.status(201).json({
      message: "Invite sent successfully",
      invite,
    });
  } catch (error) {
    console.error("Send team invite error:", error);
    res.status(500).json({ message: error.message || "Failed to send invite" });
  }
};

// @desc Get pending team invites
// @route GET /api/invites/team
// @access Protected
const getTeamInvites = async (req, res) => {
  try {
    const invites = await TeamInvite.find({
      email: req.user.email,
      status: "pending",
    })
      .populate("team", "name description")
      .populate("invitedBy", "name email");

    res.json(invites);
  } catch (error) {
    console.error("Get team invites error:", error);
    res.status(500).json({ message: error.message || "Failed to get invites" });
  }
};

// @desc Accept team invite
// @route POST /api/invites/team/:inviteId/accept
// @access Protected
const acceptTeamInvite = async (req, res) => {
  try {
    const { token } = req.body;
    const invite = await TeamInvite.findById(req.params.inviteId);

    if (!invite) {
      return res.status(404).json({ message: "Invite not found" });
    }

    if (invite.inviteToken !== token) {
      return res.status(400).json({ message: "Invalid invite token" });
    }

    if (invite.status !== "pending") {
      return res.status(400).json({ message: "Invite is no longer valid" });
    }

    if (new Date() > invite.expiresAt) {
      invite.status = "expired";
      await invite.save();
      return res.status(400).json({ message: "Invite has expired" });
    }

    const team = await Team.findById(invite.team);

    // Add user to team
    team.members.push({
      user: req.user._id,
      role: invite.role,
    });

    await team.save();

    // Add team to user's teams
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { teams: team._id },
    });

    // Update invite
    invite.status = "accepted";
    invite.acceptedBy = req.user._id;
    invite.acceptedAt = new Date();
    await invite.save();

    // Create notification
    await Notification.create({
      recipient: invite.invitedBy,
      sender: req.user._id,
      type: "member_added",
      title: "Team Member Joined",
      message: `${req.user.name} accepted your invitation to join "${team.name}"`,
      relatedTo: {
        type: "team",
        id: team._id,
      },
    });

    res.json({
      message: "Invite accepted successfully",
      team,
    });
  } catch (error) {
    console.error("Accept team invite error:", error);
    res.status(500).json({ message: error.message || "Failed to accept invite" });
  }
};

// @desc Reject team invite
// @route POST /api/invites/team/:inviteId/reject
// @access Protected
const rejectTeamInvite = async (req, res) => {
  try {
    const invite = await TeamInvite.findById(req.params.inviteId);

    if (!invite) {
      return res.status(404).json({ message: "Invite not found" });
    }

    if (invite.status !== "pending") {
      return res.status(400).json({ message: "Invite is no longer valid" });
    }

    invite.status = "rejected";
    invite.rejectedAt = new Date();
    await invite.save();

    res.json({ message: "Invite rejected" });
  } catch (error) {
    console.error("Reject team invite error:", error);
    res.status(500).json({ message: error.message || "Failed to reject invite" });
  }
};

// ====== PROJECT INVITES ======

// @desc Send project invite
// @route POST /api/invites/project/:projectId
// @access Protected
const sendProjectInvite = async (req, res) => {
  try {
    const { email, role } = req.body;
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Check if user is project owner or admin
    const userProjectMember = project.members.find(
      (m) => m.user.toString() === req.user._id.toString()
    );

    if (!userProjectMember || (userProjectMember.role !== "owner" && userProjectMember.role !== "admin")) {
      return res.status(403).json({ message: "You don't have permission to send invites" });
    }

    // Check if invite already exists
    const existingInvite = await ProjectInvite.findOne({
      project: project._id,
      email: email.toLowerCase(),
      status: "pending",
    });

    if (existingInvite) {
      return res.status(400).json({ message: "Invite already sent to this email" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (user) {
      const isMember = project.members.some(
        (m) => m.user.toString() === user._id.toString()
      );
      if (isMember) {
        return res.status(400).json({ message: "User is already a project member" });
      }
    }

    const inviteToken = generateInviteToken();

    const invite = await ProjectInvite.create({
      project: project._id,
      invitedBy: req.user._id,
      email: email.toLowerCase(),
      inviteToken,
      role: role || "member",
    });

    // Create notification if user exists
    if (user) {
      await Notification.create({
        recipient: user._id,
        sender: req.user._id,
        type: "project_invited",
        title: "Project Invitation",
        message: `${req.user.name} invited you to join project "${project.name}"`,
        relatedTo: {
          type: "project",
          id: project._id,
        },
        actionUrl: `/invites/project/${invite._id}/${inviteToken}`,
        metadata: { inviteToken },
      });
    }

    res.status(201).json({
      message: "Invite sent successfully",
      invite,
    });
  } catch (error) {
    console.error("Send project invite error:", error);
    res.status(500).json({ message: error.message || "Failed to send invite" });
  }
};

// @desc Accept project invite
// @route POST /api/invites/project/:inviteId/accept
// @access Protected
const acceptProjectInvite = async (req, res) => {
  try {
    const { token } = req.body;
    const invite = await ProjectInvite.findById(req.params.inviteId);

    if (!invite) {
      return res.status(404).json({ message: "Invite not found" });
    }

    if (invite.inviteToken !== token) {
      return res.status(400).json({ message: "Invalid invite token" });
    }

    if (invite.status !== "pending") {
      return res.status(400).json({ message: "Invite is no longer valid" });
    }

    if (new Date() > invite.expiresAt) {
      invite.status = "expired";
      await invite.save();
      return res.status(400).json({ message: "Invite has expired" });
    }

    const project = await Project.findById(invite.project);

    // Add user to project
    project.members.push({
      user: req.user._id,
      role: invite.role,
    });

    await project.save();

    // Update invite
    invite.status = "accepted";
    invite.acceptedBy = req.user._id;
    invite.acceptedAt = new Date();
    await invite.save();

    // Create notification
    await Notification.create({
      recipient: invite.invitedBy,
      sender: req.user._id,
      type: "member_added",
      title: "Project Member Joined",
      message: `${req.user.name} accepted your invitation to join "${project.name}"`,
      relatedTo: {
        type: "project",
        id: project._id,
      },
    });

    res.json({
      message: "Invite accepted successfully",
      project,
    });
  } catch (error) {
    console.error("Accept project invite error:", error);
    res.status(500).json({ message: error.message || "Failed to accept invite" });
  }
};

module.exports = {
  sendTeamInvite,
  getTeamInvites,
  acceptTeamInvite,
  rejectTeamInvite,
  sendProjectInvite,
  acceptProjectInvite,
};
