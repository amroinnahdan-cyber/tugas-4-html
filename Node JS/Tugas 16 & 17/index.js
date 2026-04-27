// Variable
// Const untuk variabel yang tidak akan di ubah nilainya nanti (permanen)
const kelas = 10;

//Let untuk variabel yang bisa diubah nilainya nanti
let nama = "zuan";

//Cara penulisan variable
const nama_lengkap = "Irwan Adinata";
const namaLengkap = "Irwan Adinata";

// Tipe Data
// String, Number, Boolean (True atau False), Array, Object
// 1. String
const Teks = "Saya sedang belajar JS"

// 2. Number
const Umur = 20;

// 3.Boolean (True atau False)
const jawaban = 30 < 20;
console.log(jawaban);

// 4.Array
const namaSiswa = ["Rayhan", "Rafie", "Farros"];

// 5.Object
const identitasSiswa = {
    id : 1,
    nama_lengkap : "Rayhan Lengkap",
    username : "ray1200",
    umur : 16
};

console.log(namaSiswa)

// Function Declaration
function Helloworld() {
    console.log("Hello World");
    console.log("Hallo Dunia");
    console.log("Hi Everyone");
}


const Helloworld2 = () => {
    console.log("Hello Sayang");
    console.log("Hallo 😸");
    console.log("Hi Everyone");
}

Helloworld();
Helloworld2();


// Function Parameter
function Perkenalan(nama, umur) {
    console.log("Nama saya " + nama);
    console.log("Umur saya " + umur);
}

Perkenalan("Nahdan", 16);
Perkenalan("Pria Solo", 20);

function matematika(x, y) {
    console.log(3 * x + y);
}
matematika(5, 7);
matematika(10, 20);





// Function Return
//menghasilkan nilai dari sebuah fungsi dan nilai
function penjumlahan(a, b) {
    return a + b;
}

let hasil = penjumlahan(2, 2);//isi variabel hasil dengan nilai yang dikembalikan oleh fungsi penjumlahan 4
console.log(hasil);

function Sapa(nama) {
    //const hasil = `selamat Pagi ${nama}`;
    let akhir = "ganteng";
    const hasil = "Selamat Siang " + nama + " " + akhir;
    return hasil;
}
let Hello = Sapa("Wildan");
console.log(Hello);


//arrow function
const matematika2 = (x, y) => {
    console.log(x + y);
}

matematika2(5, 7);

const sapa2 = (nama) => {
    const hasil = `Selamat Malam ${nama}`;
    return hasil;
}

sapa2("Nahdan")
let tangkap2 = sapa2("Nahdan");
console.log(tangkap2);