// Main page functionality
function openGame(game) {
    window.location.href = `${game}.html`;
}

// Initialize main page
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('index.html') || 
        window.location.pathname === '/') {
        checkLoginStatus();
    }
});