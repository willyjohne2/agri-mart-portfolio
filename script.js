// Simple SPA navigation
function showPage(page) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(section => section.style.display = 'none');
    document.getElementById(page).style.display = '';

    // Update nav active state
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(link => {
        if (link.getAttribute('href').includes(page)) {
            link.classList.add('active');
        }
    });
}

// On load, show Home
window.onload = function() {
    showPage('home');
};