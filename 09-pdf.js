// Gunakan nama fungsi global agar bisa dipanggil dari onclick
function downloadSlipPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");

  const nama = document.getElementById("infoNama").textContent;
  const jabatan = document.getElementById("infoJabatan").textContent;
  const gajiPokok = document.getElementById("gajiPokok").textContent;
  const totalHadir = document.getElementById("totalHadir").textContent;
  const gajiHarian = document.getElementById("gajiHarian").textContent;
  const totalGaji = document.getElementById("totalGaji").textContent;

  // Kop
  doc.setFontSize(16);
  doc.text("SLIP GAJI", 105, 20, { align: "center" });
  doc.setFontSize(11);
  doc.text("Jang Team - " + new Date().toLocaleDateString("id-ID"), 105, 28, { align: "center" });

  // Info pegawai
  doc.text("Nama", 20, 45);
  doc.text(": " + nama, 50, 45);
  doc.text("Jabatan", 20, 52);
  doc.text(": " + jabatan, 50, 52);

  // Slip
  doc.text("Gaji Pokok", 20, 65);
  doc.text(": " + gajiPokok, 70, 65);
  doc.text("Total Hadir", 20, 72);
  doc.text(": " + totalHadir, 70, 72);
  doc.text("Gaji / Hari", 20, 79);
  doc.text(": " + gajiHarian, 70, 79);
  doc.text("Total Gaji Diterima", 20, 90);
  doc.text(": " + totalGaji, 70, 90);

  // Tabel riwayat
  const table = document.getElementById("riwayatTable");
  const headers = ["No", "Tanggal", "Hari", "Jam Masuk", "Jam Pulang", "Keterangan"];
  const rows = [];
  table.querySelectorAll("tr").forEach(tr => {
    const cols = tr.querySelectorAll("td");
    if (cols.length) {
      rows.push([
        cols[0].textContent,
        cols[1].textContent,
        cols[2].textContent,
        cols[3].textContent,
        cols[4].textContent,
        cols[5].textContent
      ]);
    }
  });

  doc.autoTable({
    head: [headers],
    body: rows,
    startY: 105,
    theme: "grid", // garis kolom rapi
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [79, 70, 229] }
  });

  // Download
  doc.save(`Slip_Gaji_${nama.replace(/\s+/g, "_")}.pdf`);
}