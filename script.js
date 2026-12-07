
// ==========================================
// NUTRISCAN - DATABASE MAKANAN
// Estimasi nutrisi untuk setiap 1 porsi
// ==========================================


const foodDatabase = {

    // MAKANAN UTAMA
    "Nasi Goreng": {
        category: "Makanan Utama",
        calories: 250,
        protein: 8,
        carbs: 35,
        fat: 9
    },

    "Nasi Padang": {
        category: "Makanan Utama",
        calories: 450,
        protein: 18,
        carbs: 55,
        fat: 18
    },

    "Ayam Geprek": {
        category: "Makanan Utama",
        calories: 400,
        protein: 25,
        carbs: 40,
        fat: 16
    },

    "Rendang": {
        category: "Lauk-Pauk",
        calories: 350,
        protein: 25,
        carbs: 8,
        fat: 25
    },

    "Nasi Uduk": {
        category: "Makanan Utama",
        calories: 300,
        protein: 7,
        carbs: 45,
        fat: 10
    },

    "Nasi Kuning": {
        category: "Makanan Utama",
        calories: 320,
        protein: 8,
        carbs: 48,
        fat: 10
    },

    // MAKANAN BERKUAH
    "Bakso": {
        category: "Makanan Berkuah",
        calories: 300,
        protein: 15,
        carbs: 30,
        fat: 12
    },

    "Soto Ayam": {
        category: "Makanan Berkuah",
        calories: 250,
        protein: 20,
        carbs: 25,
        fat: 8
    },

    "Rawon": {
        category: "Makanan Berkuah",
        calories: 350,
        protein: 25,
        carbs: 20,
        fat: 18
    },

    // MAKANAN SAYURAN
    "Gado-Gado": {
        category: "Sayuran",
        calories: 250,
        protein: 10,
        carbs: 28,
        fat: 12
    },

    "Pecel": {
        category: "Sayuran",
        calories: 220,
        protein: 9,
        carbs: 30,
        fat: 8
    },

    // MAKANAN LAINNYA
    "Sate Ayam": {
        category: "Lauk-Pauk",
        calories: 280,
        protein: 25,
        carbs: 12,
        fat: 14
    },

    "Mie Ayam": {
        category: "Makanan Utama",
        calories: 400,
        protein: 18,
        carbs: 55,
        fat: 12
    },

    "Pempek": {
        category: "Camilan",
        calories: 300,
        protein: 15,
        carbs: 35,
        fat: 10
    },

    "Martabak Telur": {
        category: "Camilan",
        calories: 350,
        protein: 15,
        carbs: 30,
        fat: 18
    },

    "Pisang Goreng": {
        category: "Camilan",
        calories: 200,
        protein: 2,
        carbs: 30,
        fat: 9
    },

    "Bakwan": {
        category: "Camilan",
        calories: 150,
        protein: 3,
        carbs: 18,
        fat: 8
    },

    // MINUMAN
    "Es Teh Manis": {
        category: "Minuman",
        calories: 100,
        protein: 0,
        carbs: 25,
        fat: 0
    },
  
    // MAKANAN TAMBAHAN

    "Ayam Bakar": {
        category: "Lauk-Pauk",
        calories: 300,
        protein: 28,
        carbs: 5,
        fat: 18
    },

    "Ayam Goreng": {
        category: "Lauk-Pauk",
        calories: 320,
        protein: 27,
        carbs: 8,
        fat: 20
    },

    "Ikan Bakar": {
        category: "Lauk-Pauk",
        calories: 220,
        protein: 28,
        carbs: 3,
        fat: 11
    },

    "Ikan Goreng": {
        category: "Lauk-Pauk",
        calories: 280,
        protein: 25,
        carbs: 5,
        fat: 18
    },

    "Telur Dadar": {
        category: "Lauk-Pauk",
        calories: 180,
        protein: 11,
        carbs: 2,
        fat: 14
    },

    "Telur Rebus": {
        category: "Lauk-Pauk",
        calories: 78,
        protein: 6,
        carbs: 1,
        fat: 5
    },

    "Tempe Goreng": {
        category: "Lauk-Pauk",
        calories: 190,
        protein: 10,
        carbs: 9,
        fat: 13
    },

    "Tahu Goreng": {
        category: "Lauk-Pauk",
        calories: 120,
        protein: 8,
        carbs: 5,
        fat: 8
    },

    "Bubur Ayam": {
        category: "Makanan Utama",
        calories: 300,
        protein: 15,
        carbs: 45,
        fat: 7
    },

    "Mie Goreng": {
        category: "Makanan Utama",
        calories: 400,
        protein: 12,
        carbs: 55,
        fat: 16
    },

    "Nasi Liwet": {
        category: "Makanan Utama",
        calories: 350,
        protein: 8,
        carbs: 50,
        fat: 12
    },

    "Nasi Campur": {
        category: "Makanan Utama",
        calories: 450,
        protein: 18,
        carbs: 60,
        fat: 15
    },

    "Lontong Sayur": {
        category: "Makanan Utama",
        calories: 350,
        protein: 10,
        carbs: 45,
        fat: 14
    },

    "Opor Ayam": {
        category: "Makanan Utama",
        calories: 400,
        protein: 25,
        carbs: 12,
        fat: 28
    },

    "Gulai Ayam": {
        category: "Makanan Utama",
        calories: 380,
        protein: 26,
        carbs: 8,
        fat: 27
    },

    "Soto Betawi": {
        category: "Makanan Berkuah",
        calories: 450,
        protein: 25,
        carbs: 20,
        fat: 30
    },

    "Sop Ayam": {
        category: "Makanan Berkuah",
        calories: 200,
        protein: 20,
        carbs: 15,
        fat: 7
    },

    "Sayur Asem": {
        category: "Sayuran",
        calories: 80,
        protein: 3,
        carbs: 15,
        fat: 2
    },

    "Sayur Lodeh": {
        category: "Sayuran",
        calories: 180,
        protein: 5,
        carbs: 15,
        fat: 11
    },

    "Capcay": {
        category: "Sayuran",
        calories: 150,
        protein: 7,
        carbs: 18,
        fat: 6
    },

    "Ketoprak": {
        category: "Makanan Utama",
        calories: 350,
        protein: 12,
        carbs: 50,
        fat: 11
    },

    "Karedok": {
        category: "Sayuran",
        calories: 220,
        protein: 9,
        carbs: 25,
        fat: 10
    },

    "Urap Sayur": {
        category: "Sayuran",
        calories: 160,
        protein: 5,
        carbs: 15,
        fat: 9
    },

    "Siomay": {
        category: "Camilan",
        calories: 250,
        protein: 15,
        carbs: 30,
        fat: 8
    },

    "Batagor": {
        category: "Camilan",
        calories: 300,
        protein: 12,
        carbs: 30,
        fat: 15
    },

    "Risol": {
        category: "Camilan",
        calories: 180,
        protein: 5,
        carbs: 20,
        fat: 9
    },

    "Onde-Onde": {
        category: "Camilan",
        calories: 140,
        protein: 3,
        carbs: 22,
        fat: 5
    },

    "Roti Bakar": {
        category: "Camilan",
        calories: 250,
        protein: 6,
        carbs: 35,
        fat: 10
    },

    "Es Jeruk": {
        category: "Minuman",
        calories: 120,
        protein: 1,
        carbs: 28,
        fat: 0
    },

    "Jus Alpukat": {
        category: "Minuman",
        calories: 250,
        protein: 4,
        carbs: 30,
        fat: 14
    },

};



