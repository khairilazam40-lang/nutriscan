
// ==========================================
// NUTRISCAN - AUTHENTICATION
// ==========================================

function showRegister() {

    document.getElementById("loginForm")
        .classList.add("hidden");

    document.getElementById("registerForm")
        .classList.remove("hidden");

    clearMessage();
}


function showLogin() {

    document.getElementById("registerForm")
        .classList.add("hidden");

    document.getElementById("loginForm")
        .classList.remove("hidden");

    clearMessage();
}


function showMessage(message, success = false) {

    const element = document.getElementById("authMessage");

    element.textContent = message;

    element.style.color = success ? "green" : "red";
}


function clearMessage() {

    document.getElementById("authMessage").textContent = "";
}


// ==========================================
// REGISTER
// ==========================================

async function registerUser() {

    const name = document.getElementById("registerName").value.trim();

    const email = document.getElementById("registerEmail").value.trim();

    const password = document.getElementById("registerPassword").value;

    if (!name || !email || !password) {
        showMessage("Semua kolom harus diisi!");
        return;
    }

    if (password.length < 6) {
        showMessage("Password minimal 6 karakter!");
        return;
    }

    showMessage("Sedang membuat akun...", true);

    const { data, error } = await window.supabaseClient.auth.signUp({

        email: email,

        password: password,

        options: {
            data: {
                full_name: name
            }
        }

    });

    if (error) {
        showMessage(error.message);
        return;
    }

    showMessage(
        "Pendaftaran berhasil! Silakan cek email untuk konfirmasi akun.",
        true
    );

}


// ==========================================
// LOGIN
// ==========================================

 async function loginUser() {
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    const tombol = document.querySelector(
        'button[onclick="loginUser()"]'
    );

    if (!email || !password) {
        showMessage("Email dan password wajib diisi!");
        return;
    }

    if (tombol) {
        tombol.disabled = true;
        tombol.textContent = "Sedang login...";
    }

    try {
        const { data, error } =
            await window.supabaseClient.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;

        if (!data.session) {
            throw new Error("Sesi login belum berhasil dibuat.");
        }

        showMessage("Login berhasil! Membuka NutriScan...", true);

        window.location.replace("index.html");

    } catch (error) {
        showMessage("Login gagal: " + error.message);

        if (tombol) {
            tombol.disabled = false;
            tombol.textContent = "Login";
        }
    }
 }