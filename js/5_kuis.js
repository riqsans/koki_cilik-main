const { createApp, ref, computed, onMounted } = Vue;

createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const showError = ref(false);
        const showReward = ref(false);

        // Menentukan gambar background sesuai gender (Pastikan nama filenya persis seperti di assets-mu)
        const currentBackground = computed(() => {
            return selectedChar.value === 'cowo' 
                ? 'assets/kuis_1_cowo.jpg' 
                : 'assets/kuis_1.jpg'; // Menggunakan kuis_1.jpg untuk yang cewe sesuai permintaanmu
        });

        onMounted(() => {
            const saved = localStorage.getItem('koki_cilik_progress');
            if (saved) {
                const data = JSON.parse(saved);
                playerName.value = data.name;
                selectedChar.value = data.character;
            } else {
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
                window.location.href = '4_jurnal_sore.html';
            }, 300);
        };

        const goToNextQuiz = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => {
                // Bersiap menuju file Kuis 2
                window.location.href = '6_kuis_2.html';
            }, 300);
        };

        return { playerName, currentBackground, showError, showReward, answer, goBack, goToNextQuiz };
    }
}).mount('#app');   