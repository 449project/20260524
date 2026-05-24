import { store } from '../store.js';

export function render() {
    return `
    <div class="page-fade-in pt-[80px]">
        <!-- Product Header Section -->
        <section class="header-gradient text-white">
            <div class="max-w-[1280px] mx-auto px-gutter-desktop pt-space-9 pb-12">
                <!-- Breadcrumbs -->
                <nav class="flex items-center gap-2 mb-space-4 opacity-80 font-label-sm text-label-sm">
                    <a class="hover:underline" href="#/catalog">Libraries</a>
                    <span class="material-symbols-outlined text-[14px]">chevron_right</span>
                    <a class="hover:underline" href="#/catalog">String Instruments</a>
                    <span class="material-symbols-outlined text-[14px]">chevron_right</span>
                    <span class="font-bold">Gayageum Master</span>
                </nav>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-space-9 items-end">
                    <div>
                        <h1 class="font-headline-h1 text-[40px] md:text-[56px] font-bold leading-none mb-2 font-display-lg">Gayageum Master</h1>
                        <p class="text-body-lg font-body-lg opacity-90 max-w-xl">
                            A meticulously sampled 12-string zither, capturing the resonant soul of Korean traditional music through artisan-grade recording.
                        </p>
                    </div>
                    <div class="flex flex-col md:items-end gap-space-4">
                        <div class="flex items-center gap-4">
                            <span class="text-display-lg font-display-lg text-[36px] md:text-[50px]">$199.00</span>
                        </div>
                        <button id="btn-add-detail-gayageum" class="w-full md:w-[240px] h-[50px] bg-primary-fixed text-on-primary-fixed rounded-full font-bold text-lg hover:bg-white hover:text-primary transition-all active:scale-95 flex items-center justify-center gap-2 shadow-lg">
                            Add to Order
                        </button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Reward & Specs Band -->
        <section class="bg-surface-container-low border-b border-ceramic">
            <div class="max-w-[1280px] mx-auto px-gutter-desktop py-space-4 flex flex-wrap items-center justify-between gap-space-4">
                <div class="flex items-center gap-space-4">
                    <div class="border-[1.5px] border-gold-ceremony rounded-full px-4 py-1.5 flex items-center gap-2 bg-white/50">
                        <span class="material-symbols-outlined text-gold-ceremony" style="font-variation-settings: 'FILL' 1;">star</span>
                        <span class="font-label-md text-label-md text-gold-ceremony font-bold">150 Premium Stars</span>
                    </div>
                    <div class="h-6 w-[1px] bg-outline-variant hidden sm:block"></div>
                    <div class="flex items-center gap-6 text-on-surface-variant font-label-md text-label-md">
                        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[18px]">folder_zip</span> 8.4 GB</span>
                        <span class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[18px]">audio_file</span> Kontakt 6+</span>
                    </div>
                </div>
                <div class="flex items-center gap-4">
                    <button id="btn-detail-listen" class="text-primary font-bold hover:underline font-label-md text-label-md flex items-center gap-1">
                        <span class="material-symbols-outlined text-[20px]">play_circle</span>
                        Listen to Demos
                    </button>
                </div>
            </div>
        </section>

        <!-- Product Main Details -->
        <section class="max-w-[1280px] mx-auto px-gutter-desktop py-space-9">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-12">
                <!-- Left Column: Image & Details -->
                <div class="lg:col-span-7 space-y-space-9">
                    <div class="rounded-xl overflow-hidden bg-white shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
                        <img alt="Gayageum Instrument" class="w-full h-[500px] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5JNfHsnKKA1ufzIXG7bQpiLLeyjDpxsuhrIuypTB8lzpKLU7wOzCw4soJyyW8zI7mvFuyws7Mj5TxgEMlJw_PV32zvXp70BB6sannvL-_abwzXvWoyLq5Jg79UBghLVnekChjZUHRhhMa7i7MPCGYqWVdc4IaGgZQoNynjK-tFV1JxkpnHi_MAsl7nuY664UqfrDxYiIHqE7CeD1DSlhbkM_iG1oQ-sI0IcqPRqpyqV8EFDhiQ8z64oKQEAg35Z9uoxOsUYZ2t3e4">
                    </div>
                    <div>
                        <h2 class="font-headline-h2 text-headline-h2 mb-space-4 font-bold text-primary">The Artisan's Choice</h2>
                        <div class="prose prose-stone max-w-none text-on-surface-variant leading-relaxed space-y-4">
                            <p>Recorded at the historic Seoul National Gugak Center, the Gayageum Master library brings unprecedented detail to your compositions. Every string was captured with four microphone positions, preserving the delicate "Nong-hyeon" (expressive vibrato) and the percussive snap of the traditional "Da-seuraem" tuning technique.</p>
                            <p>Featuring pristine 24-bit/96kHz resolution, this library includes a custom-built scripted interface that mimics the physical behavior of the instrument, allowing for authentic pitch bends and fluid ornamentation that are virtually indistinguishable from a live performance.</p>
                        </div>
                    </div>
                </div>

                <!-- Right Column: Configurators & Stats -->
                <div class="lg:col-span-5 space-y-space-6">
                    <!-- Articulations Selector (Starbucks Option Style) -->
                    <div class="bg-white p-space-6 rounded-xl shadow-[0_1px_1px_rgba(0,0,0,0.12)] border border-ceramic">
                        <h3 class="font-label-md text-label-md mb-space-4 text-on-surface-variant uppercase tracking-wider font-bold">Select Articulation</h3>
                        <div class="grid grid-cols-4 gap-4">
                            
                            <button class="articulation-btn flex flex-col items-center gap-2 group transition-all" data-art="sustain">
                                <div class="art-ring w-16 h-16 rounded-full border-[1.5px] border-ceramic flex items-center justify-center bg-primary text-white active-ring">
                                    <span class="material-symbols-outlined text-[28px]">graphic_eq</span>
                                </div>
                                <span class="art-label text-[12px] font-bold">Sustain</span>
                            </button>

                            <button class="articulation-btn flex flex-col items-center gap-2 group transition-all" data-art="vibrato">
                                <div class="art-ring w-14 h-14 mt-1 rounded-full border-[1.5px] border-ceramic flex items-center justify-center group-hover:border-primary">
                                    <span class="material-symbols-outlined text-[24px]">vibration</span>
                                </div>
                                <span class="art-label text-[12px] font-medium text-on-surface-variant">Vibrato</span>
                            </button>

                            <button class="articulation-btn flex flex-col items-center gap-2 group transition-all" data-art="pizzicato">
                                <div class="art-ring w-12 h-12 mt-2 rounded-full border-[1.5px] border-ceramic flex items-center justify-center group-hover:border-primary">
                                    <span class="material-symbols-outlined text-[20px]">music_note</span>
                                </div>
                                <span class="art-label text-[12px] font-medium text-on-surface-variant">Pizzicato</span>
                            </button>

                            <button class="articulation-btn flex flex-col items-center gap-2 group transition-all" data-art="staccato">
                                <div class="art-ring w-10 h-10 mt-3 rounded-full border-[1.5px] border-ceramic flex items-center justify-center group-hover:border-primary">
                                    <span class="material-symbols-outlined text-[18px]">strikethrough_s</span>
                                </div>
                                <span class="art-label text-[12px] font-medium text-on-surface-variant">Staccato</span>
                            </button>

                        </div>
                    </div>

                    <!-- Interactive Options -->
                    <div class="space-y-space-4">
                        <div id="btn-reverb" class="bg-white border border-ceramic rounded-lg p-space-4 flex items-center justify-between group hover:border-primary transition-colors cursor-pointer select-none">
                            <div class="flex items-center gap-3">
                                <span class="material-symbols-outlined text-primary">surround_sound</span>
                                <span class="font-label-md text-label-md font-bold">Room Reverb</span>
                            </div>
                            <span id="reverb-value" class="text-on-surface-variant font-medium text-sm">Large Hall +</span>
                        </div>
                        <div id="btn-mic" class="bg-white border border-ceramic rounded-lg p-space-4 flex items-center justify-between group hover:border-primary transition-colors cursor-pointer select-none">
                            <div class="flex items-center gap-3">
                                <span class="material-symbols-outlined text-primary">mic_external_on</span>
                                <span class="font-label-md text-label-md font-bold">Microphone Placement</span>
                            </div>
                            <span id="mic-value" class="text-on-surface-variant font-medium text-sm">Ribbon Close +</span>
                        </div>
                    </div>

                    <!-- Technical Specifications (Nutrition Table Style) -->
                    <div class="bg-white border-[2.5px] border-black p-space-4 shadow-sm">
                        <h3 class="font-black text-2xl uppercase border-b-2 border-black pb-1">Technical Specs</h3>
                        <div class="text-sm font-bold border-b-4 border-black py-1">Serving Size: 1 Digital License</div>
                        <div class="space-y-0.5 mt-2">
                            <div class="flex justify-between border-b border-black py-1 nutrition-row">
                                <span class="font-bold">Total Samples</span>
                                <span>12,450</span>
                            </div>
                            <div class="flex justify-between border-b border-black py-1 nutrition-row">
                                <span class="font-bold">Articulations</span>
                                <span>14 Sets</span>
                            </div>
                            <div class="flex justify-between border-b border-black py-1 nutrition-row">
                                <span class="font-bold">Velocity Layers</span>
                                <span>8 Layers</span>
                            </div>
                            <div class="flex justify-between border-b border-black py-1 nutrition-row">
                                <span class="font-bold">Round Robins</span>
                                <span>Up to 6x</span>
                            </div>
                            <div class="flex justify-between border-b-4 border-black py-2">
                                <span class="font-black text-lg">System Compatibility</span>
                                <span class="font-black text-lg">99%</span>
                            </div>
                            <p class="text-[10px] mt-2 italic leading-tight text-on-surface-variant opacity-80">
                                * Percent Daily Compatibility based on a 2024 production workflow. Your production values may be higher or lower depending on your creative needs.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="w-full py-space-9 px-gutter-desktop flex flex-col items-center gap-space-6 bg-uplift text-gold-wash">
            <span class="font-display-lg text-gold-ceremony text-2xl tracking-tight">Gugak Artisanal</span>
            <div class="flex gap-space-6">
                <a class="font-label-sm text-label-sm opacity-80 hover:text-gold-ceremony transition-colors" href="#">Privacy Policy</a>
                <a class="font-label-sm text-label-sm opacity-80 hover:text-gold-ceremony transition-colors" href="#">Terms of Service</a>
                <a class="font-label-sm text-label-sm opacity-80 hover:text-gold-ceremony transition-colors" href="#">Affiliate Program</a>
                <a class="font-label-sm text-label-sm opacity-80 hover:text-gold-ceremony transition-colors" href="#">Contact Us</a>
            </div>
            <div class="font-body-md text-body-md opacity-60">© 2024 Gugak Artisanal. Crafted with heritage.</div>
        </footer>
    </div>
    `;
}

