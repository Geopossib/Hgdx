// ====================== PAGE MANAGEMENT ======================
function hideAllPages() {
    document.querySelectorAll('.page').forEach(p => p.classList.add('hidden'));
}

function showPage(pageId) {
    hideAllPages();
    const page = document.getElementById(pageId);
    if (page) page.classList.remove('hidden');

    // Call page-specific loaders
    if (pageId === 'dashboard-page') loadDashboard?.();
    if (pageId === 'upload-page')    initUploadPage?.();
    if (pageId === 'admin-page')     loadAdminPanel?.();
}

// ====================== NAVBAR ======================
function renderNavbar() {
    // same implementation as before — using currentUser and isAdminUser
}

// ====================== UTILITIES ======================
function formatDate(ts) {
    return ts ? new Date(ts.toDate()).toLocaleDateString() : '—';
}

// ====================== INITIALIZE ======================
function initializeApp() {
    showPage('home-page');
    renderNavbar();

    // Escape key handling
    document.addEventListener('keydown', e => {
        if (e.key === "Escape") {
            if (!document.getElementById('review-modal').classList.contains('hidden')) {
                closeReviewModal?.();
            } else if (!document.getElementById('auth-modal').classList.contains('hidden')) {
                hideAuthModal();
            }
        }
    });

    console.log('%cGDX Tech Build – Ready 🚀', 'color:#10b981; font-weight:bold');
}

window.onload = initializeApp;