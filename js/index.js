const { createApp, ref, computed, onMounted } = Vue;
createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const playPop = () => { let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{}); };
        const isFormValid = computed(() => playerName.value.trim().length >= 2 && selectedChar.value !== '');

        onMounted(() => {
            const saved = localStorage.getItem('koki_cilik_progress');
            if (saved) { const data = JSON.parse(saved); playerName.value = data.name || ''; selectedChar.value = data.character || ''; }

            const parentAudio = window.parent && window.parent.document.getElementById('bgm');
            if (parentAudio) {
                if (!parentAudio.src.includes('assets/bgm.mp3')) {
                    parentAudio.src = 'assets/bgm.mp3';
                    parentAudio.load();
                    parentAudio.volume = 0.2;
                    parentAudio.play().catch(()=>{});
                } else if (parentAudio.paused) {
                    parentAudio.play().catch(()=>{});
                }
            }
        });

        const selectCharacter = (id) => { playPop(); selectedChar.value = id; };
        
        const goToNext = () => {
            if (isFormValid.value) {
                // Berubah menjadi pop.mp3
                let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
                localStorage.setItem('koki_cilik_progress', JSON.stringify({ name: playerName.value, character: selectedChar.value }));
                setTimeout(() => { window.location.href = '1_atribut.html'; }, 300);
            }
        };
        return { playerName, selectedChar, isFormValid, selectCharacter, goToNext };
    }
}).mount('#app');