import { store } from '../store.js';

export function render() {
    return `
    <div class="page-fade-in pt-[80px]">
        <section class="py-space-9 px-gutter-desktop max-w-[1280px] mx-auto">
            <div class="mb-space-9 text-center">
                <h1 class="font-headline-h1 text-[40px] md:text-[56px] text-primary mb-space-2 font-display-lg font-bold">Artisanal Collections</h1>
                <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">Curated bundles of high-fidelity Korean instruments, crafted for modern composition. Save up to 40% on heritage sounds.</p>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-6">
                
                <!-- Wind Essence Bundle -->
                <div class="bg-white rounded-xl card-shadow overflow-hidden flex flex-col group border border-ceramic duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-64 bg-surface-container relative overflow-hidden">
                        <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCdG67LS1VSGKzZokXNXWMEeW2i4Z7pdmZtj0FkL54pv8YLAK0hlwhLkyaP_8U5JAWFdj6CSQ60sZv8uKgxd36QqQmnI1r3-r7m_aqg9wcs-3RX9RNS4NVmwiioXTjSNO4dbbTcWB90mkB7ShmB9IsgnRqiWDpYuawm-DPNpO4sB3PDYNde2Mro5u5SkxIb0FxblaLq7J1Zn_CfmA5Z5mW6kiY-ehyuA58ODJUnE2itEhLhcFvHaQb7nxn8heO0kG8Hfq-DknJCaNX" alt="Wind Essence">
                        <div class="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow">
                            Save 35%
                        </div>
                    </div>
                    <div class="p-space-4 flex-grow flex flex-col justify-between">
                        <div>
                            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-1 font-bold inline-block">Collections</span>
                            <h3 class="font-headline-h2 text-headline-h2 font-bold mb-space-2 text-primary">Wind Essence</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant mb-space-4">A deep-sampled collection of Piri, Daegeum, and Sogeum. Breathe organic life into your scores.</p>
                        </div>
                        <div class="flex items-center justify-between pt-space-4 border-t border-surface-container mt-4">
                            <div class="flex flex-col">
                                <span class="text-on-surface-variant line-through font-label-sm text-label-sm">$299</span>
                                <span class="text-primary font-bold font-headline-h2 text-headline-h2">$189</span>
                            </div>
                            <button onclick="window.addBundleToCart('wind_essence', 'Wind Essence', 189, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCdG67LS1VSGKzZokXNXWMEeW2i4Z7pdmZtj0FkL54pv8YLAK0hlwhLkyaP_8U5JAWFdj6CSQ60sZv8uKgxd36QqQmnI1r3-r7m_aqg9wcs-3RX9RNS4NVmwiioXTjSNO4dbbTcWB90mkB7ShmB9IsgnRqiWDpYuawm-DPNpO4sB3PDYNde2Mro5u5SkxIb0FxblaLq7J1Zn_CfmA5Z5mW6kiY-ehyuA58ODJUnE2itEhLhcFvHaQb7nxn8heO0kG8Hfq-DknJCaNX')" class="h-[48px] px-space-4 border-2 border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-all hover:bg-primary hover:text-white font-bold">
                                Add Bundle
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Percussion Power Bundle -->
                <div class="bg-white rounded-xl card-shadow overflow-hidden flex flex-col group border border-ceramic duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-64 bg-surface-container relative overflow-hidden">
                        <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDllkwegsJQZPQtcSS1ldmdceRq_B3hpd4LBFrNZLYCW2QGV3fAC6JKZYfvZTksOIZKSPyBy8niqzNAfL2l--ebQDsBg2dNr1XvlcniMnowaxHAOtSP8zhsJkBQgsji0Jh5k7l1bKH0k4MSMRBw913ottK6dG0ELa2fUEypuOQgqAfi43FEi7PUmMNQio4oOz_tROaEsn9MNNsMfe5PFsQnOQ0Vyfi08hBxY3BzrnwGgJTJNucC-3k-mSNAD1ZzNQ5-BBcd2HWBk7D" alt="Percussion Power">
                        <div class="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow">
                            Save 40%
                        </div>
                    </div>
                    <div class="p-space-4 flex-grow flex flex-col justify-between">
                        <div>
                            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-1 font-bold inline-block">Collections</span>
                            <h3 class="font-headline-h2 text-headline-h2 font-bold mb-space-2 text-primary">Percussion Power</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant mb-space-4">From thunderous Buk to delicate Kkwaenggwari. The complete rhythmic pulse of the peninsula.</p>
                        </div>
                        <div class="flex items-center justify-between pt-space-4 border-t border-surface-container mt-4">
                            <div class="flex flex-col">
                                <span class="text-on-surface-variant line-through font-label-sm text-label-sm">$199</span>
                                <span class="text-primary font-bold font-headline-h2 text-headline-h2">$119</span>
                            </div>
                            <button onclick="window.addBundleToCart('percussion_power', 'Percussion Power', 119, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDDllkwegsJQZPQtcSS1ldmdceRq_B3hpd4LBFrNZLYCW2QGV3fAC6JKZYfvZTksOIZKSPyBy8niqzNAfL2l--ebQDsBg2dNr1XvlcniMnowaxHAOtSP8zhsJkBQgsji0Jh5k7l1bKH0k4MSMRBw913ottK6dG0ELa2fUEypuOQgqAfi43FEi7PUmMNQio4oOz_tROaEsn9MNNsMfe5PFsQnOQ0Vyfi08hBxY3BzrnwGgJTJNucC-3k-mSNAD1ZzNQ5-BBcd2HWBk7D')" class="h-[48px] px-space-4 border-2 border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-all hover:bg-primary hover:text-white font-bold">
                                Add Bundle
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Silk Road Bundle -->
                <div class="bg-white rounded-xl card-shadow overflow-hidden flex flex-col group border border-ceramic duration-300 hover:-translate-y-1 hover:shadow-lg">
                    <div class="h-64 bg-surface-container relative overflow-hidden">
                        <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTGA3STtaKYpkswjE5jrREyYpjpP7cEGkQxXSHrDxk9n_efatjwuTb1fLPFZ5mLdMqeJLgrtBm2I3iskZ3bmaUUBhtq7xh3Gb6Hcf9RoP8SFZ6B-D2GRM5DiRAgVGfx--9Rju23sa4YWibOg1-aQnpatWtInSzdOGX8ZKot4dHMFis2-UfwKN5VVPb9ozi2CpEUkXx26AOGLJBhC1YXvFnSHTYVVbNn94z_HG_CESFXcsWBvsge1VhHrJ6cfoBlyNZv6poD_NJTMYt" alt="The Silk Road">
                        <div class="absolute top-4 right-4 bg-secondary text-white px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow">
                            Save 30%
                        </div>
                    </div>
                    <div class="p-space-4 flex-grow flex flex-col justify-between">
                        <div>
                            <span class="font-label-sm text-label-sm text-secondary uppercase tracking-widest mb-1 font-bold inline-block">Collections</span>
                            <h3 class="font-headline-h2 text-headline-h2 font-bold mb-space-2 text-primary">The Silk Road</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant mb-space-4">Haunting Gayageum, Haegeum, and Geomungo. Expressive silk-stringed instruments for emotional storytelling.</p>
                        </div>
                        <div class="flex items-center justify-between pt-space-4 border-t border-surface-container mt-4">
                            <div class="flex flex-col">
                                <span class="text-on-surface-variant line-through font-label-sm text-label-sm">$349</span>
                                <span class="text-primary font-bold font-headline-h2 text-headline-h2">$239</span>
                            </div>
                            <button onclick="window.addBundleToCart('silk_road', 'The Silk Road', 239, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTGA3STtaKYpkswjE5jrREyYpjpP7cEGkQxXSHrDxk9n_efatjwuTb1fLPFZ5mLdMqeJLgrtBm2I3iskZ3bmaUUBhtq7xh3Gb6Hcf9RoP8SFZ6B-D2GRM5DiRAgVGfx--9Rju23sa4YWibOg1-aQnpatWtInSzdOGX8ZKot4dHMFis2-UfwKN5VVPb9ozi2CpEUkXx26AOGLJBhC1YXvFnSHTYVVbNn94z_HG_CESFXcsWBvsge1VhHrJ6cfoBlyNZv6poD_NJTMYt')" class="h-[48px] px-space-4 border-2 border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-all hover:bg-primary hover:text-white font-bold">
                                Add Bundle
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </section>

        <!-- FAQs Accordions -->
        <section class="bg-surface-container-low py-space-9 px-gutter-desktop">
            <div class="max-w-[800px] mx-auto">
                <h2 class="font-display-lg text-display-lg text-primary text-center mb-space-6 font-bold">Why Buy Bundles?</h2>
                <div class="space-y-space-4">
                    
                    <details class="faq-accordion group bg-white rounded-lg border border-ceramic overflow-hidden">
                        <summary class="flex justify-between items-center p-space-4 cursor-pointer hover:bg-gold-wash transition-colors select-none">
                            <span class="font-label-md text-label-md text-on-surface font-bold">Curated Cohesion</span>
                            <span class="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-primary">expand_more</span>
                        </summary>
                        <div class="p-space-4 border-t border-ceramic bg-white text-on-surface-variant leading-relaxed">
                            <p class="font-body-md text-body-md">Our bundles are meticulously curated to ensure that every instrument complements the others. Whether you're scoring a historical drama or a modern ambient track, these collections provide a complete sonic palette that works together out of the box.</p>
                        </div>
                    </details>

                    <details class="faq-accordion group bg-white rounded-lg border border-ceramic overflow-hidden">
                        <summary class="flex justify-between items-center p-space-4 cursor-pointer hover:bg-gold-wash transition-colors select-none">
                            <span class="font-label-md text-label-md text-on-surface font-bold">Artisanal Value</span>
                            <span class="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-primary">expand_more</span>
                        </summary>
                        <div class="p-space-4 border-t border-ceramic bg-white text-on-surface-variant leading-relaxed">
                            <p class="font-body-md text-body-md">Buying in bundles offers significant savings over individual instrument purchases. We believe in making high-quality heritage sounds accessible to composers at every level without compromising on our rigorous sampling standards.</p>
                        </div>
                    </details>

                    <details class="faq-accordion group bg-white rounded-lg border border-ceramic overflow-hidden" open>
                        <summary class="flex justify-between items-center p-space-4 cursor-pointer hover:bg-gold-wash transition-colors select-none">
                            <span class="font-label-md text-label-md text-on-surface font-bold">Lifetime Heritage Updates</span>
                            <span class="material-symbols-outlined transition-transform duration-300 group-open:rotate-180 text-primary">expand_more</span>
                        </summary>
                        <div class="p-space-4 border-t border-ceramic bg-white text-on-surface-variant leading-relaxed">
                            <p class="font-body-md text-body-md">When you purchase a bundle, you gain lifetime access to all future updates for the instruments within that collection. As we refine our scripts and add new articulations, your library grows along with our craft.</p>
                        </div>
                    </details>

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
            <div class="text-center font-label-sm opacity-60">© 2024 Gugak Artisanal. Preserving the soul of Korean music.</div>
        </footer>
    </div>
    `;
}

export function init() {
    // Accordion exclusive selection logic
    const accordions = document.querySelectorAll('.faq-accordion');
    
    accordions.forEach((details) => {
        details.addEventListener('toggle', () => {
            if (details.open) {
                accordions.forEach((other) => {
                    if (other !== details) other.removeAttribute('open');
                });
            }
        });
    });

    // Cart actions bindings
    window.addBundleToCart = (id, name, price, image) => {
        store.addToCart({ id, name, price, category: 'Bundle Package', image });
    };
}
