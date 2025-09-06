const bcrypt = require("bcrypt");
const fs = require("fs");
const path = require("path");

// Load user data
const getUsersData = () => {
  try {
    const usersPath = path.join(__dirname, "../data/users.json");
    const usersData = fs.readFileSync(usersPath, "utf8");
    return JSON.parse(usersData);
  } catch (error) {
    console.error("Error loading users data:", error);
    return [];
  }
};

// Hash password untuk data dummy (gunakan sekali untuk generate)
const generateHashedPassword = async (password) => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

const authController = {
  // Proses login
  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      // Validasi input
      if (!username || !password) {
        return res.status(400).json({
          success: false,
          message: "Username dan password harus diisi",
        });
      }

      // Load users data
      const users = getUsersData();

      // Cari user berdasarkan username
      const user = users.find((u) => u.username === username);

      if (!user) {
        return res.status(401).json({
          success: false,
          message: "Username atau password salah",
        });
      }

      // Untuk demo, kita gunakan password sederhana
      // Dalam produksi, gunakan bcrypt
      let isValidPassword = false;

      if (username === "admin" && password === "admin123") {
        isValidPassword = true;
      } else if (username === "user" && password === "user123") {
        isValidPassword = true;
      }

      // Verifikasi password (uncomment untuk bcrypt)
      // isValidPassword = await bcrypt.compare(password, user.password);

      if (!isValidPassword) {
        return res.status(401).json({
          success: false,
          message: "Username atau password salah",
        });
      }

      // Simpan session
      req.session.user = {
        id: user.id,
        username: user.username,
        name: user.name,
        email: user.email,
        role: user.role,
      };

      // Response sukses
      res.json({
        success: true,
        message: "Login berhasil",
        user: {
          id: user.id,
          username: user.username,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({
        success: false,
        message: "Terjadi kesalahan sistem",
      });
    }
  },

  // Proses logout
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Logout error:", err);
        return res.status(500).json({
          success: false,
          message: "Gagal logout",
        });
      }

      res.json({
        success: true,
        message: "Logout berhasil",
      });
    });
  },

  // Cek status login
  checkStatus: (req, res) => {
    if (req.session && req.session.user) {
      res.json({
        success: true,
        isLoggedIn: true,
        user: req.session.user,
      });
    } else {
      res.json({
        success: true,
        isLoggedIn: false,
      });
    }
  },
};

module.exports = authController;
