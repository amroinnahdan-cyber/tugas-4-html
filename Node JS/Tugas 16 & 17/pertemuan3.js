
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
    console.log(x + y);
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
let Hello2 = Sapa("Wildan");
console.log(Hello2);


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

