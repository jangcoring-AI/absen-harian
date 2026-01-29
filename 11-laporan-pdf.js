function downloadLaporanGajiPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const bulan = new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  doc.setFontSize(16);
  doc.text("Laporan Gaji Bulanan - Jang Team", 105, 20, { align: "center" });
  doc.setFontSize(11);
  doc.text("Periode: " + bulan, 105, 28, { align: "center" });

  const headers = [["No", "Nama", "Jabatan", "Hadir", "Gaji/Hari", "Total Gaji"]];
  const rows = [];

  anggota.forEach((a, i) => {
    const hadir = riwayat.filter(r => {
      const [tgl, bln, thn] = r.tanggal.split("/").map(Number);
      return bln === new Date().getMonth() + 1 && thn === new Date().getFullYear() && r.nama === a.nama && r.pulang !== "-";
    }).length;
    const total = a.gaji * hadir;
    rows.push([
      i + 1,
      a.nama,
      a.jabatan,
      hadir + " Hari",
      "Rp " + a.gaji.toLocaleString("id-ID"),
      "Rp " + total.toLocaleString("id-ID")
    ]);
  });

  doc.autoTable({
    head: headers,
    body: rows,
    startY: 40,
    theme: "grid",
    styles: { fontSize: 10, cellPadding: 3 },
    headStyles: { fillColor: [79, 70, 229] }
  });

  const totalGajiSeluruh = rows.reduce((sum, r) => {
    const num = parseInt(r[5].replace(/[^\d]/g, ""));
    return sum + num;
  }, 0);

  doc.text("Total Gaji Seluruh Anggota: Rp " + totalGajiSeluruh.toLocaleString("id-ID"), 14, doc.lastAutoTable.finalY + 10);

  doc.save(`Laporan_Gaji_${bulan.replace(/\s+/g, "_")}.pdf`);
}