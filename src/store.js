// Gugak Artisanal - Simple Reactive Global Store (Vanilla JS Observer Pattern)

class Store {
    constructor() {
        this.state = {
            cart: this.loadCartFromStorage(),
            playback: {
                trackId: null, // ID of the currently loaded track
                title: '',
                category: '',
                src: '',
                isPlaying: false,
                duration: 0,
                currentTime: 0,
                volume: parseFloat(localStorage.getItem('gugak_volume') || '0.8')
            },
            activeRoute: window.location.hash || '#/'
        };
        this.listeners = new Set();
    }

    // Subscribe to state updates
    subscribe(listener) {
        this.listeners.add(listener);
        // Fire initial trigger
        listener(this.state);
        return () => this.listeners.delete(listener);
    }

    // Notify all subscribers of state changes
    notify() {
        localStorage.setItem('gugak_cart', JSON.stringify(this.state.cart));
        for (const listener of this.listeners) {
            try {
                listener(this.state);
            } catch (err) {
                console.error("Error invoking store listener:", err);
            }
        }
    }

    // Helper: Local Storage loaders
    loadCartFromStorage() {
        try {
            const saved = localStorage.getItem('gugak_cart');
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    // --- Action Methods ---

    // Router Actions
    setRoute(route) {
        this.state.activeRoute = route;
        this.notify();
    }

    // Cart Actions
    addToCart(item) {
        // item: { id, name, price, category, image }
        const exists = this.state.cart.find(c => c.id === item.id);
        if (!exists) {
            this.state.cart.push({ ...item, quantity: 1 });
            this.notify();
            this.triggerToast(`${item.name} added to cart!`);
            return true;
        } else {
            this.triggerToast(`${item.name} is already in the cart.`);
            return false;
        }
    }

    removeFromCart(itemId) {
        const item = this.state.cart.find(c => c.id === itemId);
        this.state.cart = this.state.cart.filter(c => c.id !== itemId);
        this.notify();
        if (item) {
            this.triggerToast(`${item.name} removed from cart.`);
        }
    }

    clearCart() {
        this.state.cart = [];
        this.notify();
    }

    // Playback Actions
    playTrack(track) {
        // track: { id, title, category, src }
        const sameTrack = this.state.playback.trackId === track.id;
        
        if (!sameTrack) {
            this.state.playback.trackId = track.id;
            this.state.playback.title = track.title;
            this.state.playback.category = track.category;
            this.state.playback.src = track.src;
            this.state.playback.isPlaying = true;
            this.state.playback.currentTime = 0;
            this.state.playback.duration = 0;
        } else {
            // Toggle state if same track is clicked
            this.state.playback.isPlaying = !this.state.playback.isPlaying;
        }
        this.notify();
    }

    setPlaying(isPlaying) {
        this.state.playback.isPlaying = isPlaying;
        this.notify();
    }

    updateTime(currentTime, duration) {
        this.state.playback.currentTime = currentTime;
        if (duration) {
            this.state.playback.duration = duration;
        }
        this.notify();
    }

    setVolume(volume) {
        this.state.playback.volume = volume;
        localStorage.setItem('gugak_volume', volume.toString());
        this.notify();
    }

    // Dispatch a beautiful dynamic toast message
    triggerToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = "bg-primary text-gold-wash px-space-4 py-space-2 rounded-full font-label-md text-label-md whisper-shadow flex items-center gap-2 transform translate-y-4 opacity-0 transition-all duration-300 pointer-events-auto cursor-pointer";
        toast.innerHTML = `
            <span class="material-symbols-outlined text-[18px]">info</span>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        // Trigger slide up & fade in
        setTimeout(() => {
            toast.classList.remove('translate-y-4', 'opacity-0');
        }, 10);

        // Remove after 3 seconds
        const removeTimer = setTimeout(() => {
            toast.classList.add('translate-y-4', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 3000);

        // Instant click dismiss
        toast.onclick = () => {
            clearTimeout(removeTimer);
            toast.classList.add('translate-y-4', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        };
    }
}

export const store = new Store();
