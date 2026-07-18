# Digital Business Card

A professional, responsive digital business card website with flip animation, dark/light theme, QR code, and vCard download functionality.

![Digital Business Card Preview](https://img.shields.io/badge/status-active-brightgreen) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Features

- 🃏 **Flip Card Animation** - Click/tap to flip between front and back
- 🌙 **Dark/Light Theme** - Toggle between themes
- 📱 **Fully Responsive** - Looks great on all devices
- 📇 **Save Contact** - Download vCard (.vcf) file
- 🔲 **Dynamic QR Code** - Links to your website
- 📋 **Copy Link** - One-click link copying
- 🔗 **Social Links** - LinkedIn, GitHub, Twitter/X, Instagram
- 🎨 **Smooth Animations** - Fade-in on load, hover effects
- 🌐 **Open Graph Tags** - Rich previews when shared on social media

## File Structure

```
digital-business-card/
├── index.html      # Main HTML file with structure
├── style.css       # All styling and animations
├── script.js       # JavaScript functionality
└── readme.md       # This file
```

## Quick Start

1. **Clone or download** this repository
2. **Edit `script.js`** - Update the `PERSONAL_INFO` object with your details
3. **Deploy** - Push to GitHub Pages or any static hosting

## Customization

### Update Your Information

Open `script.js` and modify the `PERSONAL_INFO` object at the top:

```javascript
const PERSONAL_INFO = {
    firstName: 'Your',
    lastName: 'Name',
    jobTitle: 'Your Job Title',
    tagline: 'Your tagline here',
    
    phone: {
        number: '+15551234567',
        display: '+1 (555) 123-4567'
    },
    email: 'you@example.com',
    location: {
        name: 'Your City, Country',
        mapsUrl: 'https://maps.google.com/?q=Your+Location'
    },
    
    profilePhoto: 'https://your-photo-url.com/photo.jpg',
    websiteUrl: 'https://yourwebsite.com',
    
    social: {
        linkedin: 'https://linkedin.com/in/yourprofile',
        github: 'https://github.com/yourusername',
        twitter: 'https://x.com/yourhandle',
        instagram: 'https://instagram.com/yourhandle'
    },
    
    company: 'Your Company',
    title: 'Your Title'
};
```

### Profile Photo

For best results:
- Use a square image (400x400px minimum)
- Host on Unsplash, Imgur, or your own server
- Direct link to the image (not a webpage)

### Open Graph Tags

Update the meta tags in `index.html` to match your information:

```html
<meta property="og:title" content="Your Name | Digital Business Card">
<meta property="og:description" content="Your description here">
<meta property="og:image" content="https://your-image-url.jpg">
<meta property="og:url" content="https://yourwebsite.com">
```

### Theme Colors

Customize colors by editing the CSS variables in `style.css`:

```css
:root {
    --accent-primary: #2563eb;    /* Main accent color */
    --accent-secondary: #1d4ed8;  /* Darker accent */
    --gradient-start: #667eea;    /* Button gradient start */
    --gradient-end: #764ba2;      /* Button gradient end */
}
```

## Deployment

### GitHub Pages (Recommended)

1. Create a new repository on GitHub
2. Push the files to the repository
3. Go to **Settings** → **Pages**
4. Select **main** branch as source
5. Your card will be live at `https://username.github.io/repo-name`

### Other Static Hosts

This is a static site - it works with any hosting service:
- **Netlify** - Drag and drop the folder
- **Vercel** - Connect your GitHub repo
- **Cloudflare Pages** - Connect GitHub repo
- **Surge.sh** - Run `surge` in the folder

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome for Android)

## Accessibility

- Keyboard navigation support (Tab + Enter to flip card)
- ARIA labels for screen readers
- Reduced motion support
- Focus indicators for keyboard users

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Custom properties, 3D transforms, animations
- **Vanilla JavaScript** - ES6+, Clipboard API
- **QRCode.js** - QR code generation ([GitHub](https://github.com/davidshimjs/qrcodejs))
- **Inter Font** - Professional typography ([Google Fonts](https://fonts.google.com/specimen/Inter))

## License

MIT License - Feel free to use and modify for your personal business card.

---

## Support

If you found this useful, consider giving it a ⭐ on GitHub!
