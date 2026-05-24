import { store } from '../store.js';

export function render() {
    return `
    <div class="page-fade-in pt-[80px]">
        <!-- Split Hero Section (40/60) -->
        <section class="max-w-[1280px] mx-auto flex flex-col md:flex-row min-h-[600px] items-center">
            <div class="w-full md:w-[40%] px-gutter-desktop py-space-9 flex flex-col items-start gap-space-6">
                <h1 class="font-headline-h1 text-[48px] md:text-[64px] leading-[1.1] text-on-surface">Crafting Heritage in Digital Form</h1>
                <p class="font-body-lg text-body-lg text-on-surface-variant max-w-md">Experience the soulful resonance of ancient Korea through meticulously sampled, studio-grade Kontakt instruments.</p>
                <a href="#/catalog" class="h-[50px] px-space-9 bg-[#00754A] text-white rounded-full font-label-md text-label-md active-scale transition-all hover:brightness-110 flex items-center justify-center shadow-md">
                    Explore Libraries
                </a>
            </div>
            <div class="w-full md:w-[60%] h-[400px] md:h-[600px] relative overflow-hidden">
                <img alt="Gayageum Hero" class="w-full h-full object-cover" data-alt="A cinematic, high-fidelity close-up of a traditional Korean Gayageum instrument resting on a textured cream Hanji paper surface." src="https://lh3.googleusercontent.com/aida-public/AB6AXuANYforH6uUOlUarWrnZzy4Q_CKFaX31ncb8eyX70SuS6OrGWRjqGdXU9iIRvBmilUPXxu6jkvPQvXYBrsJY7AoR5Rp1W5CvOIc4T7zR3s3f5Lm1KEJzHx3VrUeIy7T20nKcLLW6eUFdXQ3yk-Ylk3bO4JbuvAE3EC_bxJbV05PBzUa14vuuHRxZm9Q64YyESGR5kr5aB9coaKpqHEvGGlo-ozbCuO7onRcNltZRxoVWbzUwo4GyjPZDuqQvVFhV1F-5gmxlhy12_2-">
            </div>
        </section>

        <!-- Feature Band: The Seoul Session -->
        <section class="w-full bg-uplift py-space-9 px-gutter-desktop text-gold-wash overflow-hidden">
            <div class="max-w-[1280px] mx-auto flex flex-col md:flex-row items-center gap-space-9">
                <div class="flex-1 space-y-space-4">
                    <span class="font-label-sm text-label-sm text-gold-ceremony uppercase tracking-widest">Featured Bundle</span>
                    <h2 class="font-headline-h1 text-headline-h1 text-[36px] md:text-[48px] text-gold-ceremony">The Seoul Session</h2>
                    <p class="font-body-md text-body-md opacity-80 max-w-xl">A complete collection of the most essential Gugak instruments, recorded in Seoul's premier acoustic chamber. Includes Gayageum, Haegeum, and Daegeum.</p>
                    <div class="flex flex-wrap gap-space-4 pt-space-2">
                        <a href="#/bundles" class="px-space-6 py-space-2 border-2 border-gold-ceremony text-gold-ceremony rounded-full font-label-md text-label-md active-scale transition-all hover:bg-gold-ceremony/10 flex items-center justify-center">View Details</a>
                        <button id="btn-add-seoul-session" class="px-space-6 py-space-2 bg-gold-ceremony text-uplift rounded-full font-label-md text-label-md active-scale transition-all hover:brightness-110 shadow-md">Add to Cart - $299</button>
                    </div>
                </div>
                <div class="w-full md:w-1/3 aspect-square bg-surface-container-lowest/10 rounded-xl overflow-hidden backdrop-blur-sm p-space-6 border border-white/5 shadow-2xl">
                    <img alt="Seoul Session Bundle" class="w-full h-full object-cover rounded-lg shadow-2xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDB73Gm5XQ20JuzEYJmJGJ9r0kOeoavA4F6k6AotkgunHBLx-w4rmHNxdjaPf8t-xhLVKXC1kjkM3jZcEgJoUiUPcuehzGXJRg6CT7tkNjtxKuj97SCFcfGFfgtZPrB7egemay0M7ZEuZgkpV3bSuaVScsWZfIQ51jlVYwrBVt-a_bNwC5AWlmc-jAHaQkjGxdf2edibiwZXj-9gTXKigrn-O2m-OVXsKa-lpcqG3AoXSxg1WmnBAIkpe7Hvgzq0lFBh8Mal0e1Xnzo">
                </div>
            </div>
        </section>

        <!-- Grid of Featured Libraries -->
        <section class="bg-ceramic py-space-9 px-gutter-desktop">
            <div class="max-w-[1280px] mx-auto">
                <div class="flex justify-between items-end mb-space-9">
                    <div>
                        <h2 class="font-headline-h1 text-headline-h1 text-on-surface">Artisanal Collections</h2>
                        <p class="font-body-md text-body-md text-on-surface-variant">Hand-crafted instruments for modern production.</p>
                    </div>
                    <a class="text-primary font-label-md text-label-md flex items-center gap-space-1 hover:underline font-bold" href="#/catalog">
                        View All Libraries <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </a>
                </div>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-space-6">
                    
                    <!-- Haegeum Card -->
                    <div class="group bg-white rounded-[12px] card-shadow overflow-hidden flex flex-col transition-transform hover:-translate-y-1 duration-300">
                        <div class="aspect-[4/3] overflow-hidden relative">
                            <img alt="Haegeum" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU6zEsYjMy9shcqwaGrKjbAjGnRmnY-e4dGlBz806X-FvpYXJQmbHmRCvyGTjswWJXMctjLVfhAq4vjiYxEal7QzBph_89U8AxVtExfwgvRgKQ6sS0uj8FOWiVUaXGezCFodkrx-iMUHLmT8RlOG0sHfd3LolzYPq-J5VkO9e8JmQ5mA2ZVEF1284_vmfUYzOg78xoUeFzR_C0tKDWXq4U1hTMenGITLn_l3TS0OOYdcdzmDLPTrLVYDP0pdgksWLQkksLfjCrI0I7">
                            <button onclick="window.playGugakTrack('haegeum')" class="absolute bottom-4 right-4 w-11 h-11 bg-white text-primary rounded-full flex items-center justify-center whisper-shadow hover:scale-110 active:scale-95 transition-custom">
                                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                            </button>
                        </div>
                        <div class="p-space-6 flex flex-col gap-space-2 flex-grow">
                            <div class="flex justify-between items-start">
                                <span class="bg-[#d4e9e2]/33 text-on-secondary-container px-space-2 py-0.5 rounded-full text-[12px] font-bold uppercase tracking-wider">Strings</span>
                                <span class="font-headline-h2 text-headline-h2 text-primary font-bold">$179</span>
                            </div>
                            <h3 class="font-headline-h2 text-headline-h2 text-on-surface">Haegeum Echoes</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Authentic two-string fiddle with advanced legato and bow-speed control.</p>
                            <div class="mt-auto pt-4 flex gap-2">
                                <a href="#/catalog" class="w-1/2 h-[40px] border border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center">Details</a>
                                <button onclick="window.addHomeItemToCart('haegeum', 'Haegeum Echoes', 179, 'Strings', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBU6zEsYjMy9shcqwaGrKjbAjGnRmnY-e4dGlBz806X-FvpYXJQmbHmRCvyGTjswWJXMctjLVfhAq4vjiYxEal7QzBph_89U8AxVtExfwgvRgKQ6sS0uj8FOWiVUaXGezCFodkrx-iMUHLmT8RlOG0sHfd3LolzYPq-J5VkO9e8JmQ5mA2ZVEF1284_vmfUYzOg78xoUeFzR_C0tKDWXq4U1hTMenGITLn_l3TS0OOYdcdzmDLPTrLVYDP0pdgksWLQkksLfjCrI0I7')" class="w-1/2 h-[40px] bg-primary text-on-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary/90 flex items-center justify-center shadow">Buy</button>
                            </div>
                        </div>
                    </div>

                    <!-- Daegeum Card -->
                    <div class="group bg-white rounded-[12px] card-shadow overflow-hidden flex flex-col transition-transform hover:-translate-y-1 duration-300">
                        <div class="aspect-[4/3] overflow-hidden relative">
                            <img alt="Daegeum" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQodqyuqNXckyaRXslnYfpgLiJ09OKMnfZ_QGyyUo3yYU5n1nf0GYvxOeru8RjNezEx2Dohjsyyf3KSiXvEv71MaX411fUxv9qrSsyBk73SZveByDGryDdFZKcAYX0gLTtHg1dkG_vjE4hChiGu5ZPY7RsnyKAfIqAAoFhv9nOkDwm3r0x242ewTBNFPiVjngeIJSKJwov8ca_qWNOWcNHmhxo8tF_twaeWk3PM1sVexXDH7vNKHqcfSq9TsTA6I_8Ujlc2kJW_HJD">
                            <button onclick="window.playGugakTrack('daegeum')" class="absolute bottom-4 right-4 w-11 h-11 bg-white text-primary rounded-full flex items-center justify-center whisper-shadow hover:scale-110 active:scale-95 transition-custom">
                                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                            </button>
                        </div>
                        <div class="p-space-6 flex flex-col gap-space-2 flex-grow">
                            <div class="flex justify-between items-start">
                                <span class="bg-[#d4e9e2]/33 text-on-secondary-container px-space-2 py-0.5 rounded-full text-[12px] font-bold uppercase tracking-wider">Wind</span>
                                <span class="font-headline-h2 text-headline-h2 text-primary font-bold">$149</span>
                            </div>
                            <h3 class="font-headline-h2 text-headline-h2 text-on-surface">Daegeum Soul</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Deep-sampled transverse flute featuring the signature buzzing membrane texture.</p>
                            <div class="mt-auto pt-4 flex gap-2">
                                <a href="#/catalog" class="w-1/2 h-[40px] border border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center">Details</a>
                                <button onclick="window.addHomeItemToCart('daegeum', 'Daegeum Soul', 149, 'Wind', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQodqyuqNXckyaRXslnYfpgLiJ09OKMnfZ_QGyyUo3yYU5n1nf0GYvxOeru8RjNezEx2Dohjsyyf3KSiXvEv71MaX411fUxv9qrSsyBk73SZveByDGryDdFZKcAYX0gLTtHg1dkG_vjE4hChiGu5ZPY7RsnyKAfIqAAoFhv9nOkDwm3r0x242ewTBNFPiVjngeIJSKJwov8ca_qWNOWcNHmhxo8tF_twaeWk3PM1sVexXDH7vNKHqcfSq9TsTA6I_8Ujlc2kJW_HJD')" class="w-1/2 h-[40px] bg-primary text-on-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary/90 flex items-center justify-center shadow">Buy</button>
                            </div>
                        </div>
                    </div>

                    <!-- Gayageum Card -->
                    <div class="group bg-white rounded-[12px] card-shadow overflow-hidden flex flex-col transition-transform hover:-translate-y-1 duration-300">
                        <div class="aspect-[4/3] overflow-hidden relative">
                            <img alt="Gayageum" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBb9Ql5f6v9ZcvIrFEXq2AQBebVquyLefyQGQFGJPwCRs5J6ukWTqiH0LEf4I2ZW9JumKjmzhCJiNDCHjiHPlF_oCEUbaNdbgWaFDlQgxK1cS9GnxDhvmeX89NDb7I_aJOyYYSAAO58dfoSdiMH7Ttw8dO0YKaCHpvi9ziGjV3wjZzZM6975bm4N8WNty9N3nk8A0_PkziAhDoJY2tW6nR6-m8NhMrBheORVU5fGyCh0vOihK8gf2eesjIJze-LOiiNRj_XTBDaxgee">
                            <button onclick="window.playGugakTrack('gayageum')" class="absolute bottom-4 right-4 w-11 h-11 bg-white text-primary rounded-full flex items-center justify-center whisper-shadow hover:scale-110 active:scale-95 transition-custom">
                                <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                            </button>
                        </div>
                        <div class="p-space-6 flex flex-col gap-space-2 flex-grow">
                            <div class="flex justify-between items-start">
                                <span class="bg-[#d4e9e2]/33 text-on-secondary-container px-space-2 py-0.5 rounded-full text-[12px] font-bold uppercase tracking-wider">Strings</span>
                                <span class="font-headline-h2 text-headline-h2 text-primary font-bold">$199</span>
                            </div>
                            <h3 class="font-headline-h2 text-headline-h2 text-on-surface">Gayageum Master</h3>
                            <p class="font-body-md text-body-md text-on-surface-variant line-clamp-2">Authentic 12-string zither with advanced pitch bend and dynamic Nong-hyeon expression.</p>
                            <div class="mt-auto pt-4 flex gap-2">
                                <a href="#/product/gayageum" class="w-1/2 h-[40px] border border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center font-bold">Details</a>
                                <button onclick="window.addHomeItemToCart('gayageum', 'Gayageum Master', 199, 'Strings', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb9Ql5f6v9ZcvIrFEXq2AQBebVquyLefyQGQFGJPwCRs5J6ukWTqiH0LEf4I2ZW9JumKjmzhCJiNDCHjiHPlF_oCEUbaNdbgWaFDlQgxK1cS9GnxDhvmeX89NDb7I_aJOyYYSAAO58dfoSdiMH7Ttw8dO0YKaCHpvi9ziGjV3wjZzZM6975bm4N8WNty9N3nk8A0_PkziAhDoJY2tW6nR6-m8NhMrBheORVU5fGyCh0vOihK8gf2eesjIJze-LOiiNRj_XTBDaxgee')" class="w-1/2 h-[40px] bg-primary text-on-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary/90 flex items-center justify-center shadow">Buy</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>

        <!-- Footer -->
        <footer class="w-full py-space-9 px-gutter-desktop flex flex-col items-center gap-space-6 bg-uplift text-gold-wash">
            <div class="max-w-[1280px] w-full flex flex-col md:flex-row justify-between items-center gap-space-6 border-b border-white/10 pb-space-9">
                <div class="font-display-lg text-display-lg text-gold-ceremony">Gugak Artisanal</div>
                <nav class="flex flex-wrap justify-center gap-space-6">
                    <a class="text-gold-wash opacity-80 font-label-sm text-label-sm hover:text-gold-ceremony transition-colors" href="#">Privacy Policy</a>
                    <a class="text-gold-wash opacity-80 font-label-sm text-label-sm hover:text-gold-ceremony transition-colors" href="#">Terms of Service</a>
                    <a class="text-gold-wash opacity-80 font-label-sm text-label-sm hover:text-gold-ceremony transition-colors" href="#">Affiliate Program</a>
                    <a class="text-gold-wash opacity-80 font-label-sm text-label-sm hover:text-gold-ceremony transition-colors" href="#">Contact Us</a>
                </nav>
            </div>
            <div class="flex flex-col items-center gap-space-2 text-center">
                <p class="font-body-md text-body-md text-gold-wash opacity-60">© 2024 Gugak Artisanal. Preserving the soul of heritage.</p>
                <div class="flex gap-space-4 mt-space-2">
                    <button class="material-symbols-outlined text-gold-wash opacity-60 hover:opacity-100 transition-opacity">language</button>
                    <button class="material-symbols-outlined text-gold-wash opacity-60 hover:opacity-100 transition-opacity">brand_awareness</button>
                    <button class="material-symbols-outlined text-gold-wash opacity-60 hover:opacity-100 transition-opacity">subscriptions</button>
                </div>
            </div>
        </footer>
    </div>
    `;
}

export function init() {
    // Add cart bindings
    window.addHomeItemToCart = (id, name, price, category, image) => {
        store.addToCart({ id, name, price, category, image });
    };

    const addSeoulBtn = document.getElementById('btn-add-seoul-session');
    if (addSeoulBtn) {
        addSeoulBtn.onclick = () => {
            store.addToCart({
                id: 'seoul_session',
                name: 'The Seoul Session',
                price: 299,
                category: 'Featured Bundle',
                image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDB73Gm5XQ20JuzEYJmJGJ9r0kOeoavA4F6k6AotkgunHBLx-w4rmHNxdjaPf8t-xhLVKXC1kjkM3jZcEgJoUiUPcuehzGXJRg6CT7tkNjtxKuj97SCFcfGFfgtZPrB7egemay0M7ZEuZgkpV3bSuaVScsWZfIQ51jlVYwrBVt-a_bNwC5AWlmc-jAHaQkjGxdf2edibiwZXj-9gTXKigrn-O2m-OVXsKa-lpcqG3AoXSxg1WmnBAIkpe7Hvgzq0lFBh8Mal0e1Xnzo'
            });
        };
    }
}
