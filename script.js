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

// 4. Data Proyek Dinamis (Array of Objects)
const dataProyek = [
    {
        nama: 'Website Portofolio',
        deskripsi: 'Membuat website portofolio pribadi responsif menggunakan HTML5, CSS3, dan JavaScript.',
        tahun: '2026'
    },
    {
        nama: 'Aplikasi Catatan',
        deskripsi: 'Mengembangkan aplikasi catatan sederhana berbasis web menggunakan JavaScript.',
        tahun: '2026'
    },
    {
        nama: 'Sistem Simulasi Dasar',
        deskripsi: 'Proyek latihan algoritma dan struktur data menggunakan Python.',
        tahun: '2026'
    },
    {
        nama: 'Sistem Absensi Guru & Siswa',
        deskripsi: 'Pengembangan aplikasi absensi berbasis web untuk sekolah menggunakan PHP dan MySQL',
        tahun: '2026'
    },
    {
        nama: 'Sistem Penggajian Karyawan',
        deskripsi: 'Pengembangan aplikasi penggajian berbasis web untuk perusahaan menggunakan Laravel',
        tahun: '2025'
    }
];

const tabelProyekBody = document.getElementById('daftar-proyek-body');

// Render setiap objek proyek menjadi baris <tr> di dalam tabel
dataProyek.forEach(function(proyek) {
    const baris = document.createElement('tr');
    baris.innerHTML = `
        <td>${proyek.nama}</td>
        <td>${proyek.deskripsi}</td>
        <td>${proyek.tahun}</td>
    `;
    tabelProyekBody.appendChild(baris);
});