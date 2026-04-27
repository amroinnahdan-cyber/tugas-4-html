function cekUmur(umur) {
    try {
        if (isNaN(umur)) {
            throw new Error("Input harus berupa angka");
        }

        if (umur < 0) {
            throw new Error("Umur tidak boleh negatif");
        }

console.log("Umur: " , umur);
    } catch (error) {
        console.log(error.message);
    }
}
cekUmur(25);