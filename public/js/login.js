document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorMessage = document.getElementById("error-message");

  // Cek jika sudah login, redirect ke dashboard
  if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "/dashboard";
    return;
  }

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;

    // Validasi input
    if (!username || !password) {
      showError("Username dan password harus diisi");
      return;
    }

    try {
      // Kirim request login
      const response = await fetch("/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Login berhasil
        hideError();

        // Simpan info login di localStorage (untuk demo)
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userInfo", JSON.stringify(result.user));

        // Redirect ke dashboard
        window.location.href = "/dashboard";
      } else {
        // Login gagal
        showError(result.message || "Login gagal");
      }
    } catch (error) {
      console.error("Error:", error);
      showError("Terjadi kesalahan sistem");
    }
  });

  function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = "block";

    // Auto hide setelah 5 detik
    setTimeout(() => {
      hideError();
    }, 5000);
  }

  function hideError() {
    errorMessage.style.display = "none";
  }

  // Demo login quick fill
  document.addEventListener("keydown", function (e) {
    if (e.ctrlKey && e.key === "1") {
      document.getElementById("username").value = "admin";
      document.getElementById("password").value = "admin123";
    } else if (e.ctrlKey && e.key === "2") {
      document.getElementById("username").value = "user";
      document.getElementById("password").value = "user123";
    }
  });
});
