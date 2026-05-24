import { store } from '../store.js';

// Internal static list of instruments representing the catalog
const CATALOG_ITEMS = [
    {
        id: 'gayageum',
        name: 'Gayageum Master',
        price: 199,
        category: 'Strings',
        size: '8.4 GB',
        format: 'Kontakt Player',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBb9Ql5f6v9ZcvIrFEXq2AQBebVquyLefyQGQFGJPwCRs5J6ukWTqiH0LEf4I2ZW9JumKjmzhCJiNDCHjiHPlF_oCEUbaNdbgWaFDlQgxK1cS9GnxDhvmeX89NDb7I_aJOyYYSAAO58dfoSdiMH7Ttw8dO0YKaCHpvi9ziGjV3wjZzZM6975bm4N8WNty9N3nk8A0_PkziAhDoJY2tW6nR6-m8NhMrBheORVU5fGyCh0vOihK8gf2eesjIJze-LOiiNRj_XTBDaxgee',
        description: 'Authentic 12-string zither recorded in a traditional Hanok. Includes expressive vibrato and flick articulations.',
        featured: true
    },
    {
        id: 'daegeum',
        name: 'Daegeum Soul',
        price: 149,
        category: 'Wind',
        size: '2.8 GB',
        format: 'NKS Ready',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQodqyuqNXckyaRXslnYfpgLiJ09OKMnfZ_QGyyUo3yYU5n1nf0GYvxOeru8RjNezEx2Dohjsyyf3KSiXvEv71MaX411fUxv9qrSsyBk73SZveByDGryDdFZKcAYX0gLTtHg1dkG_vjE4hChiGu5ZPY7RsnyKAfIqAAoFhv9nOkDwm3r0x242ewTBNFPiVjngeIJSKJwov8ca_qWNOWcNHmhxo8tF_twaeWk3PM1sVexXDH7vNKHqcfSq9TsTA6I_8Ujlc2kJW_HJD',
        description: 'The hauntingly beautiful transverse bamboo flute. Features the unique "Cheong" buzzing membrane textures.',
        featured: false
    },
    {
        id: 'percussion',
        name: 'Ritual Percussion',
        price: 129,
        category: 'Percussion',
        size: '5.1 GB',
        format: 'Kontakt Player',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBt0hz30FSUxxzm4BL1tDGcbwxrf38Em4ZoROZZPVv9HlvDKmJ60Ac2UsHnjz1jlmsYNXR8M0SCcw_6FEgfJj8hxqo3jAvjR8xugx42wTksMTNN-CwFW2_H_lozI0jC6JkNzR-JHXcvDlMsS44T2Tcrg7g8cpfUZGBrp9lSyvOWPp-aCT6D6sNm5MFnsfpdUGT1jbFSkxfSQo42iooRqYxSaV5VfZ6zJIvmygGwEe3SVMXi6axqDhAvuBFqPirLdRcRF91123MZtFf3',
        description: 'Deep, thunderous Janggu and Kkwaenggwari ensembles. Recorded in a multi-mic spatial array.',
        featured: false
    },
    {
        id: 'haegeum',
        name: 'Haegeum Echoes',
        price: 179,
        category: 'Strings',
        size: '3.5 GB',
        format: 'NKS Ready',
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA_H4uWLvPOP3RB1JTB90eqqlRKDhE2yUEriEL8pfPEspP0c0d4sTr7blZifDw5I7UGFWnWi-VgwBoZKpTzVSm2hzrw0qyzrVKkemMuuLDEjWtC66-etbq74vNINBaJ95oAw2yIiOqgU5QEDy4olV7TW1jf8OmdXQ9TVth1aoNNCy_lW0G5sBMo5TOid6zkLn-hWqkGnMh-RSWtsTHhY324tSmwXEJRyNLUcjAPYb1L_JH14ufzOz2SnA62wADrA-YLTv_Gn9VT3p6d',
        description: 'The expressive 2-string fiddle. Includes polyphonic legato and unique scratch-tone articulations.',
        featured: false
    }
];

let selectedCategory = 'All';

