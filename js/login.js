(function () {
    const form = document.getElementById("login-form");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const submitButton = document.getElementById("login-submit");
    const errorBox = document.getElementById("login-error");
    const showPasswordButton = document.getElementById("show-password");

    const existingSession = window.KAURA_AUTH.getSession();
    if (existingSession) {
        redirectAfterLogin();
        return;
    }

    showPasswordButton.addEventListener("click", function () {
        const visible = passwordInput.type === "text";
        passwordInput.type = visible ? "password" : "text";
        showPasswordButton.innerHTML = visible
            ? '<i class="fa-solid fa-eye"></i>'
            : '<i class="fa-solid fa-eye-slash"></i>';
        showPasswordButton.setAttribute("aria-label", visible ? "Tampilkan password" : "Sembunyikan password");
        passwordInput.focus();
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        clearError();
        if (!username || !password) {
            showError("Username dan password wajib diisi.");
            return;
        }

        const apiUrl = window.KAURA_AUTH_CONFIG.apiUrl;
        if (!apiUrl) {
            showError("Login belum aktif. Tambahkan URL Google Apps Script pada js/auth.js.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({
                    action: "login",
                    username,
                    password
                })
            });

            if (!response.ok) {
                throw new Error("Tidak dapat terhubung ke server login.");
            }

            const result = await response.json();
            if (!result.success) {
                throw new Error(result.message || "Username atau password salah.");
            }

            window.KAURA_AUTH.saveSession({
                token: result.token,
                name: result.name,
                username: result.username || username
            });
            redirectAfterLogin();
        } catch (error) {
            showError(error.message || "Login gagal. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    });

    function setLoading(loading) {
        submitButton.disabled = loading;
        submitButton.innerHTML = loading
            ? '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Memproses...'
            : '<i class="fa-solid fa-arrow-right-to-bracket mr-2"></i> Masuk';
    }

    function showError(message) {
        errorBox.textContent = message;
        errorBox.classList.remove("hidden");
        form.classList.remove("animate-shake");
        void form.offsetWidth;
        form.classList.add("animate-shake");
    }

    function clearError() {
        errorBox.textContent = "";
        errorBox.classList.add("hidden");
    }

    function redirectAfterLogin() {
        const params = new URLSearchParams(window.location.search);
        const redirect = params.get("redirect");
        let destination = new URL("index.html", window.location.href);

        if (redirect) {
            const requestedDestination = new URL(redirect, window.location.href);
            if (requestedDestination.origin === window.location.origin) {
                destination = requestedDestination;
            }
        }

        window.location.replace(destination.href);
    }
})();
