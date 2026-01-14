/* =========================
   LOGIN
========================= */
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");

    if (username === "intan" && password === "12345") {
        window.location.href = "biodata.html";
    } else {
        error.textContent = "Username atau password salah!";
    }
}

/* =========================
   LANJUT KE MATERI
   (DATA DIRI SUDAH FIX)
========================= */
function lanjutMateri() {
    localStorage.setItem("nama", "Intan Ramadhani");
    localStorage.setItem("prodi", "Sistem Informasi");
    localStorage.setItem("fakultas", "Ilmu Komputer");
    localStorage.setItem("universitas", "Universitas Al Asyariah Mandar");

    window.location.href = "materi.html";
}

/* =========================
   TAMPILKAN DATA DI MATERI
========================= */
window.addEventListener("DOMContentLoaded", function () {
    const nama = document.getElementById("tNama");
    const prodi = document.getElementById("tProdi");
    const fakultas = document.getElementById("tFakultas");
    const universitas = document.getElementById("tUniv");

    if (nama && prodi && fakultas && universitas) {
        nama.textContent = localStorage.getItem("nama") || "-";
        prodi.textContent = localStorage.getItem("prodi") || "-";
        fakultas.textContent = localStorage.getItem("fakultas") || "-";
        universitas.textContent = localStorage.getItem("universitas") || "-";
    }
});
