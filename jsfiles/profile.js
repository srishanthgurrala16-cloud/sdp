
    function logoutCitizen() {
        localStorage.removeItem("citizenLoggedIn");
        window.location.href = 'login.html';
    }