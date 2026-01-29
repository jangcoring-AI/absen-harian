// Simpan & ambil data dari localStorage
function saveData() {
  localStorage.setItem("anggota", JSON.stringify(anggota));
  localStorage.setItem("riwayat", JSON.stringify(riwayat));
  renderAnggota();
  renderRiwayat();
}

function loadData() {
  renderAnggota();
  renderRiwayat();
  loadFilterNama();
}