function parseData(data) {
    try {
        let hasil = JSON.parse(data);
        console.log(hasil);
    } catch (error) {
        console.log("JSON tidak valid");
    }
}

parseData('{"nama": "Nahdan"}');