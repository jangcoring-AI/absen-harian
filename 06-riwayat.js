// Tampilkan riwayat absen
function loadFilterNama() {
  const select = document.getElementById("filterNama");
  if (!select) return;
  select.innerHTML = `<option value="">-- Pilih Anggota --</option>`;
  anggota.forEach(a => {
    const opt = document.createElement("option");
    opt.value = opt.textContent = a.nama;
    select.appendChild(opt);
  });
}

function filterRiwayat() {
  selectedFilterNama = document.getElementById("filterNama").value;
  renderRiwayat();
}

function renderRiwayat() {
  const tbody = document.getElementById("riwayatTable");
  tbody.innerHTML = "";

  if (!selectedFilterNama) {
    resetSlip();
    return;
  }

  const dataAnggota = anggota.find(a => a.nama === selectedFilterNama);
  document.getElementById("infoNama").textContent = dataAnggota.nama;
  document.getElementById("infoJabatan").textContent = dataAnggota.jabatan;

  const data = riwayat.filter(r => r.nama === selectedFilterNama);
  let totalHadir = 0;

  data.forEach((r, i) => {
    const hari = new Date(r.tanggal.split("/").reverse().join("-")).toLocaleDateString("id-ID", { weekday: "long" });
    const hadir = r.masuk !== "-" && r.pulang !== "-";
    const keterangan = r.keterangan || (hadir ? "Hadir" : "Tidak Lengkap");
    if (hadir) totalHadir++;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${r.tanggal}</td>
      <td>${hari}</td>
      <td>${r.masuk}</td>
      <td>${r.pulang}</td>
      <td>${keterangan}</td>
      <td>
        <button class="delete-btn" onclick="hapusRiwayat('${r.nama}', '${r.tanggal}')">Hapus</button>
      </td>`;
    tbody.appendChild(tr);
  });

  hitungSlipGaji(dataAnggota, totalHadir);
}

function hapusRiwayat(nama, tanggal) {
  if (!confirm("Hapus data absen ini?")) return;
  const idx = riwayat.findIndex(r => r.nama === nama && r.tanggal === tanggal);
  if (idx > -1) {
    riwayat.splice(idx, 1);
    saveData();
  }
}