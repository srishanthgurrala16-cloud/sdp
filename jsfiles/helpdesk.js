
    // Same simple JS from homepage
    function adminLogin() { window.location.href = 'admin.html'; }
    function logout() { window.location.href = 'login.html'; }
    
    const btn = document.getElementById('themeToggle');
    btn.onclick = function () { document.body.classList.toggle('dark'); }