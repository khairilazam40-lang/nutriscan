
import { pipeline } from
    "https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2";

let foodClassifier = null;
let isLoadingModel = false;

// Mencocokkan label AI dengan katalog NutriScan
const food101ToCatalog = {
    "fried rice": "Nasi Goreng",
    "fried_rice": "Nasi Goreng",
    "meat loaf": "Rendang",
    "meat_loaf": "Rendang",
    "soup": "Bakso",
    "pizza": null,
    "hamburger": null,
    "sushi": null,
    "spring rolls": null,
    "spring_rolls": null
};

function matchFoodToCatalog(label) {
    const normalized = label
        .toLowerCase()
        .replace(/_/g, " ")
        .trim();

    // Cocokkan dengan daftar alias AI
    if (food101ToCatalog[normalized] !== undefined) {
        return food101ToCatalog[normalized];
    }

    // Cocokkan langsung dengan nama katalog
    const matched = Object.keys(foodDatabase).find(name =>
        name.toLowerCase() === normalized
    );

    return matched || null;
}

async function getFoodClassifier() {
    if (foodClassifier) return foodClassifier;

    if (isLoadingModel) {
        throw new Error("Model AI sedang dimuat. Tunggu sebentar.");
    }

    isLoadingModel = true;

    try {
        console.log("Memuat model AI Food-101...");

        foodClassifier = await pipeline(
            "image-classification",
            "onnx-community/swin-finetuned-food101-ONNX"
        );

        console.log("Model AI berhasil dimuat!");

        return foodClassifier;

    } finally {
        isLoadingModel = false;
    }
}

window.runFoodRecognition = async function() {

    const file = document.getElementById("foodImage").files[0];
    const resultBox = document.getElementById("result");

    if (!file) {
        alert("Ambil foto makanan terlebih dahulu.");
        return;
    }

    if (!file.type.startsWith("image/")) {
        alert("File harus berupa gambar.");
        return;
    }

    resultBox.innerHTML = `
        <h3>Menganalisis Makanan...</h3>
        <p>AI sedang memeriksa foto kamu.</p>
        <p>Pemakaian pertama mungkin membutuhkan waktu lebih lama.</p>
    `;

    const imageURL = URL.createObjectURL(file);

    try {
        const classifier = await getFoodClassifier();

        const predictions = await classifier(imageURL, {
            top_k: 5
        });

        if (!predictions || predictions.length === 0) {
            throw new Error("AI belum bisa mengenali gambar.");
        }

        resultBox.innerHTML = `
            <div class="result-card">
                <h3>Hasil Pengenalan AI</h3>
                <p>Pilih hasil yang paling sesuai dengan foto.</p>
                <div id="aiPredictionList"></div>
            </div>
        `;

        const list = document.getElementById("aiPredictionList");

        predictions.forEach((item, index) => {

            const foodName = matchFoodToCatalog(item.label);

            const prediction = document.createElement("div");
            prediction.className = "ai-prediction";

            const title = document.createElement("p");
            title.textContent =
                `${index + 1}. ${item.label} (${(item.score * 100).toFixed(1)}%)`;

            prediction.appendChild(title);

            if (foodName) {

                const button = document.createElement("button");
                button.textContent = `Gunakan ${foodName}`;

                button.addEventListener("click", () => {
                    window.selectAIFood(foodName);
                });

                prediction.appendChild(button);

            } else {

                const note = document.createElement("small");
                note.textContent =
                    "Belum cocok dengan katalog. Silakan cari manual.";

                prediction.appendChild(note);
            }

            list.appendChild(prediction);
        });

    } catch (error) {

        console.error("AI Recognition Error:", error);

        resultBox.innerHTML = `
            <div class="result-card">
                <h3>AI gagal memproses foto</h3>
                <p>${error.message}</p>
                <p>Periksa koneksi internet dan coba lagi.</p>
            </div>
        `;

    } finally {
        URL.revokeObjectURL(imageURL);
    }
};
