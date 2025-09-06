// Dashboard JavaScript - public/js/dashboard.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("📊 Dashboard JavaScript loaded");

  // Set page active state using NavbarUtils if available
  if (window.NavbarUtils) {
    window.NavbarUtils.setPageActive("dashboard");
  }

  // Initialize dashboard
  initializeDashboard();
  updateLastUpdated();
});

// Dashboard data and functionality
let dashboardData = {
  totalPegawai: 847,
  avgJKP: 87.5,
  tingkatKehadiran: 92.3,
  totalJamKerja: 157000,
  jkpTrend: [82.1, 84.5, 86.2, 85.8, 87.1, 87.5],
  shiftDistribution: [
    { label: "Reguler", value: 65, color: "#667eea" },
    { label: "Shift Pagi", value: 15, color: "#764ba2" },
    { label: "Shift Siang", value: 12, color: "#f093fb" },
    { label: "Shift Malam", value: 8, color: "#f5576c" },
  ],
  performanceSummary: [
    { unit: "Corporate", pegawai: 120, jkp: 89.2, kehadiran: 94.1 },
    { unit: "Operations", pegawai: 324, jkp: 86.8, kehadiran: 91.5 },
    { unit: "Engineering", pegawai: 198, jkp: 88.9, kehadiran: 93.2 },
    { unit: "Support", pegawai: 205, jkp: 82.7, kehadiran: 88.8 },
  ],
};

let jkpTrendChart = null;
let shiftDistributionChart = null;

function initializeDashboard() {
  console.log("🚀 Initializing dashboard...");

  updateKPICards();
  initializeCharts();
  updatePerformanceTable();

  // Auto refresh every 5 minutes
  setInterval(refreshDashboard, 300000);

  console.log("✅ Dashboard initialized");
}

function updateLastUpdated() {
  const lastUpdatedElement = document.getElementById("lastUpdated");

  if (lastUpdatedElement) {
    const now = new Date();
    const formattedDate = now.toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
    const formattedTime = now.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
    });

    lastUpdatedElement.textContent = `${formattedDate} pukul ${formattedTime}`;
    console.log("🕒 Last updated time set");
  }
}

function updateKPICards() {
  // Update KPI values
  const totalPegawaiEl = document.getElementById("totalPegawai");
  if (totalPegawaiEl) {
    totalPegawaiEl.textContent = dashboardData.totalPegawai.toLocaleString();
  }

  const avgJKPEl = document.getElementById("avgJKP");
  if (avgJKPEl) {
    avgJKPEl.textContent = `${dashboardData.avgJKP.toFixed(1)}%`;
  }

  const tingkatKehadiranEl = document.getElementById("tingkatKehadiran");
  if (tingkatKehadiranEl) {
    tingkatKehadiranEl.textContent = `${dashboardData.tingkatKehadiran.toFixed(
      1
    )}%`;
  }

  const totalJamKerjaEl = document.getElementById("totalJamKerja");
  if (totalJamKerjaEl) {
    totalJamKerjaEl.textContent = `${(
      dashboardData.totalJamKerja / 1000
    ).toFixed(0)}K`;
  }

  // Update JKP change indicator
  const jkpChange = document.getElementById("jkpChange");
  if (jkpChange) {
    const jkpDiff = dashboardData.avgJKP - 85;

    if (jkpDiff > 0) {
      jkpChange.className = "kpi-change positive";
      jkpChange.innerHTML = `
        <i class="fas fa-arrow-up"></i>
        <span>+${jkpDiff.toFixed(1)}% vs Target</span>
      `;
    } else {
      jkpChange.className = "kpi-change negative";
      jkpChange.innerHTML = `
        <i class="fas fa-arrow-down"></i>
        <span>${jkpDiff.toFixed(1)}% vs Target</span>
      `;
    }
  }

  console.log("📊 KPI cards updated");
}

