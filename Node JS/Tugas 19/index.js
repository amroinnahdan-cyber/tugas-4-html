//spread operator dan rest operator
// 1, spread operator
const obj1 = {
    name: "John",
    age: 30
}

const obj2 = {...obj1};
console.log(obj2); 

//gabungan object
const mentor = {
    name: "zuan"
}

const mapel = {
    mapel: "javascript"
}

const gabungan = {...mentor, ...mapel};
console.log(gabungan);

//Array
const buah = ["apel", "jeruk", "mangga"];
const buah2 = [...buah];
console.log(buah2);

//Penggabungan array
const nama = ["nahdan", "rava", "salim"];
const nama2 = ["dimas", "fauzan", "farhan"];
const gabunganNama = [...nama, ...nama2];

console.log(gabunganNama);
console.log(gabunganNama[3]);

// 2. rest operator
const belajarRest = (siswa, ...nama) => {
    console.log(siswa);
    console.log(nama);
}
belajarRest("Daftar Siswa", "nahdan", "rava", "salim");