export function init() {
    // 1. Articulation Selectors toggle
    const artBtns = document.querySelectorAll('.articulation-btn');
    
    artBtns.forEach(btn => {
        btn.onclick = () => {
            // Reset all articulation buttons styles
            artBtns.forEach(b => {
                const ring = b.querySelector('.art-ring');
                const label = b.querySelector('.art-label');
                
                ring.className = "art-ring w-12 h-12 mt-2 rounded-full border-[1.5px] border-ceramic flex items-center justify-center group-hover:border-primary transition-all duration-200 text-on-surface-variant";
                label.className = "art-label text-[12px] font-medium text-on-surface-variant";
            });

            // Make the sustain size larger, others smaller in scale
            const artType = btn.dataset.art;
            const ring = btn.querySelector('.art-ring');
            const label = btn.querySelector('.art-label');

            if (artType === 'sustain') {
                ring.className = "art-ring w-16 h-16 rounded-full border-[1.5px] border-ceramic flex items-center justify-center bg-primary text-white active-ring transition-all duration-200";
            } else if (artType === 'vibrato') {
                ring.className = "art-ring w-14 h-14 mt-1 rounded-full border-[1.5px] border-ceramic flex items-center justify-center bg-primary text-white active-ring transition-all duration-200";
            } else if (artType === 'pizzicato') {
                ring.className = "art-ring w-12 h-12 mt-2 rounded-full border-[1.5px] border-ceramic flex items-center justify-center bg-primary text-white active-ring transition-all duration-200";
            } else {
                ring.className = "art-ring w-10 h-10 mt-3 rounded-full border-[1.5px] border-ceramic flex items-center justify-center bg-primary text-white active-ring transition-all duration-200";
            }

            label.className = "art-label text-[12px] font-bold text-on-surface";
            
            store.triggerToast(`Articulation switched to ${artType.toUpperCase()}`);
        };
    });

    // 2. Room Reverb Toggle
    const reverbBtn = document.getElementById('btn-reverb');
    const reverbVal = document.getElementById('reverb-value');
    const reverbs = ['Dry Studio', 'Small Hanok Room', 'Traditional Hall', 'Large Cathedral'];
    let reverbIdx = 2; // Default 'Large Hall'

    if (reverbBtn && reverbVal) {
        reverbBtn.onclick = () => {
            reverbIdx = (reverbIdx + 1) % reverbs.length;
            reverbVal.innerText = reverbs[reverbIdx] + ' +';
            store.triggerToast(`Reverb preset: ${reverbs[reverbIdx]}`);
        };
    }

    // 3. Microphone Placements Toggle
    const micBtn = document.getElementById('btn-mic');
    const micVal = document.getElementById('mic-value');
    const mics = ['Ribbon Close', 'Condenser Mid', 'Omni Room', 'Decca Tree Ambient'];
    let micIdx = 0; // Default Ribbon Close

    if (micBtn && micVal) {
        micBtn.onclick = () => {
            micIdx = (micIdx + 1) % mics.length;
            micVal.innerText = mics[micIdx] + ' +';
            store.triggerToast(`Microphone setup: ${mics[micIdx]}`);
        };
    }

    // 4. Listen to demos trigger
    const listenBtn = document.getElementById('btn-detail-listen');
    if (listenBtn) {
        listenBtn.onclick = () => {
            window.playGugakTrack('gayageum');
        };
    }

    // 5. Add to Order action
    const addToOrderBtn = document.getElementById('btn-add-detail-gayageum');
    if (addToOrderBtn) {
        addToOrderBtn.onclick = () => {
            store.addToCart({
                id: 'gayageum',
                name: 'Gayageum Master',
                price: 199,
                category: 'Strings',
                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB5JNfHsnKKA1ufzIXG7bQpiLLeyjDpxsuhrIuypTB8lzpKLU7wOzCw4soJyyW8zI7mvFuyws7Mj5TxgEMlJw_PV32zvXp70BB6sannvL-_abwzXvWoyLq5Jg79UBghLVnekChjZUHRhhMa7i7MPCGYqWVdc4IaGgZQoNynjK-tFV1JxkpnHi_MAsl7nuY664UqfrDxYiIHqE7CeD1DSlhbkM_iG1oQ-sI0IcqPRqpyqV8EFDhiQ8z64oKQEAg35Z9uoxOsUYZ2t3e4'
            });
        };
    }
}