function initializeCharts() {
  // Check if Chart.js is loaded
  if (typeof Chart === "undefined") {
    console.error("❌ Chart.js is not loaded");
    return;
  }

  // Destroy existing charts
  if (jkpTrendChart) jkpTrendChart.destroy();
  if (shiftDistributionChart) shiftDistributionChart.destroy();

  // JKP Trend Chart
  const ctx1 = document.getElementById("jkpTrendChart");
  if (ctx1) {
    jkpTrendChart = new Chart(ctx1.getContext("2d"), {
      type: "line",
      data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun"],
        datasets: [
          {
            label: "JKP (%)",
            data: dashboardData.jkpTrend,
            borderColor: "#667eea",
            backgroundColor: "rgba(102,126,234,0.1)",
            borderWidth: 3,
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "#667eea",
            pointBorderColor: "#fff",
            pointBorderWidth: 3,
            pointRadius: 6,
            pointHoverRadius: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 75,
            max: 95,
            grid: {
              color: "rgba(0,0,0,0.1)",
              lineWidth: 1,
            },
            ticks: {
              callback: function (value) {
                return value + "%";
              },
              font: { size: 12 },
            },
          },
          x: {
            grid: { display: false },
            ticks: {
              font: { size: 12 },
            },
          },
        },
      },
    });
  }

  // Shift Distribution Chart
  const ctx2 = document.getElementById("shiftDistributionChart");
  if (ctx2) {
    shiftDistributionChart = new Chart(ctx2.getContext("2d"), {
      type: "doughnut",
      data: {
        labels: dashboardData.shiftDistribution.map((item) => item.label),
        datasets: [
          {
            data: dashboardData.shiftDistribution.map((item) => item.value),
            backgroundColor: dashboardData.shiftDistribution.map(
              (item) => item.color
            ),
            borderWidth: 0,
            hoverOffset: 8,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              padding: 25,
              usePointStyle: true,
              font: {
                size: 13,
                weight: "600",
              },
            },
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return `${context.label}: ${context.parsed}%`;
              },
            },
          },
        },
        cutout: "70%",
      },
    });
  }

  console.log("📈 Charts initialized");
}

function updatePerformanceTable() {
  const container = document.getElementById("summaryTableContainer");

  if (!container) return;

  const rows = dashboardData.performanceSummary
    .map(
      (unit) => `
        <tr>
            <td><strong>${unit.unit}</strong></td>
            <td>${unit.pegawai} orang</td>
            <td>${unit.jkp.toFixed(1)}%</td>
            <td>${unit.kehadiran.toFixed(1)}%</td>
            <td>
                <span class="status-badge ${
                  unit.jkp >= 85 ? "status-good" : "status-attention"
                }">
                    <i class="fas ${
                      unit.jkp >= 85 ? "fa-check" : "fa-exclamation-triangle"
                    }"></i>
                    ${unit.jkp >= 85 ? "Good" : "Need Attention"}
                </span>
            </td>
        </tr>
    `
    )
    .join("");

  container.innerHTML = `
        <table class="summary-table">
            <thead>
                <tr>
                    <th>Unit</th>
                    <th>Pegawai</th>
                    <th>Rata-rata JKP</th>
                    <th>Tingkat Kehadiran</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                ${rows}
            </tbody>
        </table>
    `;

  console.log("📋 Performance table updated");
}

async function refreshDashboard() {
  const btn = document.querySelector(".refresh-btn");
  if (!btn) return;

  const originalContent = btn.innerHTML;

  // Show loading state
  btn.innerHTML = `
        <div class="loading-spinner" style="width:20px;height:20px;margin-right:8px;"></div>
        <span>Refreshing...</span>
    `;
  btn.disabled = true;

  try {
    // Simulate API call (replace with real API)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Update data with slight variations (simulate real data)
    dashboardData.avgJKP = 85 + Math.random() * 10;
    dashboardData.tingkatKehadiran = 88 + Math.random() * 8;
    dashboardData.totalPegawai = 840 + Math.floor(Math.random() * 20);

    // Update trend data
    dashboardData.jkpTrend = dashboardData.jkpTrend.map((val) =>
      Math.max(75, Math.min(95, val + (Math.random() - 0.5) * 2))
    );

    // Update performance summary with random variations
    dashboardData.performanceSummary = dashboardData.performanceSummary.map(
      (unit) => ({
        ...unit,
        jkp: Math.max(75, Math.min(95, unit.jkp + (Math.random() - 0.5) * 3)),
        kehadiran: Math.max(
          80,
          Math.min(98, unit.kehadiran + (Math.random() - 0.5) * 2)
        ),
      })
    );

    // Update UI
    updateKPICards();
    initializeCharts();
    updatePerformanceTable();
    updateLastUpdated();

    // Show success notification if NavbarUtils available
    if (window.NavbarUtils) {
      window.NavbarUtils.showNavbarNotification(
        "Dashboard refreshed successfully!",
        "success"
      );
    } else {
      // Simple notification fallback
      showNotification("Dashboard refreshed successfully!", "success");
    }

    console.log("🔄 Dashboard refreshed");
  } catch (error) {
    console.error("❌ Error refreshing dashboard:", error);

    if (window.NavbarUtils) {
      window.NavbarUtils.showNavbarNotification(
        "Error refreshing dashboard",
        "error"
      );
    } else {
      showNotification("Error refreshing dashboard", "error");
    }
  } finally {
    // Restore button
    btn.innerHTML = originalContent;
    btn.disabled = false;
  }
}