// ==========================================
// PENYIMPANAN DATA
// ==========================================

let history = [];

let currentPhotoURL = null;


// ==========================================
// TANGGAL
// ==========================================

function getTodayKey() {
    const now = new Date();

    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function getTodayDisplay() {
    return new Date().toLocaleDateString("id-ID");
}


// ==========================================
// NAVIGASI HALAMAN
// ==========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    if (pageId === "history") {
        displayHistory();
    }

    if (pageId === "home") {
        updateCalories();
    }
}


// ==========================================
// PREVIEW FOTO
// ==========================================

function previewFood(event) {

    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Pilih file gambar terlebih dahulu.");
        event.target.value = "";
        return;
    }

    const preview = document.getElementById("preview");

    if (currentPhotoURL) {
        URL.revokeObjectURL(currentPhotoURL);
    }

    currentPhotoURL = URL.createObjectURL(file);

    preview.src = currentPhotoURL;
    preview.style.display = "block";

    document.getElementById("result").innerHTML = `
        <p>Foto berhasil dipilih!</p>
        <p>Silakan cocokkan foto dengan katalog makanan.</p>
    `;
}


// ==========================================
// PENCARIAN MAKANAN
// ==========================================


function filterFoodCatalog() {

    const keyword = document
        .getElementById("foodSearch")
        .value.toLowerCase()
        .trim();

    const select = document.getElementById("foodSelect");

    const selectedValue = select.value;

    select.innerHTML = `
        <option value="">Pilih makanan</option>
    `;

    Object.keys(foodDatabase).forEach(foodName => {

        const food = foodDatabase[foodName];

        const matchesName = foodName
            .toLowerCase()
            .includes(keyword);

        const matchesCategory = food.category
            .toLowerCase()
            .includes(keyword);

        if (matchesName || matchesCategory) {

            const option = document.createElement("option");

            option.value = foodName;

            option.textContent =
                foodName + " - " + food.category;

            select.appendChild(option);
        }

    });

    if (selectedValue && foodDatabase[selectedValue]) {
        select.value = selectedValue;
    }
}



