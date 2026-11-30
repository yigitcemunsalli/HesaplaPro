
// Hesaplama araçlarının listesi

const calculators = [
    {
        id: "hesap-makinesi",
        name: "Temel Hesap Makinesi",
        category: "matematik",
        icon: "🧮",
        description: "Toplama, çıkarma, çarpma ve bölme işlemleri yapın."
    },
    {
        id: "yuzde",
        name: "Yüzde Hesaplama",
        category: "matematik",
        icon: "%",
        description: "Bir sayının belirli bir yüzdesini hesaplayın."
    },
    {
        id: "ortalama",
        name: "Ortalama Hesaplama",
        category: "matematik",
        icon: "📊",
        description: "Sayıların aritmetik ortalamasını hesaplayın."
    },
    {
        id: "karekok",
        name: "Karekök Hesaplama",
        category: "matematik",
        icon: "√",
        description: "Bir sayının karekökünü hesaplayın."
    },
    {
        id: "kdv",
        name: "KDV Hesaplama",
        category: "finans",
        icon: "₺",
        description: "KDV tutarını ve KDV dahil fiyatı hesaplayın."
    },
    {
        id: "indirim",
        name: "İndirim Hesaplama",
        category: "finans",
        icon: "🏷️",
        description: "İndirimli ürün fiyatını hesaplayın."
    },
    {
        id: "kredi",
        name: "Kredi Taksiti Hesaplama",
        category: "finans",
        icon: "🏦",
        description: "Kredinizin tahmini aylık taksitini hesaplayın."
    },
    {
        id: "faiz",
        name: "Basit Faiz Hesaplama",
        category: "finans",
        icon: "💰",
        description: "Anapara üzerinden basit faiz getirisini hesaplayın."
    },
    {
        id: "vki",
        name: "Vücut Kitle İndeksi",
        category: "saglik",
        icon: "⚖️",
        description: "Boy ve kilo bilgilerinize göre VKİ değerini hesaplayın."
    },
    {
        id: "bazal-metabolizma",
        name: "Bazal Metabolizma",
        category: "saglik",
        icon: "🔥",
        description: "Dinlenme durumundaki tahmini enerji ihtiyacınızı hesaplayın."
    },
    {
        id: "kalori",
        name: "Günlük Kalori Hesaplama",
        category: "saglik",
        icon: "🍎",
        description: "Tahmini günlük kalori ihtiyacınızı hesaplayın."
    },
    {
        id: "ideal-kilo",
        name: "İdeal Kilo Hesaplama",
        category: "saglik",
        icon: "📏",
        description: "Boyunuza göre referans kilo aralığını hesaplayın."
    },
    {
        id: "yas",
        name: "Yaş Hesaplama",
        category: "gunluk",
        icon: "🎂",
        description: "Doğum tarihinize göre yaşınızı hesaplayın."
    },
    {
        id: "tarih",
        name: "Tarih Farkı Hesaplama",
        category: "gunluk",
        icon: "📅",
        description: "İki tarih arasındaki gün sayısını hesaplayın."
    },
    {
        id: "yakit",
        name: "Yakıt Maliyeti Hesaplama",
        category: "gunluk",
        icon: "⛽",
        description: "Yolculuğunuzun tahmini yakıt maliyetini hesaplayın."
    },
    {
        id: "hiz",
        name: "Hız Hesaplama",
        category: "gunluk",
        icon: "🚗",
        description: "Mesafe ve süreye göre ortalama hızı hesaplayın."
    },
    {
        id: "uzunluk",
        name: "Uzunluk Dönüştürme",
        category: "donusum",
        icon: "📐",
        description: "Farklı uzunluk birimleri arasında dönüşüm yapın."
    },
    {
        id: "agirlik",
        name: "Ağırlık Dönüştürme",
        category: "donusum",
        icon: "⚖️",
        description: "Farklı ağırlık birimleri arasında dönüşüm yapın."
    },
    {
        id: "sicaklik",
        name: "Sıcaklık Dönüştürme",
        category: "donusum",
        icon: "🌡️",
        description: "Celsius, Fahrenheit ve Kelvin dönüşümleri yapın."
    },
    {
        id: "alan",
        name: "Alan Dönüştürme",
        category: "donusum",
        icon: "📦",
        description: "Farklı alan ölçü birimleri arasında dönüşüm yapın."
    }
];


// HTML elemanlarını seçme

const calculatorGrid = document.getElementById("calculatorGrid");
const searchInput = document.getElementById("searchInput");
const noResults = document.getElementById("noResults");
const filterButtons = document.querySelectorAll(".filter-btn");

let selectedCategory = "all";


// Hesaplama kartlarını ekrana yazdırma

function showCalculators(list) {

    calculatorGrid.innerHTML = "";

    if (list.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    for (let i = 0; i < list.length; i++) {

        const calculator = list[i];

        const card = document.createElement("article");

        card.className = "calculator-card";

        card.innerHTML = `
            <div class="calculator-icon">
                ${calculator.icon}
            </div>

            <h3>${calculator.name}</h3>

            <p>${calculator.description}</p>

            <a class="calculator-link"
               href="hesaplama.html?id=${calculator.id}">
                Hesapla →
            </a>
        `;

        calculatorGrid.appendChild(card);
    }
}


// Arama ve kategori filtreleme

function filterCalculators() {

    const searchText = searchInput.value
        .toLocaleLowerCase("tr-TR")
        .trim();

    const filteredList = [];

    for (let i = 0; i < calculators.length; i++) {

        const calculator = calculators[i];

        const name = calculator.name.toLocaleLowerCase("tr-TR");

        const description = calculator.description
            .toLocaleLowerCase("tr-TR");

        const categoryMatch =
            selectedCategory === "all" ||
            calculator.category === selectedCategory;

        const searchMatch =
            name.includes(searchText) ||
            description.includes(searchText);

        if (categoryMatch && searchMatch) {

            filteredList.push(calculator);

        }
    }

    showCalculators(filteredList);
}


// Ana sayfa işlemleri

if (calculatorGrid && searchInput && noResults) {

    showCalculators(calculators);

    searchInput.addEventListener("input", function () {

        filterCalculators();

    });


    // Kategori butonlarının tıklanma işlemleri

    for (let i = 0; i < filterButtons.length; i++) {

        filterButtons[i].addEventListener("click", function () {

            for (let j = 0; j < filterButtons.length; j++) {

                filterButtons[j].classList.remove("active");

            }

            this.classList.add("active");

            selectedCategory = this.dataset.category;

            filterCalculators();

        });
    }
}


// Mobil menü

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function () {

        navMenu.classList.toggle("open");

        if (navMenu.classList.contains("open")) {

            menuToggle.textContent = "✕";
            menuToggle.setAttribute("aria-expanded", "true");
            menuToggle.setAttribute("aria-label", "Menüyü kapat");

        } else {

            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menüyü aç");

        }

    });

}
