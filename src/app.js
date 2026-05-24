// Gugak Artisanal SPA Core Application & Router Bootstrapper
import { store } from './store.js';
import { initCartDrawer } from './components/cart.js';
import { initAudioPlayer } from './components/player.js';

// Import Page Modules
import * as homePage from './pages/home.js';
import * as catalogPage from './pages/catalog.js';
import * as detailPage from './pages/detail.js';
import * as bundlesPage from './pages/bundles.js';

// Route Definitions Mapping
const routes = {
    '#/': homePage,
    '': homePage, // fallback default
    '#/catalog': catalogPage,
    '#/product/gayageum': detailPage,
    '#/bundles': bundlesPage
};

const appContent = document.getElementById('app-content');

// Dynamic Router Function
function router() {
    const rawHash = window.location.hash;
    // Normalize path
    const path = rawHash || '#/';
    
    // Fetch matched page module
    const page = routes[path] || homePage; // fallback to home if unmatched

    // Trigger state route update
    store.setRoute(path);

    // Apply smooth page transition fade-out
    appContent.classList.add('opacity-0');
    
    setTimeout(() => {
        // Swap content
        appContent.innerHTML = page.render();
        
        // Execute page bindings
        page.init();
        
        // Remove opacity zero to trigger style.css fade-in animation
        appContent.classList.remove('opacity-0');
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, 150);
}

// Navigation active highlights synced with router state
function syncNavigationHighlights(hash) {
    const navCatalog = document.getElementById('nav-catalog');
    const navBundles = document.getElementById('nav-bundles');
    
    if (!navCatalog || !navBundles) return;

    // Reset styles
    navCatalog.className = "text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md py-1 border-b-2 border-transparent";
    navBundles.className = "text-on-surface-variant font-medium hover:text-primary transition-colors duration-200 font-label-md text-label-md py-1 border-b-2 border-transparent";

    // Set active styles based on route
    if (hash === '#/catalog' || hash === '#/product/gayageum') {
        navCatalog.className = "text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md py-1";
    } else if (hash === '#/bundles') {
        navBundles.className = "text-primary font-bold border-b-2 border-primary pb-1 font-label-md text-label-md py-1";
    }
}

// Header Sticky shadow behavior on scroll
function initHeaderScrollEffect() {
    const header = document.querySelector('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.classList.add('shadow-md', 'bg-background/98');
            header.classList.remove('border-transparent');
            header.classList.add('border-ceramic');
        } else {
            header.classList.remove('shadow-md', 'bg-background/98');
            header.classList.remove('border-ceramic');
            header.classList.add('border-transparent');
        }
    });
}

// Global Core Bootstrap Initialization
function bootstrap() {
    // 1. Initialize Shared Layout Components
    initCartDrawer();
    initAudioPlayer();

    // 2. Initialize router listeners
    window.addEventListener('hashchange', router);
    
    // 3. Fire initial page load route
    router();

    // 4. Bind sticky header
    initHeaderScrollEffect();

    // 5. Connect UI Global buttons (Cart Drawer trigger)
    const cartBtn = document.getElementById('btn-cart');
    if (cartBtn) {
        cartBtn.onclick = () => {
            if (window.openGugakCart) {
                window.openGugakCart();
            }
        };
    }

    // Connect Search & Account buttons with premium informational toasts
    const searchBtn = document.getElementById('btn-search');
    if (searchBtn) {
        searchBtn.onclick = () => {
            store.triggerToast("Instrument search will be integrated soon!");
        };
    }

    const accountBtn = document.getElementById('btn-account');
    if (accountBtn) {
        accountBtn.onclick = () => {
            store.triggerToast("Welcome back, Master Producer!");
        };
    }

    // 6. Monitor active route change to keep header links highlighted
    store.subscribe((state) => {
        syncNavigationHighlights(state.activeRoute);
    });

    console.log("Gugak Artisanal Premium SPA Portal successfully bootstrapped.");
}

// Fire bootloader when DOM is fully loaded
window.addEventListener('DOMContentLoaded', bootstrap);
