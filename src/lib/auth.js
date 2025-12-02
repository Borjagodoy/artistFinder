// Mock Authentication Service
// Simulates Google Login behavior

const STORAGE_KEY = 'artist_finder_user';

export const auth = {
    // Simulate login with delay
    login: async () => {
        return new Promise((resolve) => {
            setTimeout(() => {
                const mockUser = {
                    name: 'Demo User',
                    email: 'demo@artistfinder.com',
                    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80' // Mock avatar
                };
                localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUser));
                window.dispatchEvent(new CustomEvent('auth-change', { detail: mockUser }));
                resolve(mockUser);
            }, 800); // 800ms delay to simulate network
        });
    },

    // Logout
    logout: () => {
        localStorage.removeItem(STORAGE_KEY);
        window.dispatchEvent(new CustomEvent('auth-change', { detail: null }));
    },

    // Get current user
    getUser: () => {
        if (typeof window === 'undefined') return null;
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : null;
    },

    // Subscribe to changes
    subscribe: (callback) => {
        if (typeof window === 'undefined') return () => { };

        const handler = (e) => callback(e.detail);
        window.addEventListener('auth-change', handler);

        // Initial call
        callback(auth.getUser());

        return () => window.removeEventListener('auth-change', handler);
    }
};
