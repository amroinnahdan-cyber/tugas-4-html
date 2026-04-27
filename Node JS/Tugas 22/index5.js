function cekUmur(umur) {
    try {
        if (umur < 18) {
            throw new Error("Umur harus minimal 18 tahun");
        }

        console.log("Akses diberikan");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        console.log("Proses pengecekan umur selesai");
    }
}

cekUmur(20);