// AntiGravity Tactical Script

// DOM Elements
const body = document.body;
const themeToggle = document.getElementById('theme-toggle');
const welcomeMsg = document.getElementById('welcome-msg');
const bioText = document.getElementById('bio-text');
const socialLinks = document.querySelectorAll('.social-icon');

// User Data (Mock / Backend)
let userData = {
    username: 'Raptor',
    rank: 'Specialist',
    bio: 'Ready for deployment.',
    theme: 'default' 
};

// 1. Welcome Message Logic
const welcomeUser = (username) => {
    return `Awaiting Orders, Specialist ${username || 'Guest'}`;
};

// 2. API Functions
const getProfile = async () => {
    try {
        const res = await fetch('/api/profile');
        if (!res.ok) throw new Error('Network error');
        const data = await res.json();
        userData = data;
        renderProfile();
    } catch (err) {
        console.error('Failed to load profile:', err);
    }
};

const updateProfile = async (newBio, newTheme) => {
    try {
        await fetch('/api/profile', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ bio: newBio, theme: newTheme })
        });
    } catch (err) {
        console.error('Failed to update profile:', err);
    }
};

// 3. Render Logic
const renderProfile = () => {
    if (welcomeMsg) welcomeMsg.textContent = welcomeUser(userData.username);
    if (bioText) bioText.value = userData.bio;
    if (userData.theme) {
        applyTheme(userData.theme);
        if (themeToggle) themeToggle.checked = (userData.theme === 'night-vision');
    }
};

// Initialize
const init = () => {
    // Initial fetch
    getProfile();

    // Bio Listener (Auto-save)
    let bioTimer;
    if (bioText) {
        bioText.addEventListener('input', (e) => {
            clearTimeout(bioTimer);
            bioTimer = setTimeout(() => {
                updateProfile(e.target.value, userData.theme);
            }, 1000);
        });
    }
};

// 4. Theme Handling
const applyTheme = (themeName) => {
    // Reset classes
    body.classList.remove('theme-camo', 'theme-night-vision');
    
    // Apply data attribute for CSS variables
    if (themeName === 'night-vision') {
        body.setAttribute('data-theme', 'night-vision');
    } else if (themeName === 'camo') {
        body.setAttribute('data-theme', 'camo');
    } else {
        body.removeAttribute('data-theme');
    }
    
    // Update local state and backend
    userData.theme = themeName;
};

// Toggle Listener
if (themeToggle) {
    themeToggle.addEventListener('change', (e) => {
        const newTheme = e.target.checked ? 'night-vision' : 'default';
        applyTheme(newTheme);
        updateProfile(userData.bio, newTheme);
    });
}

// 5. Social Link Hover Effects
socialLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        // Optional: Play sound or haptic feedback
        console.log(`Hovering ${link.dataset.platform}`);
    });
});

// Run Init
document.addEventListener('DOMContentLoaded', init);
