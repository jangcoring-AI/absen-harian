// Kelola data anggota
function tambahAnggota() {
  const nama = document.getElementById("anggotaNama").value.trim();
  const jabatan = document.getElementById("anggotaJabatan").value.trim();
  const gaji = document.getElementById("anggotaGaji").value;

  if (!nama || !jabatan || !gaji) {
    alert("Lengkapi semua data ❗");
    return;
  }

  anggota.push({ nama, jabatan, gaji: parseInt(gaji) });
  saveData();

  // Reset form
  document.getElementById("anggotaNama").value = "";
  document.getElementById("anggotaJabatan").value = "";
  document.getElementById("anggotaGaji").value = "";
}

function renderAnggota() {
  const tbody = document.getElementById("anggotaTable");
  tbody.innerHTML = "";
  anggota.forEach((a, i) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${a.nama}</td>
      <td>${a.jabatan}</td>
      <td>Rp ${a.gaji.toLocaleString("id-ID")}</td>
      <td>
        <button class="delete-btn" onclick="hapusAnggota(${i})">Hapus</button>
      </td>`;
    tbody.appendChild(tr);
  });
}

function hapusAnggota(index) {
  if (confirm("Yakin ingin menghapus anggota ini?")) {
    anggota.splice(index, 1);
    saveData();
  }
}