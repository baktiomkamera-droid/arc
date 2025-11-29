function login() {
    let user = document.getElementById("username").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (pass === "1234") {
        document.getElementById("login-page").classList.remove("active");
        document.getElementById("stock-page").classList.add("active");
    } else {
        alert("Şifre yanlış kanka :)");
    }
}

function logout() {
    document.getElementById("stock-page").classList.remove("active");
    document.getElementById("login-page").classList.add("active");
}
