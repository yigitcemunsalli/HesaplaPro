
// HTML elemanlarını seçme

const calculatorTitle = document.getElementById("calculatorTitle");
const calculatorDescription = document.getElementById("calculatorDescription");
const calculatorForm = document.getElementById("calculatorForm");
const calculatorFields = document.getElementById("calculatorFields");
const resultBox = document.getElementById("resultBox");
const resultValue = document.getElementById("resultValue");
const errorMessage = document.getElementById("errorMessage");
const formulaText = document.getElementById("formulaText");


// URL üzerinden hesaplama aracının ID bilgisini alma

const urlParams = new URLSearchParams(window.location.search);
const calculatorId = urlParams.get("id");


// Seçilen hesaplama aracını bulma

const selectedCalculator = calculators.find(function (calculator) {
    return calculator.id === calculatorId;
});


// Sayısal giriş alanı oluşturma

function createInput(id, label, placeholder, min = "") {

    return `
        <div class="form-group">
            <label for="${id}">${label}</label>
            <input
                type="number"
                id="${id}"
                placeholder="${placeholder}"
                min="${min}"
                step="any"
                required>
        </div>
    `;
}


// Tarih giriş alanı oluşturma

function createDateInput(id, label) {

    return `
        <div class="form-group">
            <label for="${id}">${label}</label>
            <input type="date" id="${id}" required>
        </div>
    `;
}


// Seçim alanı oluşturma

function createSelect(id, label, options) {

    let optionList = "";

    for (let i = 0; i < options.length; i++) {

        optionList += `
            <option value="${options[i].value}">
                ${options[i].text}
            </option>
        `;
    }

    return `
        <div class="form-group">
            <label for="${id}">${label}</label>
            <select id="${id}">
                ${optionList}
            </select>
        </div>
    `;
}


// Sayısal değer alma

function getNumber(id) {

    const value = document.getElementById(id).value;

    if (value.trim() === "") {
        throw new Error("Lütfen bütün alanları doldurun.");
    }

    const number = Number(value);

    if (!Number.isFinite(number)) {
        throw new Error("Geçerli bir sayı giriniz.");
    }

    return number;
}


// Seçilen değeri alma

function getValue(id) {

    return document.getElementById(id).value;
}


// Sonuçları düzenleme

function formatNumber(number) {

    if (!Number.isFinite(number)) {
        throw new Error("Hesaplama sonucu geçerli sayı aralığının dışında.");
    }

    return number.toLocaleString("tr-TR", {
        maximumFractionDigits: 20
    });
}


// Para birimi biçimlendirme

function formatMoney(number) {

    if (!Number.isFinite(number)) {
        throw new Error("Hesaplama sonucu çok büyük.");
    }

    return number.toLocaleString("tr-TR", {
        style: "currency",
        currency: "TRY"
    });
}


// Sonucu gösterme

function showResult(result) {

    resultValue.textContent = result;
    resultBox.hidden = false;
    errorMessage.hidden = true;
}


// Hata mesajını gösterme

function showError(message) {

    errorMessage.textContent = message;
    errorMessage.hidden = false;
    resultBox.hidden = true;
}


// Sonuçları temizleme

function clearResult() {

    resultBox.hidden = true;
    errorMessage.hidden = true;
    resultValue.textContent = "";
    errorMessage.textContent = "";
}


// Pozitif değer kontrolü

function checkPositive(number, name) {

    if (number <= 0) {
        throw new Error(name + " sıfırdan büyük olmalıdır.");
    }
}


// Negatif değer kontrolü

function checkNonNegative(number, name) {

    if (number < 0) {
        throw new Error(name + " negatif olamaz.");
    }
}


// Cinsiyet seçenekleri

const genderOptions = [
    { value: "male", text: "Erkek" },
    { value: "female", text: "Kadın" }
];


// Aktivite seçenekleri

