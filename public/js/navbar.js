// Navbar JavaScript - public/js/navbar.js

document.addEventListener("DOMContentLoaded", function () {
  console.log("🧭 Navbar JavaScript loaded");

  // Initialize navbar functionality
  initializeNavbarDropdowns();
  initializeUserMenu();
  initializeMobileMenu();
  initializeNavigation();
  loadUserInfo();
  setupLogout();

  console.log("✅ Navbar initialization complete");
});

// ===== DROPDOWN FUNCTIONALITY =====
function initializeNavbarDropdowns() {
  const dropdowns = document.querySelectorAll(".dropdown");

  dropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");

    if (trigger) {
      trigger.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Close all other dropdowns
        dropdowns.forEach((otherDropdown) => {
          if (otherDropdown !== dropdown) {
            otherDropdown.classList.remove("active");
          }
        });

        // Toggle current dropdown
        dropdown.classList.toggle("active");

        console.log("🔽 Dropdown toggled:", dropdown.dataset.page);
      });
    }
  });

  // Close dropdowns when clicking outside
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".dropdown")) {
      dropdowns.forEach((dropdown) => {
        dropdown.classList.remove("active");
      });
    }
  });

  console.log("✅ Navbar dropdowns initialized");
}

// ===== USER MENU FUNCTIONALITY =====
function initializeUserMenu() {
  const userDropdown = document.querySelector(".user-dropdown");

  if (userDropdown) {
    userDropdown.addEventListener("click", function (e) {
      e.stopPropagation();
      userDropdown.classList.toggle("active");
      console.log("👤 User menu toggled");
    });

    // Close user menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".user-dropdown")) {
        userDropdown.classList.remove("active");
      }
    });
  }

  console.log("✅ User menu initialized");
}

// ===== MOBILE MENU FUNCTIONALITY =====
function initializeMobileMenu() {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
      console.log("📱 Mobile menu toggled");
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function (e) {
      if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });

    // Close mobile menu when window is resized to desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });
  }

  console.log("✅ Mobile menu initialized");
}

// ===== NAVIGATION ACTIVE STATE =====
function initializeNavigation() {
  const currentPath = window.location.pathname;
  const navItems = document.querySelectorAll(".nav-item");

  navItems.forEach((item) => {
    // Check if this nav item should be active
    const href = item.getAttribute("href");
    const dataPage = item.getAttribute("data-page");

    // Remove active class from all items first
    item.classList.remove("active");

    if (href && currentPath === href) {
      item.classList.add("active");
      console.log("📍 Active navigation set:", href);
    }

    // Handle dropdown items
    const dropdownItems = item.querySelectorAll(".dropdown-item");
    dropdownItems.forEach((dropdownItem) => {
      const dropdownHref = dropdownItem.getAttribute("href");
      if (dropdownHref && currentPath === dropdownHref) {
        item.classList.add("active");
        console.log("📍 Active navigation set for dropdown parent:", dataPage);
      }
    });
  });

  console.log("✅ Navigation state initialized for:", currentPath);
}

// ===== LOAD USER INFORMATION =====
function loadUserInfo() {
  try {
    // Get user info from localStorage (set during login)
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");

    // Update header user info
    const headerUserName = document.getElementById("headerUserName");
    const headerUserRole = document.getElementById("headerUserRole");

    if (headerUserName && userInfo.name) {
      headerUserName.textContent = userInfo.name;
    } else if (headerUserName) {
      headerUserName.textContent = "Administrator";
    }

    if (headerUserRole && userInfo.role) {
      headerUserRole.textContent = userInfo.role;
    } else if (headerUserRole) {
      headerUserRole.textContent = "Admin";
    }

    console.log("👤 User info loaded:", userInfo.name || "Default User");
  } catch (error) {
    console.error("❌ Error loading user info:", error);

    // Set default values
    const headerUserName = document.getElementById("headerUserName");
    const headerUserRole = document.getElementById("headerUserRole");

    if (headerUserName) headerUserName.textContent = "Administrator";
    if (headerUserRole) headerUserRole.textContent = "Admin";
  }
}

// ===== LOGOUT FUNCTIONALITY =====
function setupLogout() {
  const logoutBtn = document.getElementById("logoutBtn");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", async function (e) {
      e.preventDefault();

      const confirmed = confirm("Yakin ingin logout?");
      if (!confirmed) return;

      try {
        console.log("🚪 Logging out...");

        // Send logout request to server
        const response = await fetch("/auth/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (response.ok) {
          console.log("✅ Server logout successful");
        } else {
          console.warn(
            "⚠️ Server logout failed, continuing with client logout"
          );
        }
      } catch (error) {
        console.error("❌ Logout request failed:", error);
        console.log("🔄 Continuing with client-side logout");
      }

      // Clear client-side data
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userInfo");

      // Redirect to login
      window.location.href = "/login";
    });
  }

  console.log("✅ Logout functionality setup");
}

// ===== UTILITY FUNCTIONS =====

// Function to set page active state programmatically
function setPageActive(pageName) {
  // Remove all active states
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.remove("active");
  });

  // Set active state for specified page
  const targetItem = document.querySelector(`[data-page="${pageName}"]`);
  if (targetItem) {
    targetItem.classList.add("active");
    console.log(`📍 Page active state set: ${pageName}`);
  }
}

// Function to show notification
function showNavbarNotification(message, type = "info") {
  // Create notification element
  const notification = document.createElement("div");
  notification.className = `navbar-notification navbar-notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;

  // Add styles
  notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: white;
        padding: 16px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        border-left: 4px solid ${getNotificationColor(type)};
        transform: translateX(400px);
        transition: transform 0.3s ease;
    `;

  // Add to page
  document.body.appendChild(notification);

  // Animate in
  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentNode) {
      notification.style.transform = "translateX(400px)";
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }
  }, 5000);

  // Close button functionality
  const closeBtn = notification.querySelector(".notification-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      if (notification.parentNode) {
        notification.style.transform = "translateX(400px)";
        setTimeout(() => {
          if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
          }
        }, 300);
      }
    });
  }

  console.log(`📢 Navbar notification shown: ${message}`);
}

function getNotificationIcon(type) {
  const icons = {
    success: "check-circle",
    error: "exclamation-circle",
    warning: "exclamation-triangle",
    info: "info-circle",
  };
  return icons[type] || "info-circle";
}

function getNotificationColor(type) {
  const colors = {
    success: "#28a745",
    error: "#dc3545",
    warning: "#ffc107",
    info: "#667eea",
  };
  return colors[type] || "#667eea";
}

// Function to check authentication
function checkNavbarAuthentication() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const userInfo = localStorage.getItem("userInfo");

  if (!isLoggedIn || !userInfo) {
    console.log("❌ User not authenticated, redirecting to login");
    window.location.href = "/login";
    return false;
  }

  return true;
}

// Function to handle smooth scrolling for anchor links
function initializeSmoothScrolling() {
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#") return;

      e.preventDefault();

      const targetElement = document.querySelector(href);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });
}

// ===== EXPORT FUNCTIONS FOR OTHER SCRIPTS =====
window.NavbarUtils = {
  setPageActive,
  showNavbarNotification,
  checkNavbarAuthentication,
  loadUserInfo,
  initializeNavigation,
};

console.log("✅ Navbar utilities exported to window.NavbarUtils");
