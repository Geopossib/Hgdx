// Global state
let currentUser = null;
let isAdminUser = false;

function showAuthModal() {
    document.getElementById('auth-modal').classList.remove('hidden');
    switchAuthTab(0);
}

function hideAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
}

function switchAuthTab(tab) {
    // same implementation as before
}

async function signupWithEmail() {
    // same implementation as before
}

async function loginWithEmail() {
    // same
}

async function signInWithGoogle() {
    // same
}

async function createUserDocument(user) {
    // same
}

function logout() {
    auth.signOut().then(() => {
        currentUser = null;
        isAdminUser = false;
        renderNavbar();
        showPage('home-page');
    });
}

function checkIfAdmin() {
    isAdminUser = currentUser && currentUser.email === ADMIN_EMAIL;
}

// Auth state listener
auth.onAuthStateChanged(user => {
    currentUser = user;
    if (user) {
        checkIfAdmin();
        renderNavbar();
        if (!document.getElementById('home-page').classList.contains('hidden')) {
            showPage('dashboard-page');
        }
    } else {
        renderNavbar();
    }
});

// Export globals if using modules (optional)
window.currentUser = () => currentUser;
window.isAdminUser = () => isAdminUser;