export function render() {
    return `
    <div class="page-fade-in pt-[80px]">
        <main class="max-w-[1280px] mx-auto pt-space-6 pb-space-9 px-gutter-desktop min-h-screen">
            <div class="flex flex-col md:flex-row gap-space-9">
                <!-- Filter Sidebar -->
                <aside class="w-full md:w-64 shrink-0">
                    <div class="sticky top-[120px] space-y-space-6">
                        <div>
                            <h3 class="font-headline-h2 text-primary mb-space-4">Collections</h3>
                            <ul class="space-y-space-2">
                                <li>
                                    <button id="filter-all" class="filter-btn w-full text-left px-space-3 py-2 rounded-lg font-label-md transition-custom">All Libraries</button>
                                </li>
                                <li>
                                    <button id="filter-strings" class="filter-btn w-full text-left px-space-3 py-2 rounded-lg font-label-md transition-custom flex items-center justify-between">
                                        Strings <span class="text-label-sm opacity-50">2</span>
                                    </button>
                                </li>
                                <li>
                                    <button id="filter-wind" class="filter-btn w-full text-left px-space-3 py-2 rounded-lg font-label-md transition-custom flex items-center justify-between">
                                        Wind <span class="text-label-sm opacity-50">1</span>
                                    </button>
                                </li>
                                <li>
                                    <button id="filter-percussion" class="filter-btn w-full text-left px-space-3 py-2 rounded-lg font-label-md transition-custom flex items-center justify-between">
                                        Percussion <span class="text-label-sm opacity-50">1</span>
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <div class="pt-space-4 border-t border-ceramic">
                            <h4 class="font-label-md text-on-surface-variant mb-space-3 uppercase tracking-widest text-[11px]">Format</h4>
                            <div class="flex flex-wrap gap-2">
                                <span class="px-3 py-1 bg-white whisper-shadow rounded-full text-label-sm text-primary font-bold">Kontakt Player</span>
                                <span class="px-3 py-1 bg-white whisper-shadow rounded-full text-label-sm text-on-surface-variant font-medium">NKS Ready</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Library Grid Content -->
                <section class="flex-grow">
                    <header class="mb-space-6 flex justify-between items-end">
                        <div>
                            <h1 class="font-display-lg text-[40px] text-primary">Master Collections</h1>
                            <p class="text-on-surface-variant font-body-md mt-2">Authentic Korean heritage sampled at 96kHz with surgical precision.</p>
                        </div>
                        <div class="flex gap-2">
                            <button class="p-2 bg-white whisper-shadow rounded-lg text-primary"><span class="material-symbols-outlined">grid_view</span></button>
                            <button class="p-2 text-on-surface-variant"><span class="material-symbols-outlined">view_list</span></button>
                        </div>
                    </header>
                    
                    <div id="catalog-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-space-6">
                        <!-- Dynamic items rendered by JS -->
                    </div>
                </section>
            </div>
        </main>

        <!-- Footer -->
        <footer class="w-full py-space-9 px-gutter-desktop flex flex-col items-center gap-space-6 bg-uplift text-gold-wash">
            <div class="flex flex-col items-center gap-4">
                <div class="flex items-center gap-space-2">
                    <svg fill="none" height="24" viewBox="0 0 32 32" width="24" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 4C9.37 4 4 9.37 4 16C4 22.63 9.37 28 16 28C22.63 28 28 22.63 28 16" stroke="#cba258" stroke-linecap="round" stroke-width="2"></path>
                        <path d="M12 12C12 12 14 8 16 8C18 8 20 12 20 12" stroke="#cba258" stroke-linecap="round" stroke-width="2"></path>
                    </svg>
                    <span class="font-display-lg text-gold-ceremony text-2xl tracking-tight">Gugak Artisanal</span>
                </div>
                <p class="text-gold-wash opacity-60 font-body-md max-w-md text-center">Preserving the timeless sound of Korean heritage through world-class digital sampling.</p>
            </div>
            <span class="text-gold-wash opacity-40 font-label-sm">© 2024 Gugak Artisanal. Crafted with heritage.</span>
        </footer>
    </div>
    `;
}

