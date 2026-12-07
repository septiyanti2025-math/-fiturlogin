
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "" || pass === "") {
        alert("Username dan password harus diisi!");
        return;
    }

    localStorage.setItem("login", user);

    tampilkanDashboard();
}

function tampilkanDashboard() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("dashboard").style.display = "block";

    tampilkanTugas();
}

function tambahTugas() {
    let tugas = document.getElementById("tugas").value;

    if (tugas === "") {
        alert("Masukkan tugas terlebih dahulu!");
        return;
    }

    let daftar = JSON.parse(localStorage.getItem("tugas")) || [];

    daftar.push(tugas);

    localStorage.setItem("tugas", JSON.stringify(daftar));

    document.getElementById("tugas").value = "";

    tampilkanTugas();
}

function tampilkanTugas() {
    let daftar = JSON.parse(localStorage.getItem("tugas")) || [];
    let hasil = document.getElementById("daftarTugas");

    hasil.innerHTML = "";

    daftar.forEach(function(item, index) {
        hasil.innerHTML += `
            <li>
                ${item}
                <button onclick="hapusTugas(${index})">
                    Hapus
                </button>
            </li>
        `;
    });
}

function hapusTugas(index) {
    let daftar = JSON.parse(localStorage.getItem("tugas")) || [];

    daftar.splice(index, 1);

    localStorage.setItem("tugas", JSON.stringify(daftar));

    tampilkanTugas();
}

function logout() {
    localStorage.removeItem("login");

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginPage").style.display = "block";
}

// Memeriksa status login
if (localStorage.getItem("login")) {
    tampilkanDashboard();
}
