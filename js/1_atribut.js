const { createApp, ref, computed, onMounted } = Vue;
createApp({
    setup() {
        const playerName = ref('');
        const selectedChar = ref('');
        const clickedAttributes = ref({ topi: false, celemek: false });
        const popup = ref({ show: false, text: '' });
        const playPop = () => { let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{}); };

        const attributeData = {
            topi: "Rambut yang jatuh bisa merusak kebersihan makanan. Topi koki menjaga masakan kita tetap higienis!",
            celemek: "Celemek melindungi koki dari noda, memastikan standar sanitasi tertinggi sebagai bentuk tanggung jawab kita."
        };

        const characterImage = computed(() => selectedChar.value === 'cowo' ? 'assets/koki_cowo-removebg-preview-removebg-preview.png' : 'assets/koki_cewek-removebg-preview-removebg-preview.png');
        const allAttributesClicked = computed(() => clickedAttributes.value.topi && clickedAttributes.value.celemek);

        onMounted(() => {
            const saved = localStorage.getItem('koki_cilik_progress');
            if (saved) {
                const data = JSON.parse(saved);
                playerName.value = data.name;
                selectedChar.value = data.character;
            } else window.location.href = 'index.html';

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

        const showPopup = (type) => { playPop(); popup.value.text = attributeData[type]; popup.value.show = true; clickedAttributes.value[type] = true; };
        
        const goBack = () => {
            let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = 'index.html'; }, 300);
        };

        const goToNext = () => {
            // Berubah menjadi pop.mp3
            let audio = new Audio('assets/pop.mp3'); audio.play().catch(()=>{});
            setTimeout(() => { window.location.href = '1b_pasar.html'; }, 300);
        };
        
        return { playerName, selectedChar, characterImage, clickedAttributes, popup, allAttributesClicked, showPopup, goBack, goToNext };
    }
}).mount('#app');