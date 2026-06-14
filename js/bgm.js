// js/bgm.js

document.addEventListener("DOMContentLoaded", () => {
    // 1. Inisialisasi Audio BGM
    const bgm = new Audio('assets/bgm.mp3');
    bgm.loop = true;
    bgm.volume = 0.2; // Volume diatur 20% agar tidak menutupi suara sound effect (pop/success)

    // 2. Ambil riwayat detik lagu dari halaman sebelumnya
    const savedTime = sessionStorage.getItem('bgm_time');
    if (savedTime) {
        bgm.currentTime = parseFloat(savedTime);
    }

    // 3. Fungsi untuk menyalakan musik
    const startMusic = () => {
        bgm.play().then(() => {
            sessionStorage.setItem('bgm_playing', 'true');
        }).catch(err => {
            // Browser modern biasanya memblokir autoplay sampai pengguna melakukan klik
            console.log("Menunggu interaksi pengguna untuk memutar musik...");
        });
    };

    // 4. Cek apakah di halaman sebelumnya musik sedang menyala
    const isPlaying = sessionStorage.getItem('bgm_playing');
    if (isPlaying === 'true') {
        startMusic();
    }

    // 5. Tangkap klik pertama dari user untuk menyalakan musik (Syarat wajib browser)
    document.body.addEventListener('click', () => {
        if (bgm.paused) {
            startMusic();
        }
    });

    // 6. Simpan detik terakhir lagu tepat sebelum layar berpindah ke halaman lain
    window.addEventListener('beforeunload', () => {
        sessionStorage.setItem('bgm_time', bgm.currentTime);
        sessionStorage.setItem('bgm_playing', !bgm.paused);
    });
});