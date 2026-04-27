//soal 3
const tahunKabisat = (tahun) => {

    if (tahun % 400 === 0 || tahun % 4 === 0) { // Cek jika tahun habis dibagi 400
        console.log("ini tahun kabisat");
    } else {
        console.log("ini bukan tahun kabisat");
    }
};

tahunKabisat(2020); // Output: ini tahun kabisat
tahunKabisat(2021); // Output: ini bukan tahun kabisat