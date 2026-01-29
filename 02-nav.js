// Navigasi antar halaman
function showSection(id) {
  document.querySelectorAll(".section").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  selectedNama = null;
  const input = document.getElementById("searchNama");
  if (id === "dashboard") loadDashboard();
  if (id === "dashboard") {
  loadDashboard();
  loadGajiKeseluruhan();
}
  if (input) input.value = "";
  loadData();
}

function navigate(id) {
  showSection(id);
  document.querySelector(".sidebar").classList.remove("active");
}

function toggleSidebar() {
  document.querySelector(".sidebar").classList.toggle("active");
}
