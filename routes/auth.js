const express = require("express");
const authController = require("../controllers/authController");
const router = express.Router();

// Route untuk proses login
router.post("/login", authController.login);

// Route untuk proses logout
router.post("/logout", authController.logout);

// Route untuk cek status login
router.get("/status", authController.checkStatus);

module.exports = router;
