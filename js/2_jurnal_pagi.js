const { createApp, ref, computed, onMounted } = Vue;
createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const showDialog = ref(false);
        const storyVideo = ref(null);

        const playPop = () => { let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{}); };
        const currentBackground = computed(() => selectedChar.value === 'cowo' ? 'assets/koki_cowo_teliti_pasar.jpg' : 'assets/koki_cewe_teliti_pasar.jpg');
        const currentVideo = computed(() => selectedChar.value === 'cowo' ? 'assets/konten1_cowo.mp4' : 'assets/konten1_cewe.mp4');
        const characterImage = computed(() => selectedChar.value === 'cowo' ? 'assets/koki_cowo-removebg-preview-removebg-preview.png' : 'assets/koki_cewek-removebg-preview-removebg-preview.png');
        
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
                if (!parentAudio.src.includes('assets/backsound_pagi.mp3')) {
                    parentAudio.src = 'assets/backsound_pagi.mp3';
                    parentAudio.load();
                }
                // Hentikan BGM sementara agar suara koki bercerita terdengar jelas
                parentAudio.pause();
            }
        });

        const handleVideoEnded = () => {
            showDialog.value = true;
            // Putar kembali ambient sound pagi setelah koki selesai bercerita
            const parentAudio = window.parent && window.parent.document.getElementById('bgm');
            if (parentAudio) {
                parentAudio.volume = 0.2;
                parentAudio.play().catch(()=>{});
            }
        };

        const triggerDialog = () => { 
            playPop(); 
            showDialog.value = true; 
            
            // Hentikan BGM sementara ketika video diputar ulang
            const parentAudio = window.parent && window.parent.document.getElementById('bgm');
            if (parentAudio) {
                parentAudio.pause();
            }

            if (storyVideo.value) {
                storyVideo.value.currentTime = 0;
                storyVideo.value.play().catch(()=>{});
            }
        };

        const goBack = () => { 
            let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = '1b_pasar.html'; }, 300); 
        };
        
        const goToNext = () => {
            let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = '3_jurnal_siang.html'; }, 300);
        };
        
        return { playerName, selectedChar, characterImage, currentBackground, currentVideo, storyVideo, showDialog, triggerDialog, handleVideoEnded, goBack, goToNext };
    }
}).mount('#app');