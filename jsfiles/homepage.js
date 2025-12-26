// Simple navigation functions
    function loginAsCitizen() {
        window.location.href = 'citizen.html';
    }

    function loginAsPolitician() {
        window.location.href = 'politician.html';
    }

    function adminLogin() {
        window.location.href = 'admin.html';
    }

    function logout() {
        window.location.href = 'login.html';
    }

    // Simple theme toggle - exactly like your example
    const btn = document.getElementById('themeToggle');
    btn.onclick = function () {
        document.body.classList.toggle('dark');
    }