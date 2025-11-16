# Luxury Styling Updates

## What's New

The website has been updated with a luxurious, premium design featuring:

### Design Elements
- **Gold Accents**: Elegant gold (#d4af37) color scheme throughout
- **Premium Typography**: Playfair Display for headings, Inter for body text
- **Sophisticated Color Palette**: Dark backgrounds with cream/beige accents
- **Luxury Shadows**: Enhanced shadow effects for depth
- **Smooth Animations**: Refined transitions and hover effects
- **Elegant Borders**: Clean, sharp edges (no rounded corners for premium feel)

### Key Styling Features

1. **Hero Section**
   - Dark gradient background with gold accents
   - Gradient text effect on main title
   - Premium button styling with gold highlights

2. **Navigation**
   - Glass-morphism effect with backdrop blur
   - Gold underline on hover
   - Uppercase text for elegance

3. **Service Cards**
   - Gold top border on hover
   - Enhanced shadow effects
   - Smooth lift animations

4. **Portfolio Gallery**
   - Gold overlay effects
   - Premium image presentation
   - Elegant modal lightbox

5. **Typography**
   - Playfair Display for all headings (serif elegance)
   - Inter for body text (modern readability)
   - Proper letter spacing and line heights

## Adding Images

### Automatic Loading
The JavaScript automatically tries to find images in these patterns:
- `media/projects/[category]/1.jpg`, `2.jpg`, etc.
- `media/projects/[category]/image-1.jpg`
- `media/projects/[category]/[category]-1.jpg`
- Descriptive names like `kitchen.jpg`, `pool.jpg`, etc.

### Manual Addition
For more control, edit `assets/js/portfolio-images.js`:

```javascript
const portfolioImages = [
    {
        image: 'media/projects/renovations/your-image.jpg',
        title: 'Your Project Title',
        description: 'Project description',
        category: 'renovations' // or 'aluminium', 'stairs', 'pools', 'design'
    },
    // Add more items...
];
```

Then include it in `index.html` before `main.js`:
```html
<script src="assets/js/portfolio-images.js"></script>
<script src="assets/js/main.js"></script>
```

### Image Naming Tips
- Use descriptive names: `kitchen-renovation-01.jpg`
- Or numbered: `1.jpg`, `2.jpg`, `3.jpg`
- Supported formats: JPG, PNG, WebP, GIF
- Recommended size: 1200-2000px width
- Optimize for web (keep under 500KB)

## Color Palette

```css
Primary Dark: #1a1a1a (Almost black)
Gold Accent: #d4af37 (Luxury gold)
Gold Light: #f4e4bc (Light gold)
Gold Dark: #b8941e (Dark gold)
Background Cream: #faf9f7 (Warm cream)
Text Light: #6b6b6b (Soft gray)
```

## Customization

### Changing Colors
Edit the CSS variables in `assets/css/style.css`:

```css
:root {
    --accent-gold: #d4af37; /* Change gold color */
    --primary-color: #1a1a1a; /* Change dark color */
    /* ... other colors ... */
}
```

### Changing Fonts
The fonts are loaded from Google Fonts. To change:
1. Update the font link in `index.html`
2. Update font-family in `style.css`

## Responsive Design

The website is fully responsive with breakpoints at:
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 480px - 767px
- Small Mobile: < 480px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

All modern browsers with CSS Grid and Flexbox support.

