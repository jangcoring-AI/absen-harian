// Admin account (bisa diganti atau pakai backend)
const ADMIN = { username: "admin", password: "jangteam2025" };

function loginAdmin() {
  const u = document.getElementById("username").value.trim();
  const p = document.getElementById("password").value.trim();
  const e = document.getElementById("errorMsg");

  if (u === ADMIN.username && p === ADMIN.password) {
    localStorage.setItem("jangAdmin", "true");
    window.location.href = "index.html";
  } else {
    e.textContent = "❌ Username atau password salah.";
  }
}

function logoutAdmin() {
  if (confirm("Yakin ingin keluar?")) {
    localStorage.removeItem("jangAdmin");
    window.location.href = "login.html";
  }
}