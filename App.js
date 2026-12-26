
const adminPanel = document.getElementById("adminPanel");
const userPanel = document.getElementById("userPanel");
const switchButton = document.getElementById("switchPanel");
const pageTitle = document.getElementById("pageTitle");
const toast = document.getElementById("toast");

let currentPanel = "admin";
let registered = false;
let permissionGranted = false;

// TOAST MESSAGE

function showToast(message) {
  toast.textContent = message;
  toast.style.display = "block";

  setTimeout(() => {
    toast.style.display = "none";
  }, 2500);
}

// SWITCH ADMIN / USER PANEL

switchButton.addEventListener("click", () => {

  if (currentPanel === "admin") {
    currentPanel = "user";

    adminPanel.hidden = true;
    userPanel.hidden = false;

    switchButton.textContent = "Switch to Admin Panel";
    pageTitle.textContent = "User Dashboard";

  } else {
    currentPanel = "admin";

    userPanel.hidden = true;
    adminPanel.hidden = false;

    switchButton.textContent = "Switch to User Panel";
    pageTitle.textContent = "Overview";

    showAdminPage("overview");
  }

});

// ADMIN NAVIGATION

function showAdminPage(page) {

  const pages = [
    "overview",
    "devices",
    "sessions",
    "history",
    "settings"
  ];

  pages.forEach(id => {
    document.getElementById(id).hidden = id !== page;
  });

  document.querySelectorAll(".nav").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === page
    );
  });

  const titles = {
    overview: "Overview",
    devices: "Devices",
    sessions: "Sessions",
    history: "Activity History",
    settings: "Settings"
  };

  pageTitle.textContent = titles[page] || "Overview";
}

document.querySelectorAll(".nav").forEach(button => {

  button.addEventListener("click", () => {

    if (currentPanel !== "admin") return;

    showAdminPage(button.dataset.page);

  });

});

// DEMO DEVICE REGISTRATION

document.getElementById("registerDevice")
  .addEventListener("click", () => {

    if (registered) {
      showToast("Demo device already registered.");
      return;
    }

    registered = true;

    document.getElementById("deviceName").textContent =
      "Registered Demo Device";

    document.getElementById("deviceCount").textContent = "1";

    showToast("Demo device registered locally.");

  });

// PERMISSION CONTROL DEMO

const permissionToggle =
  document.getElementById("permissionToggle");

permissionToggle.addEventListener("change", () => {

  permissionGranted = permissionToggle.checked;

  const status =
    document.getElementById("permissionStatus");

  if (permissionGranted) {
    status.textContent = "Demo permission enabled";
    showToast("Demo permission enabled.");
  } else {
    status.textContent = "Not granted";
    showToast("Demo permission disabled.");
  }

});

// DISCONNECT DEMO

document.getElementById("disconnectBtn")
  .addEventListener("click", () => {

    permissionToggle.checked = false;
    permissionGranted = false;

    document.getElementById("permissionStatus")
      .textContent = "Not granted";

    document.getElementById("userSessionStatus")
      .textContent = "No active session";

    showToast("Demo session disconnected.");

  });

// INITIAL STATE

showAdminPage("overview");

console.log("Tagy Remote Frontend initialized.");
console.log("Backend: Not connected.");
console.log("Firebase: Not connected.");
