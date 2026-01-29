// Hitung slip gaji
function hitungSlipGaji(anggota, totalHadir) {
  const gajiPokok = anggota.gaji;
  const gajiHarian = gajiPokok; // <-- tidak dibagi 22, 1 hari = gaji penuh
  const totalGaji = gajiHarian * totalHadir;

  document.getElementById("gajiPokok").textContent = "Rp " + gajiPokok.toLocaleString("id-ID");
  document.getElementById("totalHadir").textContent = totalHadir + " Hari";
  document.getElementById("gajiHarian").textContent = "Rp " + gajiHarian.toLocaleString("id-ID");
  document.getElementById("totalGaji").textContent = "Rp " + totalGaji.toLocaleString("id-ID");
}

function resetSlip() {
  document.getElementById("infoNama").textContent = "-";
  document.getElementById("infoJabatan").textContent = "-";
  document.getElementById("gajiPokok").textContent = "Rp 0";
  document.getElementById("totalHadir").textContent = "0 Hari";
  document.getElementById("gajiHarian").textContent = "Rp 0";
  document.getElementById("totalGaji").textContent = "Rp 0";
}