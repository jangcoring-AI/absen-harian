// --- Dashboard ---
function loadDashboard() {
  // 1. Total anggota
  document.getElementById("dashAnggota").textContent = anggota.length;

  // 2. Hadir hari ini
  const today = new Date().toLocaleDateString("id-ID");
  const hadirToday = riwayat.filter(r => r.tanggal === today && r.pulang !== "-").length;
  document.getElementById("dashHadir").textContent = hadirToday;

  // 3. Total gaji bulan ini
  const bulan = new Date().getMonth() + 1;
  const tahun = new Date().getFullYear();
  let totalGaji = 0;

  riwayat.forEach(r => {
    const [tgl, bln, thn] = r.tanggal.split("/").map(Number);
    if (bln === bulan && thn === tahun && r.pulang !== "-") {
      const peg = anggota.find(p => p.nama === r.nama);
      if (peg) totalGaji += peg.gaji;
    }
  });
  document.getElementById("dashTotalGaji").textContent = "Rp " + totalGaji.toLocaleString("id-ID");

  // 4. Grafik 7 hari
  renderChart7Hari();
}

function renderChart7Hari() {
  const labels = [];
  const dataHadir = [];
  const dataTidak = [];

  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const hari = d.toLocaleDateString("id-ID", { weekday: "short", day: "2-digit" });
    const tgl = d.toLocaleDateString("id-ID");

    const total = riwayat.filter(r => r.tanggal === tgl).length;
    const hadir = riwayat.filter(r => r.tanggal === tgl && r.pulang !== "-").length;
    const tidak = total - hadir;

    labels.push(hari);
    dataHadir.push(hadir);
    dataTidak.push(tidak);
  }

  const ctx = document.getElementById("chartHadir").getContext("2d");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Hadir",
          data: dataHadir,
          backgroundColor: "#16a34a"
        },
        {
          label: "Tidak Hadir",
          data: dataTidak,
          backgroundColor: "#dc2626"
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: "top" }
      },
      scales: {
        x: { stacked: true },
        y: { stacked: true, beginAtZero: true }
      }
    }
  });
}

// --- Slip Gaji Keseluruhan Otomatis ---
function loadGajiKeseluruhan() {
  const bulan = new Date().getMonth() + 1;
  const tahun = new Date().getFullYear();
  const namaBulan = new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" });
  document.getElementById("bulanTahun").textContent = namaBulan;

  const tbody = document.querySelector("#tabelGajiKeseluruhan tbody");
  tbody.innerHTML = "";
  let totalGajiSeluruh = 0;

  anggota.forEach((a, i) => {
    const hadir = riwayat.filter(r => {
      const [tgl, bln, thn] = r.tanggal.split("/").map(Number);
      return bln === bulan && thn === tahun && r.nama === a.nama && r.pulang !== "-";
    }).length;

    const totalGajiPerOrang = a.gaji * hadir;
    totalGajiSeluruh += totalGajiPerOrang;

    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${a.nama}</td>
      <td>${a.jabatan}</td>
      <td>${hadir} Hari</td>
      <td>Rp ${a.gaji.toLocaleString("id-ID")}</td>
      <td>Rp ${totalGajiPerOrang.toLocaleString("id-ID")}</td>
    `;
    tbody.appendChild(tr);
  });

  document.getElementById("totalGajiSeluruh").textContent = "Rp " + totalGajiSeluruh.toLocaleString("id-ID");
}