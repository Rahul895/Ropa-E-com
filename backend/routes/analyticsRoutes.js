const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { admin } = require("../middleware/adminMiddleware");
const { getAdminstats } = require("../controller/analyticsController");

// MUST be a function
router.get("/", protect, admin, getAdminstats);

module.exports = router;