// ==========================================
// MEMILIH MAKANAN
// ==========================================

function selectCatalogFood() {

    const foodName = document.getElementById("foodSelect").value;

    const portion = Number(
        document.getElementById("foodPortion").value
    );

    if (!foodName) {
        alert("Pilih makanan terlebih dahulu.");
        return;
    }

    showResult(foodName, portion);
}


// ==========================================
// MENGHITUNG NUTRISI BERDASARKAN PORSI
// ==========================================

function showResult(foodName, portion = 1) {
    const food = foodDatabase[foodName];

    if (!food) {
        alert("Makanan tidak ditemukan.");
        return;
    }

    const calories = Math.round(food.calories * portion);
    const protein = (food.protein * portion).toFixed(1);
    const carbs = (food.carbs * portion).toFixed(1);
    const fat = (food.fat * portion).toFixed(1);

    document.getElementById("result").innerHTML = `
        <div class="result-card">
            <h3>${foodName}</h3>
            <p>Kategori: ${food.category}</p>
            <p>Jumlah: ${portion} porsi</p>

            <h2>${calories} kcal</h2>

            <p>Protein: ${protein} gram</p>
            <p>Karbohidrat: ${carbs} gram</p>
            <p>Lemak: ${fat} gram</p>

            <small>*Nilai nutrisi merupakan estimasi.</small>

            <br><br>

            <button id="saveFoodButton">
                Simpan ke Riwayat
            </button>
        </div>
    `;
}
    document.getElementById("saveFoodButton")
        .addEventListener("click", function() {
            saveFood(foodName, portion);
        });




// ==========================================
// ANALISIS FOTO
// ==========================================

function analyzeFood() {
    if (typeof window.runFoodRecognition !== "function") {
        alert("Mesin AI belum siap. Coba refresh aplikasi.");
        return;
    }

    window.runFoodRecognition();
}

// ==========================================
// MENGHUBUNGKAN AI DENGAN KATALOG
// ==========================================

