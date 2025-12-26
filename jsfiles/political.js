// Login functionality
const loginPage = document.getElementById('login-section');
const dashboardPage = document.getElementById('dashboard-page');
const loginBtn = document.getElementById('loginBtn');
const logoutBtn = document.getElementById('logoutBtn');
const errorMsg = document.getElementById('error-msg');

loginBtn.addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Dummy authentication
    if(username === "politician" && password === "12345") {
        loginPage.style.display = "none";
        dashboardPage.style.display = "flex";
    } else {
        errorMsg.textContent = "Invalid username or password!";
    }
});

// Logout functionality
logoutBtn.addEventListener('click', () => {
    dashboardPage.style.display = "none";
    loginPage.style.display = "block";
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
    errorMsg.textContent = '';
});

// Respond function for issues
function respond(issueId) {
    alert(`Responding to issue ID: ${issueId}`);
}