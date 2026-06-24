// ===== TABLE SHIO (Berdasarkan tabel yang diberikan) =====
const tableShio = [
    { name: 'Kuda', numbers: [1, 13, 25, 37, 49, 61, 73, 85, 97] },
    { name: 'Ular', numbers: [2, 14, 26, 38, 50, 62, 74, 86, 98] },
    { name: 'Naga', numbers: [3, 15, 27, 39, 51, 63, 75, 87, 99] },
    { name: 'Kelinci', numbers: [4, 16, 28, 40, 52, 64, 76, 88, 0] },
    { name: 'Harimau', numbers: [5, 17, 29, 41, 53, 65, 77, 89] },
    { name: 'Kerbau', numbers: [6, 18, 30, 42, 54, 66, 78, 90] },
    { name: 'Tikus', numbers: [7, 19, 31, 43, 55, 67, 79, 91] },
    { name: 'Babi', numbers: [8, 20, 32, 44, 56, 68, 80, 92] },
    { name: 'Anjing', numbers: [9, 21, 33, 45, 57, 69, 81, 93] },
    { name: 'Ayam', numbers: [10, 22, 34, 46, 58, 70, 82, 94] },
    { name: 'Monyet', numbers: [11, 23, 35, 47, 59, 71, 83, 95] },
    { name: 'Kambing', numbers: [12, 24, 36, 48, 60, 72, 84, 96] }
];

// ===== DATA SHIO UNTUK GAMBAR (Disesuaikan dengan nama file) =====
const dataShio = [
    { name: 'Tikus', file: 'tikus.png' },
    { name: 'Kerbau', file: 'kerbau.png' },
    { name: 'Harimau', file: 'harimau.png' },
    { name: 'Kelinci', file: 'kelinci.png' },
    { name: 'Naga', file: 'naga.png' },
    { name: 'Ular', file: 'ular.png' },
    { name: 'Kuda', file: 'kuda.png' },
    { name: 'Kambing', file: 'kambing.png' },
    { name: 'Monyet', file: 'monyet.png' },
    { name: 'Ayam', file: 'ayam.png' },
    { name: 'Anjing', file: 'anjing.png' },
    { name: 'Babi', file: 'babi.png' }
];

// ===== DATA SYAIR =====
const daftarSyair = [
    "Tak hanya suka mari berbagi duri\nAku siap ada di sisi\nTak perlu ragu lagi untuk datang\nMari bersama bahagiakan hati",
    "Di bawah langit yang sama\nKita berbagi mimpi dan asa\nJangan pernah menyerah\nKarena esok selalu ada cahaya",
    "Hari berganti malam tiba\nKenangan terukir indah di jiwa\nLangkah kaki tetap melangkah\nMenyusuri jalan penuh cerita",
    "Sinar mentari pagi menyapa\nMembangunkan semangat yang terlupa\nHidup adalah perjalanan\nNikmati setiap detik dengan ceria",
    "Bintang bersinar di malam sunyi\nMenemani hati yang sepi\nPercayalah pada takdir\nKebahagiaan akan selalu menghampiri",
    "Angin berbisik lembut\nMembawa pesan dari masa lalu\nJadikan hari ini lebih baik\nUntuk masa depan yang lebih cerah",
    "Setiap tetes hujan membawa berkah\nMenumbuhkan harapan di tanah kering\nJangan pernah lelah berdoa\nKarena Tuhan selalu mendengar",
    "Langkah kecil membawa perubahan\nDari titik nol menuju puncak\nTeruslah berjuang dan bertahan\nKarena kesuksesan milik orang yang pantang menyerah",
    "Malam berganti fajar menyingsing\nHarapan baru hadir di hati\nJangan pernah berhenti melangkah\nKejayaan menanti di ujung jalan",
    "Seperti ombak yang tak pernah lelah\nTerus bergulir tanpa henti\nBegitulah hidup yang penuh warna\nTerus berjuang sampai akhir nanti"
];

// ===== ELEMEN DOM =====
const dateDisplay = document.getElementById('currentDate');
const shioImage = document.getElementById('shioImage');
const shioName = document.getElementById('shioName');
const shioNumber = document.getElementById('shioNumber');
const bbfsDisplay = document.getElementById('bbfsDisplay');
const colokDisplay = document.getElementById('colokDisplay');
const mainDisplay = document.getElementById('mainDisplay');
const angka4dDisplay = document.getElementById('angka4dDisplay');
const syairContent = document.getElementById('syairContent');
const generateBtn = document.getElementById('generateBtn');
const downloadBtn = document.getElementById('downloadBtn');

// ===== FUNGSI UTILITY =====
function getTodayDate() {
    const now = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 
                    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    
    const dayName = days[now.getDay()];
    const date = now.getDate();
    const monthName = months[now.getMonth()];
    const year = now.getFullYear();
    
    return `${dayName}, ${date} ${monthName} ${year}`;
}