window.selectAIFood = function(foodName) {

    if (!foodDatabase[foodName]) {
        alert("Makanan belum tersedia di katalog.");
        return;
    }

    // Isi pencarian katalog
    document.getElementById("foodSearch").value = foodName;

    // Perbarui pilihan katalog
    filterFoodCatalog();

    // Pilih makanan secara otomatis
    document.getElementById("foodSelect").value = foodName;

    // Gunakan porsi yang dipilih pengguna
    const portion = Number(
        document.getElementById("foodPortion").value
    ) || 1;

    // Tampilkan hasil nutrisi
    showResult(foodName, portion);

    // Arahkan pengguna ke hasil
    document.getElementById("result").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
};

// ==========================================
// MENYIMPAN MAKANAN
// ==========================================


async function saveFood(foodName, portion = 1) {
    const { data: userData, error: userError } =
        await window.supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        alert("Silakan login terlebih dahulu!");
        return;
    }

    const food = foodDatabase[foodName];

    if (!food) {
        alert("Data makanan tidak ditemukan!");
        return;
    }

    const multiplier = Number(portion) || 1;

    const { error } = await window.supabaseClient
        .from("food_history")
        .insert({
            user_id: userData.user.id,
            food_name: foodName,
            portion: multiplier,
            calories: Math.round(food.calories * multiplier),
            protein: Number((food.protein * multiplier).toFixed(1)),
            carbs: Number((food.carbs * multiplier).toFixed(1)),
            fat: Number((food.fat * multiplier).toFixed(1))
        });

    if (error) {
        console.error(error);
        alert("Gagal menyimpan makanan!");
        return;
    }

    alert("Makanan berhasil disimpan!");

    await loadFoodHistory();
    updateCalories();
    displayHistory();
}


async function loadFoodHistory() {
    const { data: userData, error: userError } =
        await window.supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        history = [];
        return;
    }

    const { data, error } = await window.supabaseClient
        .from("food_history")
        .select("*")
        .eq("user_id", userData.user.id)
        .order("consumed_at", { ascending: false });

    if (error) {
        console.error("Gagal mengambil riwayat:", error);
        alert("Gagal memuat riwayat makanan: " + error.message);
        return;
    }

    history = data.map(item => {
        const tanggal = new Date(item.consumed_at);

        return {
    id: item.id,
    name: item.food_name,
    portion: Number(item.portion || 1),
    calories: Number(item.calories),
    protein: Number(item.protein),
    carbs: Number(item.carbs),
    fat: Number(item.fat),
    date: tanggal.toLocaleDateString("id-ID"),
    dateKey: tanggal.toLocaleDateString("en-CA")
};
    });

    console.log("Riwayat makanan berhasil dimuat dari Supabase!");
}

// ==========================================
// TOTAL KALORI DAN NUTRISI HARIAN
// ==========================================

function updateCalories() {

    const today = getTodayKey();

    const todayHistory = history.filter(item => {

        return item.dateKey === today ||
            (!item.dateKey && item.date === getTodayDisplay());

    });

    const totalCalories = todayHistory.reduce(
        (sum, item) => sum + Number(item.calories || 0), 0
    );

    const calorieElement = document.getElementById("totalCalories");

    const progressElement = document.getElementById("calorieProgress");

    if (calorieElement) {
        calorieElement.innerText = totalCalories + " kcal";
    }

    if (progressElement) {

        const progress = Math.min(
            (totalCalories / 2000) * 100, 100
        );

        progressElement.style.width = progress + "%";
    }
}


// ==========================================
// MENAMPILKAN RIWAYAT
// ==========================================

