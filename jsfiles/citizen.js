 // Login Function
function loginCitizen() {
    let username = document.getElementById("c-username").value;
    let password = document.getElementById("c-password").value;
    let error = document.getElementById("c-error");

    if (username === "citizen" && password === "1234") {
        localStorage.setItem("citizenLoggedIn", "true");

        document.getElementById("login-section").style.display = "none";
        document.getElementById("citizen-panel").style.display = "flex";
    } else {
        error.textContent = "Invalid username or password!";
    }
}

// Auto Login Check
document.addEventListener("DOMContentLoaded", () => {
    const loggedIn = localStorage.getItem("citizenLoggedIn");

    if (loggedIn === "true") {
        document.getElementById("login-section").style.display = "none";
        document.getElementById("citizen-panel").style.display = "flex";
    }
});

// Logout
function logoutCitizen() {
    localStorage.removeItem("citizenLoggedIn");
    window.location.reload();
}

// Submit Issue Form (Example)
document.addEventListener("DOMContentLoaded", () => {
    const issueForm = document.getElementById("issueForm");

    if (issueForm) {
        issueForm.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Issue submitted successfully!");
        });
    }
});