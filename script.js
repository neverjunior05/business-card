/**
 * ============================================
 * Digital Business Card - Main JavaScript
 * ============================================
 * 
 * All personal configuration is defined in the PERSONAL_INFO object below.
 * Update this single object to change all displayed information.
 */

// ============================================
// PERSONAL INFORMATION CONFIG
// ============================================
const PERSONAL_INFO = {
    // Basic Info
    firstName: 'Alex',
    lastName: 'Morgan',
    jobTitle: 'Senior Full-Stack Developer',
    tagline: 'Building digital experiences that matter',
    
    // Contact Information
    phone: {
        number: '+15551234567',      // International format for tel: link
        display: '+1 (555) 123-4567' // Display format for the card
    },
    email: 'alex@example.com',
    location: {
        name: 'San Francisco, CA',
        mapsUrl: 'https://maps.google.com/?q=San+Francisco+CA'
    },
    
    // Profile Photo URL (use a high-quality square image)
    profilePhoto: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    
    // Website URL (for QR code and copy link)
    websiteUrl: 'https://alexmorgan.dev',
    
    // Social Media Links (set to null or empty string to hide)
    social: {
        linkedin: 'https://linkedin.com/in/alexmorgan',
        github: 'https://github.com/alexmorgan',
        twitter: 'https://x.com/alexmorgan',
        instagram: 'https://instagram.com/alexmorgan'
    },
    
    // Company/Organization (optional, for vCard)
    company: 'Morgan Digital Labs',
    
    // Title (optional, for vCard - if different from jobTitle)
    title: 'Senior Full-Stack Developer'
};

// ============================================
// DOM ELEMENTS
// ============================================
const elements = {
    card: document.getElementById('card'),
    themeToggle: document.getElementById('themeToggle'),
    saveContact: document.getElementById('saveContact'),
    copyLink: document.getElementById('copyLink'),
    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toastMessage'),
    qrcode: document.getElementById('qrcode'),
    socialLinks: document.getElementById('socialLinks')
};

// ============================================
// STATE
// ============================================
let currentTheme = 'light'; // Default theme (not using localStorage)

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeCard();
    initializeTheme();
    initializeQRCode();
    initializeSocialLinks();
    initializeEventListeners();
});

// ============================================
// CARD FUNCTIONS
// ============================================
function initializeCard() {
    // Populate card with personal info
    document.getElementById('profilePhoto').src = PERSONAL_INFO.profilePhoto;
    document.getElementById('profilePhoto').alt = `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName} - Profile Photo`;
    document.getElementById('fullName').textContent = `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`;
    document.getElementById('jobTitle').textContent = PERSONAL_INFO.jobTitle;
    document.getElementById('tagline').textContent = PERSONAL_INFO.tagline;
    
    // Populate contact links
    document.getElementById('phoneLink').href = `tel:${PERSONAL_INFO.phone.number}`;
    document.getElementById('phoneNumber').textContent = PERSONAL_INFO.phone.display;
    document.getElementById('emailLink').href = `mailto:${PERSONAL_INFO.email}`;
    document.getElementById('emailAddress').textContent = PERSONAL_INFO.email;
    document.getElementById('locationLink').href = PERSONAL_INFO.location.mapsUrl;
    document.getElementById('locationText').textContent = PERSONAL_INFO.location.name;
}

// ============================================
// THEME FUNCTIONS
// ============================================
function initializeTheme() {
    // Apply theme
    document.documentElement.setAttribute('data-theme', currentTheme);
}

function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
}

// ============================================
// QR CODE FUNCTIONS
// ============================================
function initializeQRCode() {
    // Clear any existing QR code
    elements.qrcode.innerHTML = '';
    
    // Generate new QR code
    new QRCode(elements.qrcode, {
        text: PERSONAL_INFO.websiteUrl,
        width: 100,
        height: 100,
        colorDark: currentTheme === 'dark' ? '#f1f5f9' : '#1a1a2e',
        colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.H
    });
}

