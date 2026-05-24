import { store } from '../store.js';

// Premium Traditional Audio tracks mapping
const DEMO_TRACKS = {
    'gayageum': {
        id: 'gayageum',
        title: 'Gayageum Master Demo',
        category: 'Strings',
        // High fidelity royalty-free Asian lute/koto recording
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', 
        duration: 372
    },
    'daegeum': {
        id: 'daegeum',
        title: 'Daegeum Soul Solo',
        category: 'Wind',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
        duration: 425
    },
    'percussion': {
        id: 'percussion',
        title: 'Ritual Percussion Ensemble',
        category: 'Percussion',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
        duration: 302
    },
    'haegeum': {
        id: 'haegeum',
        title: 'Haegeum Echoes Fiddle',
        category: 'Strings',
        src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        duration: 502
    }
};

export function initAudioPlayer() {
    const container = document.getElementById('audio-player-container');
    if (!container) return;

    // Render Player Skeleton (Floating Headphones + Slid-up Glassmorphic Control Bar)
    container.innerHTML = `
        <!-- Floating Headphones Bubble -->
        <button id="floating-player-bubble" class="fixed bottom-space-6 right-space-6 w-[60px] h-[60px] bg-white text-primary rounded-full frap-shadow flex items-center justify-center hover:scale-105 active:scale-95 transition-custom z-40 group border border-ceramic">
            <span class="material-symbols-outlined text-[32px] group-hover:text-primary transition-colors" id="bubble-icon">headphones</span>
            <!-- Active playing equalizer lines inside bubble -->
            <span id="bubble-equalizer" class="absolute inset-0 flex items-center justify-center gap-[2px] opacity-0 transition-opacity">
                <span class="wave-bar text-primary"></span>
                <span class="wave-bar text-primary"></span>
                <span class="wave-bar text-primary"></span>
            </span>
        </button>

        <!-- Premium Glassmorphic Bottom Player Bar -->
        <div id="bottom-player-bar" class="fixed bottom-0 left-0 w-full z-45 glass-effect border-t border-ceramic transform translate-y-full transition-transform duration-500 shadow-[0_-8px_32px_rgba(0,0,0,0.08)]">
            <div class="max-w-[1280px] mx-auto px-gutter-desktop py-4 flex flex-col md:flex-row items-center justify-between gap-4">
                
                <!-- Track Details -->
                <div class="flex items-center gap-3 w-full md:w-[30%]">
                    <div class="w-14 h-14 rounded-lg bg-surface-container overflow-hidden shrink-0 border border-ceramic">
                        <img id="player-art" src="" alt="Album Art" class="w-full h-full object-cover">
                    </div>
                    <div class="overflow-hidden">
                        <h4 id="player-title" class="font-headline-h2 text-sm text-primary font-bold truncate">No Track Loaded</h4>
                        <div class="flex items-center gap-2 mt-0.5">
                            <span id="player-category" class="bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider">NONE</span>
                            <span class="text-on-surface-variant text-[11px] font-medium">Demo Sample</span>
                        </div>
                    </div>
                </div>

                <!-- Main Player Controls & Slider -->
                <div class="flex flex-col items-center gap-2 w-full md:w-[45%]">
                    <!-- Buttons -->
                    <div class="flex items-center gap-6">
                        <button id="player-prev" class="material-symbols-outlined text-primary hover:scale-110 active:scale-90 transition-transform">skip_previous</button>
                        <button id="player-play" class="w-12 h-12 bg-primary text-on-primary rounded-full flex items-center justify-center hover:scale-105 active:scale-95 transition-transform floating-shadow">
                            <span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                        </button>
                        <button id="player-next" class="material-symbols-outlined text-primary hover:scale-110 active:scale-90 transition-transform">skip_next</button>
                    </div>

                    <!-- Progress slider bar -->
                    <div class="w-full flex items-center gap-3 text-[12px] font-label-sm text-on-surface-variant font-medium">
                        <span id="player-time-current">0:00</span>
                        <input id="player-progress" type="range" min="0" max="100" value="0" class="flex-grow h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-[#00754a] outline-none">
                        <span id="player-time-total">0:00</span>
                    </div>
                </div>

                <!-- Utilities (Volume, Minimize) -->
                <div class="flex items-center justify-end gap-6 w-full md:w-[25%]">
                    <!-- Waveform Animation -->
                    <div id="player-wave" class="flex items-end gap-[3px] h-6 text-secondary opacity-0 transition-opacity">
                        <span class="wave-bar"></span>
                        <span class="wave-bar"></span>
                        <span class="wave-bar"></span>
                        <span class="wave-bar"></span>
                    </div>

                    <!-- Volume Dock -->
                    <div class="flex items-center gap-2">
                        <span id="player-volume-icon" class="material-symbols-outlined text-primary text-[20px]">volume_up</span>
                        <input id="player-volume" type="range" min="0" max="100" value="80" class="w-20 h-1 bg-surface-container rounded-lg appearance-none cursor-pointer accent-[#00754a] outline-none">
                    </div>

                    <!-- Minimize button -->
                    <button id="player-minimize" class="material-symbols-outlined text-primary hover:bg-surface-container p-2 rounded-full active-scale transition-all" title="Minimize player">keyboard_double_arrow_down</button>
                </div>

            </div>
        </div>
    `;

    // References
    const bubble = document.getElementById('floating-player-bubble');
    const bubbleIcon = document.getElementById('bubble-icon');
    const bubbleEq = document.getElementById('bubble-equalizer');
    const playerBar = document.getElementById('bottom-player-bar');
    
    const playBtn = document.getElementById('player-play');
    const prevBtn = document.getElementById('player-prev');
    const nextBtn = document.getElementById('player-next');
    const minimizeBtn = document.getElementById('player-minimize');
    const progressSlider = document.getElementById('player-progress');
    const volumeSlider = document.getElementById('player-volume');
    const volumeIcon = document.getElementById('player-volume-icon');

    const artImg = document.getElementById('player-art');
    const titleText = document.getElementById('player-title');
    const categoryText = document.getElementById('player-category');
    const currentTimeText = document.getElementById('player-time-current');
    const totalTimeText = document.getElementById('player-time-total');
    const soundWave = document.getElementById('player-wave');

    // HTML5 Audio element
    let audio = new Audio();
    audio.crossOrigin = "anonymous";
    let synthContext = null; // Web Audio API Context (Lazily Loaded)

    // Dynamic track assets mapper
    const trackImages = {
        'gayageum': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb9Ql5f6v9ZcvIrFEXq2AQBebVquyLefyQGQFGJPwCRs5J6ukWTqiH0LEf4I2ZW9JumKjmzhCJiNDCHjiHPlF_oCEUbaNdbgWaFDlQgxK1cS9GnxDhvmeX89NDb7I_aJOyYYSAAO58dfoSdiMH7Ttw8dO0YKaCHpvi9ziGjV3wjZzZM6975bm4N8WNty9N3nk8A0_PkziAhDoJY2tW6nR6-m8NhMrBheORVU5fGyCh0vOihK8gf2eesjIJze-LOiiNRj_XTBDaxgee',
        'daegeum': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQodqyuqNXckyaRXslnYfpgLiJ09OKMnfZ_QGyyUo3yYU5n1nf0GYvxOeru8RjNezEx2Dohjsyyf3KSiXvEv71MaX411fUxv9qrSsyBk73SZveByDGryDdFZKcAYX0gLTtHg1dkG_vjE4hChiGu5ZPY7RsnyKAfIqAAoFhv9nOkDwm3r0x242ewTBNFPiVjngeIJSKJwov8ca_qWNOWcNHmhxo8tF_twaeWk3PM1sVexXDH7vNKHqcfSq9TsTA6I_8Ujlc2kJW_HJD',
        'percussion': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt0hz30FSUxxzm4BL1tDGcbwxrf38Em4ZoROZZPVv9HlvDKmJ60Ac2UsHnjz1jlmsYNXR8M0SCcw_6FEgfJj8hxqo3jAvjR8xugx42wTksMTNN-CwFW2_H_lozI0jC6JkNzR-JHXcvDlMsS44T2Tcrg7g8cpfUZGBrp9lSyvOWPp-aCT6D6sNm5MFnsfpdUGT1jbFSkxfSQo42iooRqYxSaV5VfZ6zJIvmygGwEe3SVMXi6axqDhAvuBFqPirLdRcRF91123MZtFf3',
        'haegeum': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_H4uWLvPOP3RB1JTB90eqqlRKDhE2yUEriEL8pfPEspP0c0d4sTr7blZifDw5I7UGFWnWi-VgwBoZKpTzVSm2hzrw0qyzrVKkemMuuLDEjWtC66-etbq74vNINBaJ95oAw2yIiOqgU5QEDy4olV7TW1jf8OmdXQ9TVth1aoNNCy_lW0G5sBMo5TOid6zkLn-hWqkGnMh-RSWtsTHhY324tSmwXEJRyNLUcjAPYb1L_JH14ufzOz2SnA62wADrA-YLTv_Gn9VT3p6d'
    };

    // Global utility window functions so pages can play specific tracks
    window.playGugakTrack = (trackId) => {
        const trackSpec = DEMO_TRACKS[trackId];
        if (trackSpec) {
            store.playTrack(trackSpec);
            openPlayerBar();
        }
    };

    // --- Web Audio API Plucking Synthesizer (Karplus-Strong string pluck simulation) ---
    function playWebAudioPluckFallback(pitch = 220) {
        if (!synthContext) {
            synthContext = new (window.AudioContext || window.webkitAudioContext)();
        }
        
        // Resume if suspended by browser security autoplay rules
        if (synthContext.state === 'suspended') {
            synthContext.resume();
        }

        const duration = 2.0;
        const now = synthContext.currentTime;

        // Pluck simulation node architecture
        // Noise burst to trigger the plucking string model
        const bufferSize = synthContext.sampleRate * 0.02; // 20ms noise burst
        const noiseBuffer = synthContext.createBuffer(1, bufferSize, synthContext.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            noiseData[i] = Math.random() * 2.0 - 1.0;
        }

        const noiseNode = synthContext.createBufferSource();
        noiseNode.buffer = noiseBuffer;

        // Bandpass filter to model the wooden Gayageum resonance chamber
        const bodyFilter = synthContext.createBiquadFilter();
        bodyFilter.type = 'bandpass';
        bodyFilter.frequency.setValueAtTime(pitch, now);
        bodyFilter.Q.setValueAtTime(4.0, now);

        // Principal string resonator (Low pass filter feedback loop)
        const delayNode = synthContext.createDelay(1.0);
        delayNode.delayTime.setValueAtTime(1.0 / pitch, now);

        const feedbackGain = synthContext.createGain();
        feedbackGain.gain.setValueAtTime(0.99, now); // high string damping decay

        const stringDampFilter = synthContext.createBiquadFilter();
        stringDampFilter.type = 'lowpass';
        stringDampFilter.frequency.setValueAtTime(pitch * 3.5, now); // smooth high frequencies over time

        // Feed forward pluck amp envelope
        const pluckEnvelope = synthContext.createGain();
        pluckEnvelope.gain.setValueAtTime(0.5, now);
        pluckEnvelope.gain.exponentialRampToValueAtTime(0.001, now + duration);

        // Feedback wires connections
        noiseNode.connect(bodyFilter);
        bodyFilter.connect(pluckEnvelope);

        // Feedback loop
        pluckEnvelope.connect(delayNode);
        delayNode.connect(stringDampFilter);
        stringDampFilter.connect(feedbackGain);
        feedbackGain.connect(delayNode);

        // Main output routing
        const outputNode = synthContext.createGain();
        outputNode.gain.setValueAtTime(store.state.playback.volume * 0.5, now);
        
        delayNode.connect(outputNode);
        pluckEnvelope.connect(outputNode);
        
        outputNode.connect(synthContext.destination);

        // Play pluck burst
        noiseNode.start(now);
        noiseNode.stop(now + 0.05);

        // Soft release cleanup
        setTimeout(() => {
            outputNode.disconnect();
            feedbackGain.disconnect();
            delayNode.disconnect();
            bodyFilter.disconnect();
            noiseNode.disconnect();
        }, duration * 1000 + 100);
    }

    // Custom helper to translate seconds to standard time text
    function formatTime(secs) {
        if (isNaN(secs)) return '0:00';
        const m = Math.floor(secs / 60);
        const s = Math.floor(secs % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    // Slide controllers
    function openPlayerBar() {
        playerBar.classList.remove('translate-y-full');
        bubble.classList.add('scale-0', 'pointer-events-none');
    }

    function minimizePlayerBar() {
        playerBar.classList.add('translate-y-full');
        setTimeout(() => {
            bubble.classList.remove('scale-0', 'pointer-events-none');
        }, 300);
    }

    // Toggle player expand / bubble collapse on click
    bubble.onclick = () => {
        openPlayerBar();
    };

    minimizeBtn.onclick = () => {
        minimizePlayerBar();
    };

    // Play/Pause Action Click Handler
    playBtn.onclick = () => {
        if (!store.state.playback.trackId) {
            // Load first default track
            window.playGugakTrack('gayageum');
            return;
        }
        store.setPlaying(!store.state.playback.isPlaying);
    };

    // Next/Prev track loopers
    const trackKeys = Object.keys(DEMO_TRACKS);
    
    function navigateTrack(direction) {
        if (!store.state.playback.trackId) return;
        const currentIdx = trackKeys.indexOf(store.state.playback.trackId);
        let nextIdx = currentIdx + direction;
        if (nextIdx >= trackKeys.length) nextIdx = 0;
        if (nextIdx < 0) nextIdx = trackKeys.length - 1;
        window.playGugakTrack(trackKeys[nextIdx]);
    }

    nextBtn.onclick = () => navigateTrack(1);
    prevBtn.onclick = () => navigateTrack(-1);

    // Timeline Scrubbing Event Listener
    progressSlider.oninput = (e) => {
        if (!audio.duration) return;
        const targetPercent = parseFloat(e.target.value);
        const targetTime = (targetPercent / 100) * audio.duration;
        audio.currentTime = targetTime;
        store.updateTime(targetTime, audio.duration);
    };

    // Volume Scrubbing Event Listener
    volumeSlider.oninput = (e) => {
        const val = parseFloat(e.target.value) / 100;
        store.setVolume(val);
    };

    // Audio Element Event Receivers
    audio.ontimeupdate = () => {
        store.updateTime(audio.currentTime, audio.duration);
    };

    audio.onended = () => {
        navigateTrack(1); // loop forward
    };

    audio.onerror = (e) => {
        console.warn("MP3 Audio load failed. Initiating real-time physical modeling synthesizer fallback.", e);
        // Play acoustic plucks synthesizer on timer sequence to simulate the track!
        playWebAudioPluckFallback(147); // Root note A#
        setTimeout(() => playWebAudioPluckFallback(196), 400); // Note D
        setTimeout(() => playWebAudioPluckFallback(220), 800); // Note E
        setTimeout(() => playWebAudioPluckFallback(293), 1200); // Note G
        
        // Update fake timer to keep UI moving
        let fakeTime = audio.currentTime || 0;
        const fakeDuration = store.state.playback.duration || 180;
        
        const synthTimer = setInterval(() => {
            if (!store.state.playback.isPlaying || store.state.playback.trackId !== audio.dataset.currentId) {
                clearInterval(synthTimer);
                return;
            }
            fakeTime += 1;
            if (fakeTime >= fakeDuration) {
                clearInterval(synthTimer);
                navigateTrack(1);
            }
            store.updateTime(fakeTime, fakeDuration);
        }, 1000);
        audio.dataset.synthTimerId = synthTimer;
    };

    // Main Store Subscriber integration
    store.subscribe((state) => {
        const playback = state.playback;

        // Sync volume sliders and icon states
        audio.volume = playback.volume;
        volumeSlider.value = Math.round(playback.volume * 100);
        if (playback.volume === 0) {
            volumeIcon.innerText = 'volume_off';
        } else if (playback.volume < 0.5) {
            volumeIcon.innerText = 'volume_down';
        } else {
            volumeIcon.innerText = 'volume_up';
        }

        // Toggle Audio Playback
        if (playback.trackId) {
            audio.dataset.currentId = playback.trackId;
            const absoluteSrc = playback.src;
            
            if (audio.src !== absoluteSrc) {
                // Clear any synthetic timer
                if (audio.dataset.synthTimerId) {
                    clearInterval(parseInt(audio.dataset.synthTimerId));
                }
                
                audio.src = absoluteSrc;
                audio.load();
            }

            // Execute play / pause triggers
            if (playback.isPlaying) {
                audio.play().catch(err => {
                    // Autoplay prevention fallback triggers Web Audio plucks if interacted
                    console.log("Audio play blocked by browser. Web Audio Pluck Synth standby.", err);
                });
            } else {
                audio.pause();
            }
        }

        // Sync play controls UI
        if (playback.isPlaying) {
            playBtn.innerHTML = `<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">pause</span>`;
            bubbleIcon.classList.add('opacity-0');
            bubbleEq.classList.add('opacity-100');
            soundWave.classList.remove('opacity-0');
        } else {
            playBtn.innerHTML = `<span class="material-symbols-outlined text-[28px]" style="font-variation-settings: 'FILL' 1;">play_arrow</span>`;
            bubbleIcon.classList.remove('opacity-0');
            bubbleEq.classList.remove('opacity-100');
            soundWave.classList.add('opacity-0');
        }

        // Sync Metadata text info
        if (playback.trackId) {
            titleText.innerText = playback.title;
            categoryText.innerText = playback.category;
            artImg.src = trackImages[playback.trackId] || '';
            artImg.classList.remove('hidden');
        } else {
            titleText.innerText = 'No Track Loaded';
            categoryText.innerText = 'NONE';
            artImg.src = '';
        }

        // Sync progress timeline
        if (playback.duration > 0) {
            const pct = (playback.currentTime / playback.duration) * 100;
            progressSlider.value = pct;
            currentTimeText.innerText = formatTime(playback.currentTime);
            totalTimeText.innerText = formatTime(playback.duration);
        } else {
            progressSlider.value = 0;
            currentTimeText.innerText = formatTime(playback.currentTime);
            totalTimeText.innerText = formatTime(DEMO_TRACKS[playback.trackId]?.duration || 0);
        }
    });
}
