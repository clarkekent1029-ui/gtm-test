// auth.js
document.addEventListener("DOMContentLoaded", function() {
    const isLoggedIn = localStorage.getItem('is_logged_in');
    const userEmail = localStorage.getItem('user_email');
    const userId = localStorage.getItem('user_id');

    // 1. Push User-ID to Data Layer if logged in
    if (isLoggedIn && userId) {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
            'event': 'user_login_state',
            'user_id': userId
        });
    }

    // 2. Inject dynamic navigation bar at the top of the page
    const headerHTML = `
        <nav style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; padding: 12px 24px; background: #ffffff; color: #2c353d; border-bottom: 1px solid #e6e3dc; box-shadow: 0 2px 10px rgba(30, 41, 59, 0.03); font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Inter, sans-serif; font-size: 0.92rem;">
            <div><a href="index.html" style="color: #1e293b; text-decoration: none; font-weight: 650; letter-spacing: -0.01em;">MyStore</a></div>
            <div style="display: flex; align-items: center; gap: 12px;">
                ${isLoggedIn 
                    ? `<span style="color: #475569; font-weight: 500;">👤 ${userEmail}</span> <button id="logout-btn" style="padding: 6px 12px; background: #fef2f2; color: #dc2626; border: 1px solid #fecaca; cursor: pointer; border-radius: 7px; font-weight: 500; font-size: 0.85rem;">Logout</button>` 
                    : `<a href="login.html" style="color: #ffffff; text-decoration: none; padding: 6px 14px; background: #3b5bdb; border-radius: 7px; font-weight: 500; font-size: 0.85rem; box-shadow: 0 2px 6px rgba(59, 91, 219, 0.18);">Login</a>`}
            </div>
        </nav>
    `;

    document.body.insertAdjacentHTML('afterbegin', headerHTML);

    // 3. Handle Logout action
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('is_logged_in');
            localStorage.removeItem('user_email');
            localStorage.removeItem('user_id');
            window.location.href = 'index.html';
        });
    }
});
