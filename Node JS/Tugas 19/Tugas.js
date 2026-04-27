//Tugas Spread Operator Pada Array
const buah1 = ["apel", "mangga"];
const buah3 = ["jeruk", "pisang"];
const gabunganBuah = [...buah1, ...buah3];
console.log(gabunganBuah);

//Tugas Spread Operator Pada Object
const dataUser = {
 nama: "Budi",
 umur: 20
}

const dataKontak = {
 email: "budi@gmail.com",
 kota: "Bandung"
}
const gabunganData = {...dataUser, ...dataKontak};
console.log(gabunganData);