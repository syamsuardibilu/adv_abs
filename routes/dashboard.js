const express = require("express");
const path = require("path");
const authMiddleware = require("../middleware/auth");
const router = express.Router();

// Middleware untuk cek autentikasi di semua route dashboard
router.use(authMiddleware.requireAuth);

// Route untuk halaman dashboard
router.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../views/dashboard.html"));
});

// Route untuk API data dashboard (opsional)
router.get("/api/stats", (req, res) => {
  // Data dummy untuk statistik
  res.json({
    totalUsers: 150,
    activeSessions: 23,
    dailyVisits: 1250,
    revenue: "$15,400",
  });
});

module.exports = router;
