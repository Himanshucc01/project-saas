const express = require("express");
const router = express.Router();

const {
  sendTeamInvite,
  getTeamInvites,
  acceptTeamInvite,
  rejectTeamInvite,
  sendProjectInvite,
  acceptProjectInvite,
} = require("../controllers/inviteController");

const { protect } = require("../middleware/authMiddleware");

// ====== TEAM INVITES ======

// Send Team Invite
// POST /api/invites/team/:teamId
router.post("/team/:teamId", protect, sendTeamInvite);

// Get Pending Team Invites
// GET /api/invites/team
router.get("/team", protect, getTeamInvites);

// Accept Team Invite
// POST /api/invites/team/:inviteId/accept
router.post("/team/:inviteId/accept", protect, acceptTeamInvite);

// Reject Team Invite
// POST /api/invites/team/:inviteId/reject
router.post("/team/:inviteId/reject", protect, rejectTeamInvite);

// ====== PROJECT INVITES ======

// Send Project Invite
// POST /api/invites/project/:projectId
router.post("/project/:projectId", protect, sendProjectInvite);

// Accept Project Invite
// POST /api/invites/project/:inviteId/accept
router.post("/project/:inviteId/accept", protect, acceptProjectInvite);

module.exports = router;
