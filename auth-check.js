// Redirect ke login jika belum login
if (!localStorage.getItem("jangAdmin")) {
  window.location.href = "login.html";
}