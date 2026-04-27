//soal 1
function hitungTotalBelanja(totalBelanja, isMember) {
    let diskon = 0;

    // 1. Logika belanja khusus Member
    if (isMember) {
        diskon += 0.05; // Semua member otomatis dapat diskon dasar 5%

        if (totalBelanja >= 500000) {
            diskon += 0.20; // Tambahan 20% jika belanja >= 500rb
        } else if (totalBelanja >= 300000) {
            diskon += 0.10; // Tambahan 10% jika belanja >= 300rb
        }
    } 
    // 2. Logika belanja Non-Member (Bisa ditambahkan di sini jika ingin diskon juga)

    // 3. Perhitungan Akhir
    let totalBayar = totalBelanja - (totalBelanja * diskon);
    
    console.log("Total Belanja: Rp" + totalBelanja);
    console.log("Status Member: " + isMember);
    console.log("Total yang harus dibayar: Rp" + totalBayar);
    console.log("---------------------------");
}

// PEMANGGILAN (Harus di luar kurung kurawal fungsi)
hitungTotalBelanja(700000, true);
hitungTotalBelanja(200000, false);
hitungTotalBelanja(350000, true); 