function updateGrid() {
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;

    // Filter items
    const filtered = CATALOG_ITEMS.filter(item => {
        if (selectedCategory === 'All') return true;
        return item.category.toLowerCase() === selectedCategory.toLowerCase();
    });

    // Draw cards
    grid.innerHTML = filtered.map(item => `
        <div class="group bg-white rounded-xl whisper-shadow overflow-hidden transition-custom hover:-translate-y-1 hover:shadow-lg flex flex-col duration-300">
            <div class="relative h-64 overflow-hidden bg-surface-container">
                <img class="w-full h-full object-cover group-hover:scale-105 transition-custom duration-500" src="${item.image}" alt="${item.name}">
                ${item.featured ? `
                <div class="absolute top-4 left-4">
                    <span class="bg-primary text-white text-[10px] px-2.5 py-1 rounded-sm font-bold uppercase tracking-widest shadow-sm">Featured</span>
                </div>` : ''}
                <button onclick="window.playGugakTrack('${item.id}')" class="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-primary floating-shadow hover:scale-110 active:scale-95 transition-custom">
                    <span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;" id="play-icon-${item.id}">play_arrow</span>
                </button>
            </div>
            <div class="p-space-4 flex flex-grow flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start mb-2">
                        <h3 class="font-headline-h2 text-primary font-bold text-[18px] leading-tight">${item.name}</h3>
                        <span class="font-label-md text-primary font-bold">$${item.price}</span>
                    </div>
                    <p class="text-on-surface-variant text-label-sm line-clamp-2 mb-space-4">${item.description}</p>
                </div>
                <div>
                    <div class="flex items-center gap-2 mb-4">
                        <span class="px-2 py-1 bg-secondary-container/30 text-on-secondary-container rounded text-[10px] font-bold uppercase">${item.category}</span>
                        <span class="px-2 py-1 bg-surface-container text-on-surface-variant rounded text-[10px] font-bold uppercase">${item.size}</span>
                        <span class="px-2 py-1 bg-surface-container text-on-surface-variant rounded text-[10px] font-bold uppercase">${item.format}</span>
                    </div>
                    <div class="flex gap-2">
                        <a href="${item.id === 'gayageum' ? '#/product/gayageum' : '#/catalog'}" class="w-1/2 h-[42px] border border-primary text-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary-container hover:text-on-primary-container flex items-center justify-center font-bold">
                            View Details
                        </a>
                        <button onclick="window.addCatalogItemToCart('${item.id}', '${item.name}', ${item.price}, '${item.category}', '${item.image}')" class="w-1/2 h-[42px] bg-primary text-on-primary rounded-full font-label-md text-label-md active-scale transition-colors hover:bg-primary/95 flex items-center justify-center font-bold shadow">
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Sync play/pause icons on rendering
    syncTrackIcons();
}

function syncTrackIcons() {
    CATALOG_ITEMS.forEach(item => {
        const icon = document.getElementById(`play-icon-${item.id}`);
        if (!icon) return;

        const isCurrent = store.state.playback.trackId === item.id;
        const isPlaying = store.state.playback.isPlaying;

        if (isCurrent && isPlaying) {
            icon.innerText = 'pause';
        } else {
            icon.innerText = 'play_arrow';
        }
    });
}

export function init() {
    const filterAll = document.getElementById('filter-all');
    const filterStrings = document.getElementById('filter-strings');
    const filterWind = document.getElementById('filter-wind');
    const filterPercussion = document.getElementById('filter-percussion');

    const filterBtns = {
        'All': filterAll,
        'Strings': filterStrings,
        'Wind': filterWind,
        'Percussion': filterPercussion
    };

    function applyCategory(cat) {
        selectedCategory = cat;
        
        // Toggle active styles
        Object.entries(filterBtns).forEach(([k, btn]) => {
            if (!btn) return;
            if (k === cat) {
                btn.className = "w-full text-left px-space-3 py-2 rounded-lg bg-secondary-container text-on-secondary-container font-label-md transition-custom font-bold";
            } else {
                btn.className = "w-full text-left px-space-3 py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low font-label-md transition-custom";
            }
        });

        updateGrid();
    }

    // Bind sidebar clicks
    if (filterAll) filterAll.onclick = () => applyCategory('All');
    if (filterStrings) filterStrings.onclick = () => applyCategory('Strings');
    if (filterWind) filterWind.onclick = () => applyCategory('Wind');
    if (filterPercussion) filterPercussion.onclick = () => applyCategory('Percussion');

    // Bind cart actions
    window.addCatalogItemToCart = (id, name, price, category, image) => {
        store.addToCart({ id, name, price, category, image });
    };

    // Apply default active selection
    applyCategory(selectedCategory);

    // Subscribe to store so that if audio state is toggled from elsewhere, icons are kept in sync
    store.subscribe(() => {
        syncTrackIcons();
    });
}