const activityOptions = [
    { value: "1.2", text: "Hareketsiz" },
    { value: "1.375", text: "Az hareketli" },
    { value: "1.55", text: "Orta hareketli" },
    { value: "1.725", text: "Çok hareketli" },
    { value: "1.9", text: "Aşırı hareketli" }
];


// Uzunluk birimleri

const lengthOptions = [
    { value: "0.001", text: "Milimetre" },
    { value: "0.01", text: "Santimetre" },
    { value: "1", text: "Metre" },
    { value: "1000", text: "Kilometre" },
    { value: "0.0254", text: "İnç" },
    { value: "0.3048", text: "Fit" },
    { value: "1609.344", text: "Mil" }
];


// Ağırlık birimleri

const weightOptions = [
    { value: "0.000001", text: "Miligram" },
    { value: "0.001", text: "Gram" },
    { value: "1", text: "Kilogram" },
    { value: "1000", text: "Ton" },
    { value: "0.45359237", text: "Pound" },
    { value: "0.028349523125", text: "Ons" }
];


// Sıcaklık birimleri

const temperatureOptions = [
    { value: "celsius", text: "Celsius (°C)" },
    { value: "fahrenheit", text: "Fahrenheit (°F)" },
    { value: "kelvin", text: "Kelvin (K)" }
];


// Alan birimleri

const areaOptions = [
    { value: "0.0001", text: "Santimetrekare" },
    { value: "1", text: "Metrekare" },
    { value: "1000", text: "Dekar" },
    { value: "10000", text: "Hektar" },
    { value: "1000000", text: "Kilometrekare" }
];


// Dönüşüm alanlarını oluşturma

function createConversionFields(options) {

    return createInput("amount", "Değer", "Değer giriniz") +
        createSelect("fromUnit", "Mevcut birim", options) +
        createSelect("toUnit", "Dönüştürülecek birim", options);
}


// Sağlık hesaplama alanları

function createHealthFields() {

    return createInput("weight", "Kilo (kg)", "Örn: 75", 1) +
        createInput("height", "Boy (cm)", "Örn: 180", 1) +
        createInput("age", "Yaş", "Örn: 25", 18) +
        createSelect("gender", "Cinsiyet", genderOptions);
}


// Hesaplama aracının giriş alanlarını oluşturma