// Simple notification function (fallback)
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 25px;
    border-radius: 10px;
    z-index: 10000;
    font-weight: 600;
    box-shadow: 0 4px 20px rgba(0,0,0,0.15);
    backdrop-filter: blur(10px);
    color: white;
    background: ${
      type === "success" ? "#28a745" : type === "error" ? "#dc3545" : "#667eea"
    };
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;
  notification.textContent = message;
  document.body.appendChild(notification);

  // Trigger animation
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(100%)";
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

// Function to simulate loading data from API
async function loadDashboardData() {
  try {
    console.log("📡 Loading dashboard data...");

    // Simulate API calls (replace with real endpoints)
    const responses = await Promise.all([
      simulateAPICall("/api/dashboard/stats"),
      simulateAPICall("/api/dashboard/trends"),
      simulateAPICall("/api/dashboard/performance"),
    ]);

    // Process responses (this would be real API data)
    console.log("✅ Dashboard data loaded from API");
  } catch (error) {
    console.log("⚠️ Using fallback data due to API error:", error.message);
    // Keep using the default dashboardData
  }
}

// Simulate API call
function simulateAPICall(endpoint) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate random API failure
      if (Math.random() > 0.8) {
        reject(new Error(`API call to ${endpoint} failed`));
      } else {
        resolve({ data: "mock_data" });
      }
    }, Math.random() * 1000);
  });
}

// Auto-refresh functionality
function startAutoRefresh() {
  // Refresh every 5 minutes
  setInterval(async () => {
    console.log("🔄 Auto-refreshing dashboard...");
    await loadDashboardData();
    updateKPICards();
    initializeCharts();
    updatePerformanceTable();
    updateLastUpdated();
  }, 300000);

  console.log("⏰ Auto-refresh enabled (5 minutes interval)");
}

// Initialize auto-refresh
startAutoRefresh();

// Logout functionality

// Optional: Call server logout endpoint
async function logoutFromServer() {
  try {
    // Replace with your actual logout endpoint
    const response = await fetch("/api/auth/logout", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("authToken")}` || "",
      },
    });

    if (response.ok) {
      console.log("✅ Server logout successful");
    } else {
      console.log("⚠️ Server logout failed, but local logout continues");
    }
  } catch (error) {
    console.log(
      "⚠️ Logout API call failed, but local logout continues:",
      error
    );
  }
}

// Initialize logout handlers when navbar is loaded
function initializeLogoutHandlers() {
  // Wait for navbar to be loaded and try to find logout button
  const checkForLogoutButton = setInterval(() => {
    const logoutBtn = document.querySelector(
      '[onclick*="logout"], .logout-btn, .btn-logout, a[href*="logout"]'
    );

    if (logoutBtn) {
      clearInterval(checkForLogoutButton);

      // Remove any existing onclick handlers
      logoutBtn.removeAttribute("onclick");

      // Add our logout handler
      logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        handleLogout();
      });

      console.log("✅ Logout handler attached");
    }
  }, 500);

  // Stop checking after 10 seconds
  setTimeout(() => {
    clearInterval(checkForLogoutButton);
  }, 10000);
}

// Call this when navbar is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Wait a bit for navbar to load, then initialize logout handlers
  setTimeout(initializeLogoutHandlers, 2000);
});

// Also try to initialize when navbar loads
window.addEventListener("navbarLoaded", function () {
  initializeLogoutHandlers();
});

// Export for global access
window.DashboardUtils = {
  refreshDashboard,
  updateKPICards,
  initializeCharts,
  updatePerformanceTable,
  loadDashboardData,
  updateLastUpdated,
  showNotification,
  handleLogout,
  logoutFromServer,
};

// Tambahkan di akhir file dashboard.js

// Logout functionality
async function handleLogout() {
  const confirmLogout = confirm("Apakah Anda yakin ingin logout?");

  if (confirmLogout) {
    showNotification("Logging out...", "info");

    try {
      const response = await fetch("/auth/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
      });

      const data = await response.json();

      if (data.success) {
        localStorage.clear();
        sessionStorage.clear();
        showNotification("Logout berhasil", "success");
        setTimeout(() => {
          window.location.href = "/login";
        }, 1000);
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error("Logout error:", error);
      showNotification("Error logout", "error");
    }
  }
}

// Setup logout handlers
function setupLogoutHandlers() {
  setTimeout(() => {
    const logoutElements = document.querySelectorAll("#logoutBtn");

    logoutElements.forEach((element) => {
      element.removeAttribute("onclick");
      element.removeAttribute("href");
      element.onclick = handleLogout;
    });
  }, 2000);
}

// Export globally
window.logout = handleLogout;
window.handleLogout = handleLogout;

// Initialize logout handlers
setupLogoutHandlers();
// // Export logout function globally for easy access
// window.logout = handleLogout;
// window.handleLogout = handleLogout;

console.log("✅ Dashboard utilities exported to window.DashboardUtils");
console.log("✅ Logout function available globally as window.logout");