// ============================================
// SOCIAL LINKS FUNCTIONS
// ============================================
function initializeSocialLinks() {
    const socialPlatforms = [
        { name: 'linkedin', icon: getLinkedInIcon() },
        { name: 'github', icon: getGitHubIcon() },
        { name: 'twitter', icon: getTwitterIcon() },
        { name: 'instagram', icon: getInstagramIcon() }
    ];
    
    // Clear existing social links
    elements.socialLinks.innerHTML = '';
    
    // Add social links
    socialPlatforms.forEach(platform => {
        const url = PERSONAL_INFO.social[platform.name];
        if (url) {
            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.className = `social-icon ${platform.name}`;
            link.setAttribute('aria-label', platform.name);
            link.innerHTML = platform.icon;
            elements.socialLinks.appendChild(link);
        }
    });
}

// Social Media SVG Icons
function getLinkedInIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>`;
}

function getGitHubIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>`;
}

function getTwitterIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>`;
}

function getInstagramIcon() {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>`;
}

// ============================================
// VCARD (SAVE CONTACT) FUNCTION
// ============================================
function generateVCard() {
    const vCard = `BEGIN:VCARD
VERSION:3.0
N:${PERSONAL_INFO.lastName};${PERSONAL_INFO.firstName};;;
FN:${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}
ORG:${PERSONAL_INFO.company}
TITLE:${PERSONAL_INFO.title}
TEL;TYPE=WORK,VOICE:${PERSONAL_INFO.phone.number}
EMAIL;TYPE=INTERNET,WORK:${PERSONAL_INFO.email}
ADR;TYPE=WORK:;;${PERSONAL_INFO.location.name};;;;
URL:${PERSONAL_INFO.websiteUrl}
PHOTO;ENCODING=b;TYPE=JPEG:${PERSONAL_INFO.profilePhoto}
NOTE:${PERSONAL_INFO.tagline}
END:VCARD`;
    
    return vCard;
}

function downloadVCard() {
    const vCardData = generateVCard();
    const blob = new Blob([vCardData], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${PERSONAL_INFO.firstName}_${PERSONAL_INFO.lastName}_Contact.vcf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    URL.revokeObjectURL(url);
    
    showToast('Contact card downloaded!');
}

// ============================================
// COPY LINK FUNCTION
// ============================================
async function copyLink() {
    try {
        await navigator.clipboard.writeText(PERSONAL_INFO.websiteUrl);
        showToast('Link copied to clipboard!');
    } catch (err) {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = PERSONAL_INFO.websiteUrl;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.select();
        try {
            document.execCommand('copy');
            showToast('Link copied to clipboard!');
        } catch (e) {
            showToast('Failed to copy link');
        }
        document.body.removeChild(textArea);
    }
}

// ============================================
// TOAST NOTIFICATION
// ============================================
function showToast(message) {
    elements.toastMessage.textContent = message;
    elements.toast.classList.add('show');
    
    setTimeout(() => {
        elements.toast.classList.remove('show');
    }, 3000);
}

// ============================================
// EVENT LISTENERS
// ============================================
function initializeEventListeners() {
    // Card flip on click
    elements.card.addEventListener('click', () => {
        elements.card.classList.toggle('flipped');
    });
    
    // Theme toggle
    elements.themeToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleTheme();
        // Regenerate QR code with theme-appropriate colors
        initializeQRCode();
    });
    
    // Save contact button
    elements.saveContact.addEventListener('click', (e) => {
        e.stopPropagation();
        downloadVCard();
    });
    
    // Copy link button
    elements.copyLink.addEventListener('click', (e) => {
        e.stopPropagation();
        copyLink();
    });
    
    // Keyboard accessibility for card flip
    elements.card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            elements.card.classList.toggle('flipped');
        }
    });
    
    // Make card focusable
    elements.card.setAttribute('tabindex', '0');
    elements.card.setAttribute('role', 'button');
    elements.card.setAttribute('aria-label', 'Business card. Press to flip and see contact details.');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Get full name from config
 * @returns {string} Full name
 */
function getFullName() {
    return `${PERSONAL_INFO.firstName} ${PERSONAL_INFO.lastName}`;
}

/**
 * Get website URL
 * @returns {string} Website URL
 */
function getWebsiteUrl() {
    return PERSONAL_INFO.websiteUrl;
}

/**
 * Update personal info dynamically (optional utility)
 * @param {Object} newInfo - New personal information to merge
 */
function updatePersonalInfo(newInfo) {
    Object.assign(PERSONAL_INFO, newInfo);
    initializeCard();
    initializeSocialLinks();
    initializeQRCode();
}
