function bagiAngka(a, b) {
    try {
        if (b === 0) {
            throw new Error("Tidak bisa membagi dengan nol");
        }

        let hasil = a / b;
        console.log(hasil);
        return hasil;
    } catch (error) {
        console.log(error.message);
    }
}

bagiAngka(10, 2);