function loadCalculator() {

    if (!selectedCalculator) {

        calculatorTitle.textContent = "Hesaplama aracı bulunamadı";
        calculatorForm.hidden = true;

        document.getElementById("formulaInfo").hidden = true;

        showError("Lütfen ana sayfadan geçerli bir hesaplama aracı seçin.");

        return;
    }

    calculatorTitle.textContent = selectedCalculator.name;
    calculatorDescription.textContent = selectedCalculator.description;

    document.title = selectedCalculator.name + " | HesaplaPro";

    let fields = "";
    let formula = "";

    switch (calculatorId) {

        case "hesap-makinesi":

            fields =
                createInput("number1", "Birinci sayı", "Sayı giriniz") +
                createSelect("operation", "İşlem", [
                    { value: "add", text: "Toplama (+)" },
                    { value: "subtract", text: "Çıkarma (-)" },
                    { value: "multiply", text: "Çarpma (×)" },
                    { value: "divide", text: "Bölme (÷)" }
                ]) +
                createInput("number2", "İkinci sayı", "Sayı giriniz");

            formula = "Seçilen matematiksel işlem iki sayı üzerinde uygulanır.";

            break;


        case "yuzde":

            fields =
                createInput("number", "Sayı", "Örn: 500") +
                createInput("percent", "Yüzde (%)", "Örn: 20");

            formula = "Sonuç = Sayı × Yüzde / 100";

            break;


        case "ortalama":

            fields = `
                <div class="form-group">
                    <label for="numbers">
                        Sayılar (noktalı virgülle ayırınız)
                    </label>
                    <input type="text" id="numbers"
                           placeholder="10;20;30;40" required>
                </div>
            `;

            formula = "Ortalama = Sayıların toplamı / Sayı adedi";

            break;


        case "karekok":

            fields = createInput(
                "number", "Sayı", "Örn: 144", 0
            );

            formula = "Sonuç = √Sayı";

            break;


        case "kdv":

            fields =
                createInput("price", "KDV hariç fiyat (TL)", "Örn: 1000", 0) +
                createInput("rate", "KDV oranı (%)", "Örn: 20", 0);

            formula = "KDV tutarı = Fiyat × KDV oranı / 100";

            break;


        case "indirim":

            fields =
                createInput("price", "Ürün fiyatı (TL)", "Örn: 1000", 0) +
                createInput("rate", "İndirim oranı (%)", "Örn: 25", 0);

            formula = "İndirimli fiyat = Fiyat - (Fiyat × İndirim / 100)";

            break;


        case "kredi":

            fields =
                createInput("principal", "Kredi tutarı (TL)", "Örn: 100000", 1) +
                createInput("interest", "Aylık faiz oranı (%)", "Örn: 3", 0) +
                createInput("months", "Vade (ay)", "Örn: 12", 1);

            formula = "Eşit taksitli kredi formülü kullanılır. Vergiler, sigorta ve ek masraflar dahil değildir.";

            break;


        case "faiz":

            fields =
                createInput("principal", "Anapara (TL)", "Örn: 10000", 0) +
                createInput("rate", "Yıllık faiz oranı (%)", "Örn: 30", 0) +
                createInput("years", "Süre (yıl)", "Örn: 2", 0);

            formula = "Basit faiz = Anapara × Faiz oranı × Süre / 100";

            break;


        case "vki":

            fields =
                createInput("weight", "Kilo (kg)", "Örn: 75", 1) +
                createInput("height", "Boy (cm)", "Örn: 180", 1);

            formula = "VKİ = Kilo / Boy². Boy metre cinsinden kullanılır. Sonuç tıbbi tanı değildir.";

            break;


        case "bazal-metabolizma":

            fields = createHealthFields();

            formula = "Yetişkinler için Mifflin-St Jeor formülü kullanılır. Sonuç tahmini bir değerdir.";

            break;


        case "kalori":

            fields = createHealthFields() +
                createSelect("activity", "Aktivite seviyesi", activityOptions);

            formula = "Günlük kalori = Bazal metabolizma × Aktivite katsayısı. Sonuç tahminidir.";

            break;


        case "ideal-kilo":

            fields = createInput(
                "height", "Boy (cm)", "Örn: 180", 1
            );

            formula = "Yetişkinlerde 18,5–24,9 VKİ aralığına karşılık gelen referans kilo hesaplanır. Kişisel ideal kilo önerisi değildir.";

            break;


        case "yas":

            fields = createDateInput("birthDate", "Doğum tarihi");

            formula = "Bugünün tarihi ile doğum tarihi karşılaştırılarak tamamlanan yaş hesaplanır.";

            break;


        case "tarih":

            fields =
                createDateInput("startDate", "Başlangıç tarihi") +
                createDateInput("endDate", "Bitiş tarihi");

            formula = "İki tarih arasındaki fark gün cinsinden hesaplanır.";

            break;


        case "yakit":

            fields =
                createInput("distance", "Mesafe (km)", "Örn: 500", 0) +
                createInput("consumption", "Ortalama tüketim (L/100 km)", "Örn: 6", 0) +
                createInput("fuelPrice", "Yakıt litre fiyatı (TL)", "Örn: 50", 0);

            formula = "Maliyet = Mesafe × Tüketim / 100 × Litre fiyatı";

            break;


        case "hiz":

            fields =
                createInput("distance", "Mesafe (km)", "Örn: 120", 0) +
                createInput("hours", "Süre (saat)", "Örn: 2", 0);

            formula = "Ortalama hız = Mesafe / Süre";

            break;


        case "uzunluk":

            fields = createConversionFields(lengthOptions);
            formula = "Uzunluk önce metreye, ardından hedef birime dönüştürülür.";

            break;


        case "agirlik":

            fields = createConversionFields(weightOptions);
            formula = "Değer önce kilograma, ardından hedef birime dönüştürülür.";

            break;


        case "sicaklik":

            fields = createConversionFields(temperatureOptions);
            formula = "Sıcaklık önce Celsius, ardından hedef sıcaklık birimine dönüştürülür.";

            break;


        case "alan":

            fields = createConversionFields(areaOptions);
            formula = "Alan önce metrekareye, ardından hedef birime dönüştürülür.";

            break;

    }

    calculatorFields.innerHTML = fields;
    formulaText.textContent = formula;
}


