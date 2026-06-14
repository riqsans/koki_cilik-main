const { createApp, ref, computed, onMounted } = Vue;
createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const showDialog = ref(false);
        const storyVideo = ref(null);
        
        const playPop = () => { let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{}); };
        
        const currentBackground = computed(() => {
            return selectedChar.value === 'cowo' 
                ? 'assets/cowo_siang_kerjakeras.jpg' 
                : 'assets/cewe_siang_kerjakeras.jpg';
        });

        const currentVideo = computed(() => {
            return selectedChar.value === 'cowo' 
                ? 'assets/konten2_cowo.mp4' 
                : 'assets/konten2_cewe.mp4';
        });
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
                parentAudio.pause();
            }
        });

        const handleVideoEnded = () => {
            showDialog.value = true;
        };

        const triggerDialog = () => { 
            playPop(); 
            showDialog.value = true; 
            if (storyVideo.value) {
                storyVideo.value.currentTime = 0;
                storyVideo.value.play().catch(()=>{});
            }
        };
        
        const goBack = () => { 
            let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = '2_jurnal_pagi.html'; }, 300); 
        };
        
        const goToNext = () => {
            let audio = new Audio('assets/pop.mp3'); 
            audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = '4_jurnal_sore.html'; }, 300);
        };
        
        return { playerName, selectedChar, characterImage, currentBackground, currentVideo, storyVideo, showDialog, triggerDialog, handleVideoEnded, goBack, goToNext };
    }
}).mount('#app');