const { createApp, ref, computed, onMounted } = Vue;

createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const videoFinished = ref(false);

        const characterImage = computed(() => {
            return selectedChar.value === 'cowo' 
                ? 'assets/koki_cowo-removebg-preview-removebg-preview.png' 
                : 'assets/koki_cewek-removebg-preview-removebg-preview.png';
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

            // Hentikan BGM agar suara alami video pasar pagi terdengar jelas tanpa bertabrakan
            const parentAudio = window.parent && window.parent.document.getElementById('bgm');
            if (parentAudio) {
                parentAudio.pause();
            }
        });

        const handleVideoEnded = () => {
            videoFinished.value = true;
        };

        const goBack = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => {
                window.location.href = '1_atribut.html';
            }, 300);
        };

        const goToNext = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => {
                window.location.href = '2_jurnal_pagi.html';
            }, 300);
        };

        return { playerName, selectedChar, characterImage, goBack, goToNext, videoFinished, handleVideoEnded };
    }
}).mount('#app');