function displayHistory() {

    const container = document.getElementById("historyList");

    if (!container) return;

    if (history.length === 0) {

        container.innerHTML = `
            <p>Belum ada riwayat makanan.</p>
        `;

        return;
    }

    const sortedHistory = [...history].reverse();

    container.innerHTML = sortedHistory.map(item => `

        <div class="history-item">

            <h3>${item.name}</h3>

            <h4>${item.calories} kcal</h4>

            <p>Jumlah: ${item.portion ?? 1} porsi</p>

            <p>Protein: ${item.protein ?? "-"} gram</p>

            <p>Karbohidrat: ${item.carbs ?? "-"} gram</p>

            <p>Lemak: ${item.fat ?? "-"} gram</p>

            <small>${item.date}</small>

        </div>

    `).join("");
}



// ==========================================
// NUTRISCAN - SIMPAN PROFIL KE SUPABASE
// ==========================================

async function saveProfile() {

    // Ambil pengguna yang sedang login
    const { data: userData, error: userError } =
        await window.supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        alert("Silakan login terlebih dahulu!");
        return;
    }

    const user = userData.user;

    // Ambil data dari form
    const profile = {

        id: user.id,

        name: document.getElementById("userName").value.trim(),

        age: Number(document.getElementById("userAge").value) || null,

        height: Number(document.getElementById("userHeight").value) || null,

        weight: Number(document.getElementById("userWeight").value) || null

    };

    if (!profile.name) {
        alert("Nama tidak boleh kosong!");
        return;
    }

    // Simpan ke tabel profiles
    const { error } = await window.supabaseClient
        .from("profiles")
        .upsert(profile, {
            onConflict: "id"
        });

    if (error) {
        console.error("Gagal menyimpan profil:", error);
        alert("Gagal menyimpan profil: " + error.message);
        return;
    }

    alert("Profil berhasil disimpan ke Supabase!");
}


// ==========================================
// NUTRISCAN - MEMUAT PROFIL DARI SUPABASE
// ==========================================

async function loadProfile() {

    const { data: userData, error: userError } =
        await window.supabaseClient.auth.getUser();

    if (userError || !userData.user) {
        console.log("Pengguna belum login.");
        return;
    }

    const user = userData.user;

    const { data, error } = await window.supabaseClient
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

    if (error) {
        console.error("Gagal memuat profil:", error);
        return;
    }

    if (!data) {
        console.log("Profil belum tersedia.");
        return;
    }

    document.getElementById("userName").value =
        data.name || "";

    document.getElementById("userAge").value =
        data.age || "";

    document.getElementById("userHeight").value =
        data.height || "";

    document.getElementById("userWeight").value =
        data.weight || "";

    console.log("Profil berhasil dimuat dari Supabase!");
}



// ==========================================
// SAAT APLIKASI DIBUKA
// ==========================================

async function checkSession() {
    try {
        const { data, error } =
            await window.supabaseClient.auth.getSession();

        if (error) {
            console.error("Gagal memeriksa sesi:", error);
            window.location.replace("auth.html");
            return false;
        }

        if (!data.session) {
            window.location.replace("auth.html");
            return false;
        }

        return true;

    } catch (error) {
        console.error("Kesalahan sesi:", error);
        window.location.replace("auth.html");
        return false;
    }
}

document.addEventListener("DOMContentLoaded", async function() {

    const loginValid = await checkSession();

    if (!loginValid) {
        return;
    }

    await loadProfile();
    await loadFoodHistory();

    updateCalories();
    displayHistory();
});

// LOGOUT YANG LEBIH RINGAN
async function logoutUser() {
    const konfirmasi = confirm("Yakin ingin keluar dari akun?");

    if (!konfirmasi) return;

    const tombol = document.querySelector(".logout-btn");

    if (tombol) {
        tombol.disabled = true;
        tombol.innerHTML = "Sedang keluar...";
    }

    try {
        // Logout hanya dari perangkat/sesi ini
        const { error } = await window.supabaseClient.auth.signOut({
            scope: "local"
        });

        if (error) throw error;

        // Kembali ke halaman login
        window.location.replace("auth.html");

    } catch (error) {
        alert("Logout gagal: " + error.message);

        if (tombol) {
            tombol.disabled = false;
            tombol.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
        }
    }
}