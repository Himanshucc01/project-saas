const express = require("express");
const router = express.Router();

const {
  createTeam,
  getTeams,
  getTeamById,
  updateTeam,
  deleteTeam,
  addTeamMember,
  removeTeamMember,
  updateMemberRole,
} = require("../controllers/teamController");

const { protect } = require("../middleware/authMiddleware");

// Create Team
// POST /api/teams
router.post("/", protect, createTeam);

// Get All Teams
// GET /api/teams
router.get("/", protect, getTeams);

// Get Team by ID
// GET /api/teams/:id
router.get("/:id", protect, getTeamById);

// Update Team
// PUT /api/teams/:id
router.put("/:id", protect, updateTeam);

// Delete Team
// DELETE /api/teams/:id
router.delete("/:id", protect, deleteTeam);

// Add Team Member
// POST /api/teams/:id/members
router.post("/:id/members", protect, addTeamMember);

// Remove Team Member
// DELETE /api/teams/:id/members/:memberId
router.delete("/:id/members/:memberId", protect, removeTeamMember);

// Update Member Role
// PUT /api/teams/:id/members/:memberId
router.put("/:id/members/:memberId", protect, updateMemberRole);

module.exports = router;