// 1. Temel hesap makinesi

function calculateBasic() {

    const number1 = getNumber("number1");
    const number2 = getNumber("number2");
    const operation = getValue("operation");

    let result;

    switch (operation) {

        case "add":
            result = number1 + number2;
            break;

        case "subtract":
            result = number1 - number2;
            break;

        case "multiply":
            result = number1 * number2;
            break;

        case "divide":

            if (number2 === 0) {
                throw new Error("Bir sayı sıfıra bölünemez.");
            }

            result = number1 / number2;
            break;

        default:
            throw new Error("Geçersiz işlem.");
    }

    return formatNumber(result);
}


// 2. Yüzde hesaplama

function calculatePercentage() {

    const number = getNumber("number");
    const percent = getNumber("percent");

    return formatNumber(number * (percent / 100));
}


// 3. Ortalama hesaplama

function calculateAverage() {

    const values = getValue("numbers").split(";");

    let total = 0;

    for (let i = 0; i < values.length; i++) {

        if (values[i].trim() === "") {
            throw new Error("Lütfen geçerli sayılar giriniz.");
        }

        const number = Number(values[i].trim().replace(",", "."));

        if (!Number.isFinite(number)) {
            throw new Error("Lütfen yalnızca sayı giriniz.");
        }

        total += number;
    }

    return formatNumber(total / values.length);
}


// 4. Karekök hesaplama

function calculateSquareRoot() {

    const number = getNumber("number");

    checkNonNegative(number, "Sayı");

    return formatNumber(Math.sqrt(number));
}


// 5. KDV hesaplama

function calculateKdv() {

    const price = getNumber("price");
    const rate = getNumber("rate");

    checkNonNegative(price, "Fiyat");
    checkNonNegative(rate, "KDV oranı");

    const tax = price * rate / 100;
    const total = price + tax;

    return "KDV: " + formatMoney(tax) +
        " | Toplam: " + formatMoney(total);
}


// 6. İndirim hesaplama

function calculateDiscount() {

    const price = getNumber("price");
    const rate = getNumber("rate");

    checkNonNegative(price, "Fiyat");

    if (rate < 0 || rate > 100) {
        throw new Error("İndirim oranı 0 ile 100 arasında olmalıdır.");
    }

    const discount = price * rate / 100;
    const total = price - discount;

    return "İndirim: " + formatMoney(discount) +
        " | Yeni fiyat: " + formatMoney(total);
}


// 7. Kredi taksiti hesaplama

function calculateLoan() {

    const principal = getNumber("principal");
    const interest = getNumber("interest") / 100;
    const months = getNumber("months");

    checkPositive(principal, "Kredi tutarı");
    checkNonNegative(interest, "Faiz oranı");
    checkPositive(months, "Vade");

    if (!Number.isInteger(months)) {
        throw new Error("Vade tam sayı olmalıdır.");
    }

    let payment;

    if (interest === 0) {

        payment = principal / months;

    } else {

        payment = principal * interest /
            (1 - Math.pow(1 + interest, -months));

    }

    const total = payment * months;

    return "Aylık taksit: " + formatMoney(payment) +
        " | Toplam ödeme: " + formatMoney(total);
}


