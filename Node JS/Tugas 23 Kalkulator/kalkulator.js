const readline = require('readline');
//gunakan readline untuk membaca input dari user
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function hitung(ekspresi) {

    ekspresi = ekspresi.trim();

    const pola = /^(\d+)\s*([\+\-\*\/\%])\s*(\d+)$/;
    const cocok = ekspresi.match(pola);

    if (!cocok) {
        return 'Format salah. Contoh: 10 + 5';
    }

    const a = parseFloat(cocok[1]);
    const op = cocok[2];
    const b = parseFloat(cocok[3]);

    switch (op) {
        case '+': return a + b;
        case '-': return a - b;
        case '*': return a * b;
        case '/':
            if (b === 0) return 'Error: tidak bisa dibagi dengan nol';
            return a / b;
        case '%': return a % b;
    }
};

function tampilkanbantuan() {

    console.log('');
    console.log('Operator yang didukung: +, -, *, /, %');
    console.log('');
    console.log('ketik "exit" untuk keluar dari aplikasi');
}

function tanya() {
    rl.question('>> ', (input) => {
        input = input.trim();

        if (input === 'exit' || input === 'keluar') {
            rl.close();
            return;
        }

        if (input === 'bantuan' || input === 'help') {
            tampilkanbantuan();
            tanya();
            return;
        }

        const hasil = hitung(input);
        console.log('   = ' + hasil);
        console.log('');
        tanya();
    });
}


console.log("================================");
    console.log("Welcome to My Calculator App!");
    console.log("==============================="); 

    tampilkanbantuan();
    tanya();