   function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    const adminUser = "admin";
    const adminPass = "1234";

    if (user === adminUser && pass === adminPass) {

        localStorage.setItem("isLoggedIn", "true");

        document.getElementById("login-section").style.display = "none";
        document.getElementById("admin-panel").style.display = "flex";

    } else {
        document.getElementById("error").innerText = "Invalid username or password!";
    }
}

function logout() {
    if (confirm("Are you sure you want to logout?")) {
        localStorage.removeItem("isLoggedIn");

        document.getElementById("admin-panel").style.display = "none";
        document.getElementById("login-section").style.display = "block";
    }
}