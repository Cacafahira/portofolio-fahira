// LOGIN FORM
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;

        if (username ==="fahira" && password === "12345") {
            alert("Login berhasil! selamat datanf Fahira.");
            window.location.href = "welcome.html";
        } else {
            alert("Username atau password salah!");
        }
    });
}