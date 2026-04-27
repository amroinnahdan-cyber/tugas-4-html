// const judul = document.querySelector("#Judul");
// judul.innerText = "Hello World, Selamat Belajar DOM";
// judul.style.color = "green";


// const paragraf = document.querySelector(".Paragraph");
// paragraf.innerText = "Hello Dunia, Selamat Belajar DOM";

// const paragraf2 = document.querySelector("span");
// paragraf2.innerText = "Hello Dunia2, Selamat Belajar DOM";

// const h2 = document.querySelectorAll("h2");
// h2[0].innerText = "H0, diubah via querySelectorAll";
// h2[1].innerText = "H1, diubah via querySelectorAll";

// const sp = document.querySelectorAll("span");
// sp[0].innerText = "Span 1, diubah via querySelectorAll";
// sp[1].innerText = "Span 2, diubah via querySelectorAll";

// --- 1. getElementById ---
// Berhasil menangkap satu elemen spesifik
// const judul = document.getElementById("judul");
// judul.innerText = "Judul 1 Berubah!"; // T-nya harus besar
// function Login() {
//     alert("Login Berhasil!");
//     console.log("Login Berhasil boss!");

// }


// //Event Handler
// const buttonclick = document.querySelector("#buttonclick");
// buttonclick.onclick = Login = function() {
//     alert("Login Berhasil!");
//     console.log("Login Berhasil boss!");
// }
//  // Jangan lupa panggil fungsinya, jangan pakai () karena kita hanya ingin referensi fungsi, bukan menjalankannya langsung  

// //Event Listener
// const eventadd = document.querySelector("#eventadd");
// eventadd.addEventListener("click", function() {
//     alert("Login Berhasil!");
//     console.log("Login Berhasil boss!");
// });


// const text = document.querySelector("#text");
// const button = document.querySelector("#btn");
// const button2 = document.querySelector("#btn2") 

// button.addEventListener("click", function(){
//     text.innerText = "button di klik berubah";
// });

// button2.addEventListener("click", function(){
//     text.innerText = "button di klik berubah";
// });

//mouse over

// const allmouse = document.querySelector("#muover");

// allmouse.addEventListener("mouseover", function(){
//     allmouse.style.backgroundColor = "red";
// });

// allmouse.addEventListener("mouseout", function(){
//     allmouse.style.backgroundColor = "blue";
// });

//keydown
const kata = document.querySelector("#input");

kata.addEventListener("keydown", function(){
    console.log("yang di tekan", event.key)
})