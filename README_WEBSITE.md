# Website Setup Guide

## Project Structure

```
Neil's Website/
├── index.html              # Main website file
├── assets/
│   ├── css/
│   │   └── style.css      # Main stylesheet
│   ├── js/
│   │   └── main.js        # Main JavaScript file
│   ├── images/            # General images (logos, icons, etc.)
│   └── icons/             # Icon files
├── media/
│   └── projects/
│       ├── renovations/           # Renovation project images
│       ├── aluminium-shop-fitting/ # Shop fitting project images
│       ├── ballow-stairs/         # Stairs project images
│       ├── swimming-pools/        # Pool project images
│       └── interior-design/       # Interior design project images
└── README.md              # Documentation
```

## Adding Project Images

### Step 1: Organize Your Images
Place your project images in the appropriate folders:
- `media/projects/renovations/` - For renovation projects
- `media/projects/aluminium-shop-fitting/` - For shop fitting projects
- `media/projects/ballow-stairs/` - For stairs projects
- `media/projects/swimming-pools/` - For pool projects
- `media/projects/interior-design/` - For interior design projects

### Step 2: Image Naming Convention
Use descriptive names for your images:
- `renovation-kitchen-01.jpg`
- `shop-fitting-retail-01.jpg`
- `stairs-spiral-01.jpg`
- `pool-infinity-01.jpg`
- `interior-modern-01.jpg`

### Step 3: Image Requirements
- **Format**: JPG, PNG, or WebP
- **Recommended Size**: 1200px - 2000px width
- **Aspect Ratio**: 4:3 or 16:9 works best
- **File Size**: Optimize images (keep under 500KB when possible)

### Step 4: Adding Images to the Portfolio

#### Option A: Manual HTML (Simple)
Edit `index.html` and add portfolio items in the `portfolio-grid` div:

```html
<div class="portfolio-item" data-category="renovations" data-title="Kitchen Renovation" data-description="Modern kitchen transformation">
    <img src="media/projects/renovations/kitchen-01.jpg" alt="Kitchen Renovation" loading="lazy">
    <div class="portfolio-overlay">
        <h3>Kitchen Renovation</h3>
        <p>Modern kitchen transformation</p>
    </div>
</div>
```

#### Option B: JavaScript (Dynamic)
Add images programmatically using the utility functions in `main.js`:

```javascript
// In main.js or a separate script
const portfolioItems = [
    {
        image: 'media/projects/renovations/kitchen-01.jpg',
        title: 'Kitchen Renovation',
        description: 'Modern kitchen transformation',
        category: 'renovations'
    },
    {
        image: 'media/projects/aluminium-shop-fitting/retail-01.jpg',
        title: 'Retail Shop Fitting',
        description: 'Custom aluminium display units',
        category: 'aluminium'
    }
    // Add more items...
];

// Add items to portfolio
window.portfolioUtils.addPortfolioItems(portfolioItems);
```

## Customization

### Updating Contact Information
Edit the contact section in `index.html`:
- Replace `[Your Phone Number]`
- Replace `[Your Email Address]`
- Replace `[Your Business Address]`

### Changing Colors
Edit the CSS variables in `assets/css/style.css`:

```css
:root {
    --primary-color: #2563eb;      /* Main brand color */
    --primary-dark: #1e40af;        /* Darker shade */
    --accent-color: #f59e0b;        /* Accent color */
    /* ... other colors ... */
}
```

### Adding More Sections
You can add new sections by:
1. Adding HTML in `index.html`
2. Adding corresponding styles in `style.css`
3. Adding navigation links if needed

## Running the Website

### Local Development
1. Open `index.html` in a web browser
2. Or use a local server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (with http-server)
   npx http-server
   ```

### Deployment
The website is static and can be deployed to:
- GitHub Pages
- Netlify
- Vercel
- Any static hosting service

Simply upload all files to your hosting service.

## Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Portfolio gallery with filtering
- ✅ Image modal/lightbox
- ✅ Contact form (frontend ready)
- ✅ Modern, clean design
- ✅ SEO-friendly structure

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Next Steps

1. Add your project images to the `media/projects/` folders
2. Update contact information in `index.html`
3. Customize colors and branding in `style.css`
4. Add your company logo to `assets/images/`
5. Test the website on different devices
6. Deploy to your hosting service

## Notes

- The contact form currently shows an alert on submit. To make it functional, you'll need to:
  - Set up a backend service (e.g., Formspree, Netlify Forms, or your own server)
  - Update the form submission handler in `main.js`

- For better performance with many images, consider:
  - Using a CDN for images
  - Implementing lazy loading (already included)
  - Optimizing images before uploading
  - Using WebP format for better compression