// 8. Basit faiz hesaplama

function calculateInterest() {

    const principal = getNumber("principal");
    const rate = getNumber("rate");
    const years = getNumber("years");

    checkNonNegative(principal, "Anapara");
    checkNonNegative(rate, "Faiz oranı");
    checkNonNegative(years, "Süre");

    const interest = principal * rate * years / 100;

    return "Faiz: " + formatMoney(interest) +
        " | Toplam: " + formatMoney(principal + interest);
}


// 9. Vücut kitle indeksi hesaplama

function calculateBmi() {

    const weight = getNumber("weight");
    const height = getNumber("height") / 100;

    checkPositive(weight, "Kilo");
    checkPositive(height, "Boy");

    const bmi = weight / (height * height);

    return "VKİ: " + formatNumber(bmi);
}


// Bazal metabolizma için ortak hesaplama fonksiyonu

function getBmr() {

    const weight = getNumber("weight");
    const height = getNumber("height");
    const age = getNumber("age");
    const gender = getValue("gender");

    checkPositive(weight, "Kilo");
    checkPositive(height, "Boy");

    if (age < 18 || !Number.isInteger(age)) {
        throw new Error("18 yaş veya üzeri geçerli bir yaş giriniz.");
    }

    let bmr = 10 * weight + 6.25 * height - 5 * age;

    if (gender === "male") {
        bmr += 5;
    } else {
        bmr -= 161;
    }

    checkPositive(bmr, "Hesaplanan enerji ihtiyacı");

    return bmr;
}


// 10. Bazal metabolizma hesaplama

function calculateBmr() {

    return formatNumber(Math.round(getBmr())) + " kcal/gün";
}


// 11. Günlük kalori hesaplama

function calculateCalories() {

    const activity = getNumber("activity");
    const calories = getBmr() * activity;

    return formatNumber(Math.round(calories)) + " kcal/gün";
}


// 12. Referans kilo hesaplama

function calculateIdealWeight() {

    const height = getNumber("height") / 100;

    checkPositive(height, "Boy");

    const minWeight = 18.5 * height * height;
    const maxWeight = 24.9 * height * height;

    return formatNumber(Math.round(minWeight * 10) / 10) +
        " - " +
        formatNumber(Math.round(maxWeight * 10) / 10) +
        " kg";
}


// 13. Yaş hesaplama

