// Update jam & tanggal real-time
function updateDateTime() {
  const now = new Date();

  // Format jam
  const time = now.toLocaleTimeString("id-ID", { hour12: false });

  // Format hari, tanggal bulan tahun
  const date = now.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  document.getElementById("realTimeClock").textContent = time;
  document.getElementById("realDate").textContent = date;
}

// Jalankan & update setiap detik
updateDateTime();
setInterval(updateDateTime, 1000);