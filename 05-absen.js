// Absen masuk & pulang
function filterNama() {
  const keyword = document.getElementById("searchNama").value.toLowerCase();
  const result = document.getElementById("searchResult");
  result.innerHTML = "";
  if (!keyword) return;

  anggota
    .filter(a => a.nama.toLowerCase().includes(keyword))
    .forEach(a => {
      const li = document.createElement("li");
      li.innerHTML = `<b>${a.nama}</b> <small>(${a.jabatan})</small>`;
      li.onclick = () => {
        selectedNama = a.nama;
        document.getElementById("searchNama").value = a.nama;
        result.innerHTML = "";
      };
      result.appendChild(li);
    });
}

function absenMasuk() {
  if (!selectedNama) return alert("Pilih nama anggota terlebih dahulu ❗");
  const today = new Date().toLocaleDateString("id-ID");
  const time = new Date().toLocaleTimeString("id-ID");

  const record = riwayat.find(r => r.nama === selectedNama && r.tanggal === today);
  if (record) return alert("Sudah absen masuk hari ini ❗");

  riwayat.push({ nama: selectedNama, tanggal: today, masuk: time, pulang: "-" });
  saveData();
  alert("Absen masuk berhasil ✔️");
}

function absenPulang() {
  if (!selectedNama) return alert("Pilih nama anggota terlebih dahulu ❗");
  const today = new Date().toLocaleDateString("id-ID");
  const time = new Date().toLocaleTimeString("id-ID");

  const record = riwayat.find(r => r.nama === selectedNama && r.tanggal === today);
  if (!record) return alert("Belum absen masuk ❗");
  if (record.pulang !== "-") return alert("Sudah absen pulang ❗");

  record.pulang = time;
  saveData();
  alert("Absen pulang berhasil ✔️");
}

function absenSakit() {
  if (!selectedNama) return alert("Pilih nama anggota terlebih dahulu ❗");
  const today = new Date().toLocaleDateString("id-ID");

  const record = riwayat.find(r => r.nama === selectedNama && r.tanggal === today);
  if (record) return alert("Sudah ada absen hari ini ❗");

  riwayat.push({
    nama: selectedNama,
    tanggal: today,
    masuk: "-",
    pulang: "-",
    keterangan: "Sakit"
  });
  saveData();
  alert("Status sakit berhasil dicatat ✅");
}

function absenLibur() {
  if (!selectedNama) return alert("Pilih nama anggota terlebih dahulu ❗");
  const today = new Date().toLocaleDateString("id-ID");

  const record = riwayat.find(r => r.nama === selectedNama && r.tanggal === today);
  if (record) return alert("Sudah ada absen hari ini ❗");

  riwayat.push({
    nama: selectedNama,
    tanggal: today,
    masuk: "-",
    pulang: "-",
    keterangan: "Libur"
  });
  saveData();
  alert("Status libur berhasil dicatat ✅");
}