// ===== FUNGSI MENDAPATKAN SHIO BERDASARKAN TAHUN =====
function getShioByYear(year) {
    // Menggunakan siklus 12 tahun
    // Tahun 2026 = Kuda (index 0)
    const baseYear = 2026;
    const shioIndex = ((year - baseYear) % 12 + 12) % 12;
    
    // Urutan shio dari tabel (mulai dari Kuda = index 0)
    const shioOrder = ['Kuda', 'Ular', 'Naga', 'Kelinci', 'Harimau', 'Kerbau', 
                       'Tikus', 'Babi', 'Anjing', 'Ayam', 'Monyet', 'Kambing'];
    
    const shioName = shioOrder[shioIndex];
    
    // Cari data shio dari tabel
    const shioData = tableShio.find(s => s.name === shioName);
    
    // Cari gambar shio berdasarkan nama file
    const shioImageData = dataShio.find(s => s.name === shioName);
    
    return {
        name: shioName,
        numbers: shioData ? shioData.numbers : [],
        imageFile: shioImageData ? shioImageData.file : ''
    };
}

// ===== FUNGSI MENDAPATKAN ANGKA SHIO ACAK DARI TABEL =====
function getRandomShioNumber(shioNumbers) {
    if (!shioNumbers || shioNumbers.length === 0) return '--';
    const randomIndex = Math.floor(Math.random() * shioNumbers.length);
    const number = shioNumbers[randomIndex];
    return String(number).padStart(2, '0');
}

// ===== FUNGSI GENERATE ANGKA =====
function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateBBFS() {
    let digits = [];
    for (let i = 0; i < 7; i++) {
        digits.push(generateRandomNumber(0, 9));
    }
    return digits.join(' ');
}

function generateColokBebas() {
    const num1 = generateRandomNumber(0, 9);
    const num2 = generateRandomNumber(0, 9);
    return `${num1} / ${num2}`;
}

function generateAngkaMain() {
    let digits = [];
    for (let i = 0; i < 5; i++) {
        digits.push(generateRandomNumber(0, 9));
    }
    return digits.join(' ');
}

function generateAngka4D() {
    const numbers = [];
    for (let i = 0; i < 4; i++) {
        let num = String(generateRandomNumber(0, 9999)).padStart(4, '0');
        numbers.push(num);
    }
    return numbers;
}

function getRandomSyair() {
    const index = generateRandomNumber(0, daftarSyair.length - 1);
    return daftarSyair[index];
}

// ===== FUNGSI UTAMA GENERATE =====
function generateAll() {
    // 1. Tanggal
    const today = new Date();
    const year = today.getFullYear();
    dateDisplay.textContent = getTodayDate();
    
    // 2. SHIO berdasarkan tahun
    const shio = getShioByYear(year);
    shioName.textContent = shio.name;
    
    // Ambil angka shio acak dari tabel
    const shioNumberValue = getRandomShioNumber(shio.numbers);
    shioNumber.textContent = `Angka ${shioNumberValue}`;
    
    // Tampilkan gambar shio (langsung dari file lokal)
    if (shio.imageFile) {
        // Path langsung ke file gambar di folder yang sama dengan index.html
        const imagePath = shio.imageFile;
        
        const img = new Image();
        img.onload = function() {
            shioImage.src = imagePath;
        };
        img.onerror = function() {
            // Fallback jika gambar tidak ditemukan
            console.warn(`Gambar ${imagePath} tidak ditemukan, menggunakan placeholder`);
            shioImage.src = `https://ui-avatars.com/api/?name=${shio.name}&background=ffd700&color=1a1a2e&size=80`;
        };
        img.src = imagePath;
    } else {
        // Fallback jika tidak ada data gambar
        shioImage.src = `https://ui-avatars.com/api/?name=${shio.name}&background=ffd700&color=1a1a2e&size=80`;
    }
    
    // 3. BBFS (7 digit acak)
    bbfsDisplay.textContent = generateBBFS();
    
    // 4. COLOK BEBAS
    colokDisplay.textContent = generateColokBebas();
    
    // 5. ANGKA MAIN (5 digit acak)
    mainDisplay.textContent = generateAngkaMain();
    
    // 6. ANGKA 4D (4 angka 4 digit)
    const angka4d = generateAngka4D();
    const spans = angka4dDisplay.querySelectorAll('span');
    spans.forEach((span, index) => {
        span.textContent = angka4d[index] || '----';
    });
    
    // 7. SYAIR (acak)
    const syair = getRandomSyair();
    syairContent.innerHTML = syair.split('\n').map(line => 
        `<p>${line}</p>`
    ).join('');
}

// ===== FUNGSI DOWNLOAD =====
function downloadImage() {
    const card = document.querySelector('.card');
    
    downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
    downloadBtn.disabled = true;
    
    html2canvas(card, {
        scale: 2,
        backgroundColor: null,
        allowTaint: true,
        useCORS: true,
        logging: false,
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `shio-${new Date().toISOString().split('T')[0]}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
        
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Gambar';
        downloadBtn.disabled = false;
    }).catch(error => {
        console.error('Error downloading:', error);
        alert('Gagal mendownload gambar. Silakan coba lagi.');
        downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download Gambar';
        downloadBtn.disabled = false;
    });
}

// ===== EVENT LISTENER =====
generateBtn.addEventListener('click', generateAll);
downloadBtn.addEventListener('click', downloadImage);

// ===== GENERATE OTOMATIS SAAT LOAD =====
document.addEventListener('DOMContentLoaded', generateAll);