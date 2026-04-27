function transfer(saldo, jumlah) {

    try {
        if (jumlah > saldo) {
            throw new Error("Saldo tidak cukup");
        }

        console.log("Transfer berhasil");
    }  catch (error) {
        console.log(error.message);
    }
}

transfer(10000, 1500);