function calculateAge() {

    const birthValue = getValue("birthDate");

    if (!birthValue) {
        throw new Error("Doğum tarihi giriniz.");
    }

    const birthDate = new Date(birthValue + "T00:00:00");
    const today = new Date();

    if (birthDate > today) {
        throw new Error("Doğum tarihi gelecekte olamaz.");
    }

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDifference =
        today.getMonth() - birthDate.getMonth();

    if (
        monthDifference < 0 ||
        (monthDifference === 0 &&
            today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age + " yaş";
}


// 14. Tarih farkı hesaplama

function calculateDateDifference() {

    const startValue = getValue("startDate");
    const endValue = getValue("endDate");

    if (!startValue || !endValue) {
        throw new Error("Her iki tarihi de giriniz.");
    }

    const startDate = new Date(startValue + "T00:00:00Z");
    const endDate = new Date(endValue + "T00:00:00Z");

    if (endDate < startDate) {
        throw new Error("Bitiş tarihi başlangıç tarihinden önce olamaz.");
    }

    const difference = endDate - startDate;
    const days = difference / (1000 * 60 * 60 * 24);

    return formatNumber(days) + " gün";
}


// 15. Yakıt maliyeti hesaplama

function calculateFuel() {

    const distance = getNumber("distance");
    const consumption = getNumber("consumption");
    const fuelPrice = getNumber("fuelPrice");

    checkNonNegative(distance, "Mesafe");
    checkNonNegative(consumption, "Tüketim");
    checkNonNegative(fuelPrice, "Yakıt fiyatı");

    const fuelAmount = distance * consumption / 100;
    const totalCost = fuelAmount * fuelPrice;

    return formatNumber(fuelAmount) + " litre" +
        " | Maliyet: " + formatMoney(totalCost);
}


// 16. Hız hesaplama

function calculateSpeed() {

    const distance = getNumber("distance");
    const hours = getNumber("hours");

    checkNonNegative(distance, "Mesafe");
    checkPositive(hours, "Süre");

    return formatNumber(distance / hours) + " km/sa";
}


// Ortak birim dönüşüm fonksiyonu

function convertUnit() {

    const amount = getNumber("amount");
    const fromUnit = getNumber("fromUnit");
    const toUnit = getNumber("toUnit");

    checkNonNegative(amount, "Değer");

    const result = amount * fromUnit / toUnit;

    const select = document.getElementById("toUnit");

    const unitName = select.options[select.selectedIndex].text;

    return formatNumber(result) + " " + unitName;
}


// 17. Uzunluk dönüştürme

function calculateLength() {

    return convertUnit();
}


// 18. Ağırlık dönüştürme

function calculateWeight() {

    return convertUnit();
}


// 19. Sıcaklık dönüştürme

function calculateTemperature() {

    const amount = getNumber("amount");
    const fromUnit = getValue("fromUnit");
    const toUnit = getValue("toUnit");

    let celsius;
    let result;
    let unit;

    // Girilen değeri Celsius'a dönüştürme

    if (fromUnit === "celsius") {

        celsius = amount;

    } else if (fromUnit === "fahrenheit") {

        celsius = (amount - 32) * 5 / 9;

    } else {

        celsius = amount - 273.15;

    }

    if (celsius < -273.15 - 0.00000001) {

        throw new Error("Sıcaklık mutlak sıfırın altında olamaz.");

    }

    // Hedef birime dönüştürme

    if (toUnit === "celsius") {

        result = celsius;
        unit = "°C";

    } else if (toUnit === "fahrenheit") {

        result = celsius * 9 / 5 + 32;
        unit = "°F";

    } else {

        result = Math.max(0, celsius + 273.15);
        unit = "K";

    }

    return formatNumber(result) + " " + unit;
}


// 20. Alan dönüştürme

function calculateArea() {

    return convertUnit();
}


// Hesapla butonu işlem

calculatorForm.addEventListener("submit", function (event) {

    event.preventDefault();

    clearResult();

    try {

        let result;

        switch (calculatorId) {

            case "hesap-makinesi":
                result = calculateBasic();
                break;

            case "yuzde":
                result = calculatePercentage();
                break;

            case "ortalama":
                result = calculateAverage();
                break;

            case "karekok":
                result = calculateSquareRoot();
                break;

            case "kdv":
                result = calculateKdv();
                break;

            case "indirim":
                result = calculateDiscount();
                break;

            case "kredi":
                result = calculateLoan();
                break;

            case "faiz":
                result = calculateInterest();
                break;

            case "vki":
                result = calculateBmi();
                break;

            case "bazal-metabolizma":
                result = calculateBmr();
                break;

            case "kalori":
                result = calculateCalories();
                break;

            case "ideal-kilo":
                result = calculateIdealWeight();
                break;

            case "yas":
                result = calculateAge();
                break;

            case "tarih":
                result = calculateDateDifference();
                break;

            case "yakit":
                result = calculateFuel();
                break;

            case "hiz":
                result = calculateSpeed();
                break;

            case "uzunluk":
                result = calculateLength();
                break;

            case "agirlik":
                result = calculateWeight();
                break;

            case "sicaklik":
                result = calculateTemperature();
                break;

            case "alan":
                result = calculateArea();
                break;

            default:
                throw new Error("Hesaplama aracı bulunamadı.");
        }

        showResult(result);

    } catch (error) {

        showError(error.message);

    }

});




calculatorForm.addEventListener("reset", function () {

    clearResult();

});




loadCalculator();
