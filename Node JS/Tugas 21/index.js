//pola segitiga bintang menggunakan looping
for (let i = 1; i <= 5; i++) {
    let pattern = '';
    for (let j = 1; j <= i; j++) {
        pattern += '* ';
    }    console.log(pattern);
}

//Filter angka genap dari array menggunakan looping
let angka = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let angkaGenap = [];
for (let i = 0; i < angka.length; i++) {
    if (angka[i] % 2 === 0) {   
        angkaGenap.push(angka[i]);
    }   
}
console.log(angkaGenap);

//Faktorial menggunakan looping
function faktorial(parameter) {
    let hasil = 1; 
    for (let variabel = 1; variabel <= parameter; variabel++) {
        hasil = hasil * variabel; 
    }
    return hasil;
}
console.log(faktorial(9)); 