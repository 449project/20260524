import { store } from '../store.js';

export function initCartDrawer() {
    const container = document.getElementById('cart-drawer-container');
    if (!container) return;

    // Render skeleton
    container.innerHTML = `
        <div id="cart-drawer-wrapper" class="fixed inset-0 z-50 pointer-events-none hidden">
            <!-- Backdrop -->
            <div id="cart-backdrop" class="fixed inset-0 bg-black/40 backdrop-blur-sm opacity-0 transition-opacity duration-300 pointer-events-auto"></div>
            
            <!-- Panel -->
            <div id="cart-panel" class="fixed top-0 right-0 h-full w-full max-w-[420px] bg-background shadow-2xl flex flex-col translate-x-full transition-transform duration-300 pointer-events-auto border-l border-ceramic">
                <!-- Header -->
                <div class="px-space-6 py-space-4 border-b border-ceramic flex items-center justify-between">
                    <h2 class="font-headline-h2 text-primary flex items-center gap-2">
                        <span class="material-symbols-outlined text-[28px]">shopping_bag</span>
                        Your Order
                    </h2>
                    <button id="cart-close" class="material-symbols-outlined text-primary hover:bg-surface-container rounded-full p-2 active-scale transition-all">close</button>
                </div>

                <!-- Reward banner -->
                <div class="bg-primary text-gold-wash px-space-6 py-3 flex items-center justify-between text-label-sm font-label-sm">
                    <span class="flex items-center gap-1.5">
                        <span class="material-symbols-outlined text-gold-ceremony" style="font-variation-settings: 'FILL' 1;">star</span>
                        Stars Gained on Order:
                    </span>
                    <span id="cart-stars" class="font-bold text-gold-ceremony">0 Stars</span>
                </div>

                <!-- Items list -->
                <div id="cart-items" class="flex-grow overflow-y-auto px-space-6 py-space-4 space-y-4">
                    <!-- Dynamic rendering -->
                </div>

                <!-- Checkout details -->
                <div class="px-space-6 py-space-6 border-t border-ceramic bg-surface-container-low flex flex-col gap-4">
                    <div class="flex justify-between items-center text-label-md font-label-md text-on-surface-variant">
                        <span>Items Subtotal</span>
                        <span id="cart-subtotal">$0.00</span>
                    </div>
                    <div class="flex justify-between items-center text-label-md font-label-md text-on-surface-variant">
                        <span>Heritage Delivery</span>
                        <span class="text-secondary font-bold">FREE (Instant)</span>
                    </div>
                    <div class="border-t border-ceramic pt-3 flex justify-between items-center font-headline-h2 text-headline-h2 text-primary">
                        <span>Total Cost</span>
                        <span id="cart-total">$0.00</span>
                    </div>

                    <button id="cart-checkout" class="w-full h-[50px] bg-primary text-on-primary rounded-full font-bold active-scale transition-all hover:bg-primary/95 flex items-center justify-center gap-2 shadow-lg mt-2 disabled:opacity-50 disabled:pointer-events-none">
                        <span class="material-symbols-outlined text-[20px]">credit_card</span>
                        Checkout Order
                    </button>
                </div>
            </div>
        </div>

        <!-- Ceremony Success Modal -->
        <div id="checkout-ceremony" class="fixed inset-0 z-[60] bg-black/60 backdrop-blur-md flex items-center justify-center opacity-0 pointer-events-none transition-opacity duration-500 hidden">
            <div class="bg-white max-w-[500px] w-full mx-gutter-mobile p-space-9 rounded-xl shadow-2xl border-2 border-gold-ceremony text-center transform scale-95 transition-transform duration-500 flex flex-col items-center gap-space-4">
                <div class="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center animate-bounce shadow-md">
                    <span class="material-symbols-outlined text-[48px]" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
                </div>
                <h3 class="font-display-lg text-display-lg text-primary mt-space-2">Order Confirmed!</h3>
                <p class="font-body-md text-body-md text-on-surface-variant max-w-sm">
                    Thank you for preserving the sound of Korean heritage. Your studio-grade Kontakt library is now ready for download in your account dashboard.
                </p>
                <div class="border-y border-ceramic py-3 my-2 w-full flex flex-col gap-1.5 text-label-md">
                    <div class="flex justify-between text-on-surface-variant"><span>Order ID:</span> <span class="font-bold text-primary">#GA-${Math.floor(Math.random()*90000 + 10000)}</span></div>
                    <div class="flex justify-between text-on-surface-variant"><span>Premium Stars Added:</span> <span class="font-bold text-gold-ceremony" id="success-stars">+150 Stars</span></div>
                </div>
                <button id="ceremony-close" class="h-[50px] w-full bg-[#00754A] text-white rounded-full font-bold active-scale transition-all hover:brightness-110 shadow-md">
                    Let's Make Music
                </button>
            </div>
        </div>
    `;

    const wrapper = document.getElementById('cart-drawer-wrapper');
    const backdrop = document.getElementById('cart-backdrop');
    const panel = document.getElementById('cart-panel');
    const closeBtn = document.getElementById('cart-close');
    const checkoutBtn = document.getElementById('cart-checkout');
    const itemsContainer = document.getElementById('cart-items');
    const starsSpan = document.getElementById('cart-stars');
    const subtotalSpan = document.getElementById('cart-subtotal');
    const totalSpan = document.getElementById('cart-total');
    
    const ceremony = document.getElementById('checkout-ceremony');
    const ceremonyClose = document.getElementById('ceremony-close');
    const successStars = document.getElementById('success-stars');

    // UI toggle actions
    function openDrawer() {
        wrapper.classList.remove('hidden');
        setTimeout(() => {
            wrapper.classList.remove('pointer-events-none');
            backdrop.classList.add('opacity-100');
            panel.classList.remove('translate-x-full');
        }, 10);
    }

    function closeDrawer() {
        backdrop.classList.remove('opacity-100');
        panel.classList.add('translate-x-full');
        setTimeout(() => {
            wrapper.classList.add('hidden', 'pointer-events-none');
        }, 300);
    }

    // Expose drawer toggle to the window object so global buttons can trigger it
    window.openGugakCart = openDrawer;
    window.closeGugakCart = closeDrawer;

    // Click bindings
    closeBtn.onclick = closeDrawer;
    backdrop.onclick = closeDrawer;

    // Remove item trigger
    window.removeGugakCartItem = (id) => {
        store.removeFromCart(id);
    };

    // Subscriptions
    store.subscribe((state) => {
        const cart = state.cart;
        
        // Update badges
        const badges = document.querySelectorAll('#cart-badge');
        badges.forEach(b => {
            b.innerText = cart.length;
            if (cart.length > 0) {
                b.classList.remove('hidden');
            } else {
                b.classList.add('hidden');
            }
        });

        // Disable checkout button if empty
        if (cart.length === 0) {
            checkoutBtn.disabled = true;
            itemsContainer.innerHTML = `
                <div class="h-full flex flex-col items-center justify-center gap-space-4 text-center py-12 opacity-60">
                    <span class="material-symbols-outlined text-[64px]">shopping_cart</span>
                    <p class="font-body-lg text-body-lg">Your cart is currently empty</p>
                    <a href="#/catalog" onclick="window.closeGugakCart()" class="text-primary font-bold text-label-md hover:underline flex items-center gap-1">
                        Explore Libraries <span class="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </a>
                </div>
            `;
            starsSpan.innerText = "0 Stars";
            subtotalSpan.innerText = "$0.00";
            totalSpan.innerText = "$0.00";
            return;
        }

        checkoutBtn.disabled = false;

        // Draw items
        itemsContainer.innerHTML = cart.map(item => `
            <div class="bg-white border border-ceramic p-space-4 rounded-xl shadow-sm flex gap-4 relative group">
                <div class="w-[80px] h-[80px] rounded-lg overflow-hidden shrink-0 bg-surface-container">
                    <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover">
                </div>
                <div class="flex-grow flex flex-col justify-between py-0.5">
                    <div>
                        <div class="flex justify-between items-start">
                            <h4 class="font-headline-h2 text-sm text-primary font-bold pr-6 leading-tight">${item.name}</h4>
                            <button onclick="window.removeGugakCartItem('${item.id}')" class="absolute top-space-4 right-space-4 material-symbols-outlined text-[18px] text-on-surface-variant hover:text-error transition-colors">delete</button>
                        </div>
                        <span class="bg-[#d4e9e2]/33 text-on-secondary-container px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider inline-block mt-1">${item.category}</span>
                    </div>
                    <div class="flex justify-between items-end">
                        <span class="text-[12px] text-on-surface-variant font-medium">Digital License</span>
                        <span class="font-bold font-headline-h2 text-md text-primary">$${item.price.toFixed(2)}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Math calculations
        const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
        
        // Let's grant 75 stars per $100 spent (matching Starbuck rewards style)
        const starsGained = Math.round((subtotal / 100) * 75);

        starsSpan.innerText = `+${starsGained} Premium Stars`;
        subtotalSpan.innerText = `$${subtotal.toFixed(2)}`;
        totalSpan.innerText = `$${subtotal.toFixed(2)}`;

        // Sync stars with success screen
        successStars.innerText = `+${starsGained} Premium Stars`;
    });

    // Checkout Simulation
    checkoutBtn.onclick = () => {
        closeDrawer();
        setTimeout(() => {
            ceremony.classList.remove('hidden');
            setTimeout(() => {
                ceremony.classList.remove('opacity-0', 'pointer-events-none');
                ceremony.querySelector('div').classList.remove('scale-95');
            }, 50);
        }, 300);
    };

    ceremonyClose.onclick = () => {
        ceremony.classList.add('opacity-0', 'pointer-events-none');
        ceremony.querySelector('div').classList.add('scale-95');
        setTimeout(() => {
            ceremony.classList.add('hidden');
            store.clearCart();
        }, 500);
    };
}
