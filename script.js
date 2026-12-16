// 1. Tangkap elemen HTML berdasarkan atribut id
const formKontak = document.getElementById('contact-form');
const inputNama = document.getElementById('nama');
const statusPesan = document.getElementById('form-status');

// 2. Dengarkan event 'submit' saat tombol Kirim Pesan ditekan
formKontak.addEventListener('submit', function(event) {
    event.preventDefault();
    const namaPengirim = inputNama.value;

    statusPesan.textContent = `Terima kasih, ${namaPengirim}! Pesan Anda telah berhasil dicatat.`;
    statusPesan.style.fontWeight = '600';
    statusPesan.style.marginTop = '12px';

    formKontak.reset();
});

// 3. Fitur Ganti Tema + Simpan ke localStorage
const tombolTema = document.getElementById('theme-toggle');

// Cek apakah pengguna sebelumnya sudah menyimpan pilihan 'dark' di browser
if (localStorage.getItem('temaPortofolio') === 'dark') {
    document.body.classList.add('dark-mode');
    tombolTema.textContent = 'Mode Terang';
}

tombolTema.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        tombolTema.textContent = 'Mode Terang';
        localStorage.setItem('temaPortofolio', 'dark'); // Simpan pilihan gelap
    } else {
        tombolTema.textContent = 'Mode Gelap';
        localStorage.setItem('temaPortofolio', 'light'); // Simpan pilihan terang
    }
});

// 4. Mengambil & Memfilter Data Repositori dari API GitHub
const tabelProyekBody = document.getElementById('daftar-proyek-body');
const inputCariRepo = document.getElementById('cari-repo');
let semuaRepositori = []; // Wadah untuk menyimpan data asli dari API

// Fungsi khusus untuk menggambar baris tabel
function renderTabel(daftarRepo) {
    tabelProyekBody.innerHTML = '';

    if (daftarRepo.length === 0) {
        tabelProyekBody.innerHTML = '<tr><td colspan="3">Repositori tidak ditemukan.</td></tr>';
        return;
    }

    daftarRepo.forEach(function(repo) {
        const baris = document.createElement('tr');
        const deskripsi = repo.description || 'Tidak ada deskripsi.';
        const bahasa = repo.language || 'Lainnya';
        const tahunUpdate = new Date(repo.updated_at).getFullYear();

        const selNama = document.createElement('td');
        const tautan = document.createElement('a');
        tautan.href = repo.html_url;
        tautan.textContent = repo.name;
        tautan.target = '_blank';
        tautan.rel = 'noopener noreferrer';
        selNama.appendChild(tautan);

        const selDeskripsi = document.createElement('td');
        selDeskripsi.textContent = deskripsi;

        const selInfo = document.createElement('td');
        selInfo.textContent = `${bahasa} (${tahunUpdate})`;

        baris.appendChild(selNama);
        baris.appendChild(selDeskripsi);
        baris.appendChild(selInfo);
        tabelProyekBody.appendChild(baris);
    });
}

async function ambilRepositoriGitHub() {
    const url = 'https://api.github.com/users/farisilham7/repos?sort=updated';

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Gagal memuat data (Status: ${response.status})`);
        }

        semuaRepositori = await response.json();
        renderTabel(semuaRepositori);
    } catch (error) {
        tabelProyekBody.innerHTML = `<tr><td colspan="3">Terjadi kesalahan: ${error.message}</td></tr>`;
    }
}

// Dengarkan setiap ketikan pengguna di kotak pencarian
inputCariRepo.addEventListener('input', function() {
    const kataKunci = inputCariRepo.value.toLowerCase();

    const hasilFilter = semuaRepositori.filter(function(repo) {
        return repo.name.toLowerCase().includes(kataKunci);
    });

    renderTabel(hasilFilter);
});

ambilRepositoriGitHub();