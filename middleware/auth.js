const authMiddleware = {
  // Middleware untuk memastikan user sudah login
  requireAuth: (req, res, next) => {
    if (req.session && req.session.user) {
      // User sudah login, lanjutkan ke route berikutnya
      next();
    } else {
      // User belum login, redirect ke halaman login
      if (req.xhr || req.headers.accept.indexOf("json") > -1) {
        // Jika request AJAX, kirim response JSON
        return res.status(401).json({
          success: false,
          message: "Akses ditolak. Silakan login terlebih dahulu.",
          redirect: "/login",
        });
      } else {
        // Jika request biasa, redirect ke login
        return res.redirect("/login");
      }
    }
  },

  // Middleware untuk redirect user yang sudah login dari halaman login
  redirectIfAuthenticated: (req, res, next) => {
    if (req.session && req.session.user) {
      // User sudah login, redirect ke dashboard
      return res.redirect("/dashboard");
    } else {
      // User belum login, lanjutkan ke halaman login
      next();
    }
  },

  // Middleware untuk cek role user (opsional)
  requireRole: (role) => {
    return (req, res, next) => {
      if (!req.session || !req.session.user) {
        return res.status(401).json({
          success: false,
          message: "Akses ditolak. Silakan login terlebih dahulu.",
        });
      }

      if (req.session.user.role !== role) {
        return res.status(403).json({
          success: false,
          message: "Akses ditolak. Anda tidak memiliki izin.",
        });
      }

      next();
    };
  },
};

module.exports = authMiddleware;
