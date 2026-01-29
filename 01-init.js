// Inisialisasi data pertama kali
let anggota = JSON.parse(localStorage.getItem("anggota")) || [];
let riwayat = JSON.parse(localStorage.getItem("riwayat")) || [];

let selectedNama = null;        // untuk absen masuk/pulang
let selectedFilterNama = "";    // untuk filter riwayat

// Load awal
loadData();