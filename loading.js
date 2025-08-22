// Loading screen handler
window.addEventListener('load', function() {
    const loadingPage = document.getElementById('loading-page');
    if (loadingPage) {
        loadingPage.style.opacity = '0';
        loadingPage.style.transition = 'opacity .8s ease';
        setTimeout(() => {
            loadingPage.style.display = 'none';
        }, 1000);
    }
});

// Fallback timeout
setTimeout(() => {
    const loadingPage = document.getElementById('loading-page');
    if (loadingPage) {
        loadingPage.style.display = 'none';
    }
}, 8000);
