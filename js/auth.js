/**
 * Kaura Learning Centre authentication helpers.
 * Set KAURA_AUTH_API_URL after deploying the Google Apps Script Web App.
 */
window.KAURA_AUTH_CONFIG = {
    apiUrl: "https://script.google.com/macros/s/AKfycbwFixhNpoRuojtIE9lYqUdH7GruLhnI3B663_TvPFNYsrKsDrzRQ0RqMRV1TkBW8c7MAQ/exec",
    loginPage: "login.html",
    sessionKey: "kaura_auth_session",
    ttlDays: 7
};

window.KAURA_AUTH = {
    getSession() {
        try {
            const session = JSON.parse(localStorage.getItem(window.KAURA_AUTH_CONFIG.sessionKey));
            if (!session || !session.token || !session.expiresAt) return null;
            if (Date.now() >= Number(session.expiresAt)) {
                this.logout(false);
                return null;
            }
            return session;
        } catch (error) {
            this.logout(false);
            return null;
        }
    },

    saveSession(payload) {
        const session = {
            token: payload.token || payload.sessionToken || "",
            name: payload.name || payload.username || "Siswa",
            username: payload.username || "",
            expiresAt: Date.now() + window.KAURA_AUTH_CONFIG.ttlDays * 24 * 60 * 60 * 1000
        };

        if (!session.token) {
            throw new Error("Login berhasil, tetapi server tidak mengembalikan token sesi.");
        }
        localStorage.setItem(window.KAURA_AUTH_CONFIG.sessionKey, JSON.stringify(session));
    },

    logout(redirect = true) {
        localStorage.removeItem(window.KAURA_AUTH_CONFIG.sessionKey);
        if (redirect) {
            window.location.replace(window.KAURA_AUTH_CONFIG.loginPage);
        }
    },

    requireLogin() {
        const currentPage = window.location.pathname.replace(/\\/+$/, "").split("/").pop().toLowerCase() || "index.html";
        const loginPage = window.KAURA_AUTH_CONFIG.loginPage.split("/").pop().toLowerCase();
        if ([loginPage, "register.html", "register"].includes(currentPage)) return;
        if (!this.getSession()) {
            const redirect = encodeURIComponent(currentPage + window.location.search + window.location.hash);
            window.location.replace(`${window.KAURA_AUTH_CONFIG.loginPage}?redirect=${redirect}`);
        }
    }
};

window.KAURA_AUTH.requireLogin();
