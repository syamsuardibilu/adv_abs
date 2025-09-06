const express = require("express");
const path = require("path");
const router = express.Router();

// Route utama - redirect ke login atau dashboard
router.get("/", (req, res) => {
  if (req.session && req.session.user) {
    // Jika sudah login, redirect ke dashboard
    res.redirect("/dashboard");
  } else {
    // Jika belum login, tampilkan halaman login
    res.sendFile(path.join(__dirname, "../views/login.html"));
  }
});

// Route untuk halaman login eksplisit
router.get("/login", (req, res) => {
  if (req.session && req.session.user) {
    // Jika sudah login, redirect ke dashboard
    res.redirect("/dashboard");
  } else {
    res.sendFile(path.join(__dirname, "../views/login.html"));
  }
});

module.exports = router;
