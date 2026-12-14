```javascript
(function () {
    const form = document.getElementById("register-form");
    const nameInput = document.getElementById("name");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirm-password");
    const motivationInput = document.getElementById("learning-motivation");
    const agreeTermsInput = document.getElementById("agree-terms");
    const submitButton = document.getElementById("register-submit");
    const errorBox = document.getElementById("register-error");
    const successDialog = document.getElementById("register-success-dialog");
    const successMessage = document.getElementById("register-success-message");
    const successOkButton = document.getElementById("register-success-ok");

    successOkButton.addEventListener("click", function () {
        successDialog.close();
        window.location.replace("login.html");
    });

    successDialog.addEventListener("cancel", function (event) {
        event.preventDefault();
    });

    form.addEventListener("submit", async function (event) {
        event.preventDefault();
        const name = nameInput.value.trim();
        const username = usernameInput.value.trim();
        const password = passwordInput.value;
        const learningMotivation = motivationInput ? motivationInput.value.trim() : "";
        const agreedTerms = Boolean(agreeTermsInput && agreeTermsInput.checked);

        clearMessages();
        if (!name || !username || !password || !confirmPasswordInput.value || !learningMotivation) {
            showError("Semua kolom wajib diisi.");
            return;
        }
        if (password !== confirmPasswordInput.value) {
            showError("Konfirmasi password tidak sama.");
            confirmPasswordInput.focus();
            return;
        }
        if (!agreedTerms) {
            showError("Anda harus menyetujui Syarat & Ketentuan serta Kebijakan Privasi.");
            agreeTermsInput?.focus();
            return;
        }

        const apiUrl = window.KAURA_AUTH_CONFIG && window.KAURA_AUTH_CONFIG.apiUrl;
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
                    password,
                    learningMotivation,
                    agreedTerms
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
            successMessage.textContent = result.message || "Silakan masuk menggunakan akun yang baru dibuat.";
            successDialog.showModal();
            successOkButton.focus();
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
    }
})();
