const { createApp, ref, onMounted } = Vue;

createApp({
    setup() {
        const playerName = ref('');
        const showError = ref(false);
        const showReward = ref(false);

        onMounted(() => {
            const saved = localStorage.getItem('koki_cilik_progress');
            if (saved) {
                const data = JSON.parse(saved);
                playerName.value = data.name;
            } else {
                // Keamanan: Jika tidak ada data, paksa kembali ke awal
                window.location.href = 'index.html';
            }

            const parentAudio = window.parent && window.parent.document.getElementById('bgm');
            if (parentAudio) {
                parentAudio.pause();
            }
        });

        const answer = (isCorrect) => {
            if (isCorrect) {
                let audioSuccess = new Audio('assets/success.mp3'); 
                audioSuccess.play().catch(()=>{});
                
                // Efek suara bintang yang diputar saat animasi reward muncul
                setTimeout(() => {
                    let audioStar = new Audio('assets/star.mp3'); 
                    audioStar.play().catch(()=>{});
                }, 500); 
                
                showReward.value = true;
            } else {
                let audioWrong = new Audio('assets/salah.mp3'); 
                audioWrong.play().catch(()=>{});
                showError.value = true;
            }
        };

        const goBack = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => {
                window.location.href = '6_kuis_2.html';
            }, 300);
        };

        const resetGame = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => {
                // Menghapus data progres dan mereset game ke halaman awal
                localStorage.removeItem('koki_cilik_progress');
                window.location.href = 'index.html';
            }, 300);
        };

        return { playerName, showError, showReward, answer, goBack, resetGame };
    }
}).mount('#app');