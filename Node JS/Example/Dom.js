// --- 1. getElementById ---
// Berhasil menangkap satu elemen spesifik
const judul = document.getElementById("judul");
judul.innerText = "Judul 1 Berubah!"; // T-nya harus besar

// --- 2. getElementsByClassName ---
// Ini menghasilkan daftar, jadi kita simpan di variabel
const koleksiJudul2 = document.getElementsByClassName("judul2");
// Kita harus pilih indeks [0] karena ini adalah elemen pertama yang ketemu
koleksiJudul2[0].innerText = "Judul 2 Berubah via Class!";
koleksiJudul2[0].style.color = "blue";

// --- 3. getElementsByTagName ---
// Mengambil semua tag <h1> di halaman
const semuaH1 = document.getElementsByTagName("h1");
// h1 ketiga (Judul 3) ada di indeks nomor 2 (0, 1, 2)
semuaH1[2].innerText = "Judul 3 Berubah via Tag!";
semuaH1[2].style.color = "red";innerText = "Berubah!"; 
