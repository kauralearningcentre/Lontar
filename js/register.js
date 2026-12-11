(function () {
    const form = document.getElementById("register-form");
    const nameInput = document.getElementById("name");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const submitButton = document.getElementById("register-submit");
    const errorBox = document.getElementById("register-error");
    const successBox = document.getElementById("register-success");

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const name = nameInput.value.trim();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        clearMessages();
        if (!name || !username || !password || !confirmPasswordInput.value) {
            showError("Semua kolom wajib diisi.");
            return;
        }
        if (password !== confirmPasswordInput.value) {
            showError("Konfirmasi password tidak sama.");
            confirmPasswordInput.focus();
            return;
        }

        const apiUrl = window.KAURA_AUTH_CONFIG.apiUrl;
        if (!apiUrl) {
            showError("Pendaftaran belum aktif. Hubungi administrator.");
            return;
        }

        setLoading(true);
        try {
            const response = await fetch(apiUrl, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({
                    action: "register",
                    name,
                    username,
                    password
                })
            });

            if (!response.ok) {
                throw new Error("Tidak dapat terhubung ke server pendaftaran.");
            }

            const result = await response.json();
            if (!result.success) {
                throw new Error(result.message || "Pendaftaran gagal. Silakan coba lagi.");
            }

            form.reset();
            successBox.textContent = result.message || "Akun berhasil dibuat. Silakan masuk.";
            successBox.classList.remove("hidden");
        } catch (error) {
            showError(error.message || "Pendaftaran gagal. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    });

    function setLoading(loading) {
        submitButton.disabled = loading;
        submitButton.innerHTML = loading
            ? '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Memproses...'
            : '<i class="fa-solid fa-user-plus mr-2"></i> Daftar';
    }

    function showError(message) {
        errorBox.textContent = message;
        errorBox.classList.remove("hidden");
        form.classList.remove("animate-shake");
        void form.offsetWidth;
        form.classList.add("animate-shake");
    }

    function clearMessages() {
        errorBox.textContent = "";
        errorBox.classList.add("hidden");
        successBox.textContent = "";
        successBox.classList.add("hidden");
    }
})();
