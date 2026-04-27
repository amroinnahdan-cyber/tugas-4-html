const form = document.querySelector("#loginForm");

form.addEventListener("submit", function(e) {
    e.preventDefault(); // Biar halaman nggak refresh

    // WAJIB pakai .value di sini
    const user = document.querySelector("#username").value;
    const pass = document.querySelector("#password").value;
    const msg = document.querySelector("#message");

    if (user === "" || pass === "") {
        msg.innerText = "Wajib diisi!";
        msg.style.color = "red";
    } else if (user === "admin" && pass === "123") {
        msg.innerText = "Login Berhasil!";
        msg.className = "text-center mt-4 text-green-600 font-bold";
    } else {
        msg.innerText = "Username/Password Salah!";
        msg.className = "text-center mt-4 text-red-600 font-bold";
    }
});