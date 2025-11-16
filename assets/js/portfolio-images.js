/**
 * Portfolio Images Configuration
 * 
 * To manually add portfolio images, uncomment and modify the items array below,
 * then include this file in index.html before main.js
 * 
 * Example:
 * <script src="assets/js/portfolio-images.js"></script>
 * <script src="assets/js/main.js"></script>
 */

const portfolioImages = [
    // Renovations
    // {
    //     image: 'media/projects/renovations/kitchen-renovation-01.jpg',
    //     title: 'Luxury Kitchen Renovation',
    //     description: 'Complete kitchen transformation with premium finishes',
    //     category: 'renovations'
    // },
    
    // Aluminium Shop Fitting
    // {
    //     image: 'media/projects/aluminium-shop-fitting/retail-store-01.jpg',
    //     title: 'Modern Retail Store',
    //     description: 'Custom aluminium shop fitting for retail space',
    //     category: 'aluminium'
    // },
    
    // Ballow Stairs
    // {
    //     image: 'media/projects/ballow-stairs/spiral-staircase-01.jpg',
    //     title: 'Elegant Spiral Staircase',
    //     description: 'Custom designed spiral staircase with glass balustrade',
    //     category: 'stairs'
    // },
    
    // Swimming Pools
    // {
    //     image: 'media/projects/swimming-pools/infinity-pool-01.jpg',
    //     title: 'Infinity Pool Design',
    //     description: 'Luxury infinity pool with stunning views',
    //     category: 'pools'
    // },
    
    // Interior Design
    // {
    //     image: 'media/projects/interior-design/modern-living-01.jpg',
    //     title: 'Modern Living Space',
    //     description: 'Sophisticated interior design transformation',
    //     category: 'design'
    // },
];

// Auto-load images when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (portfolioImages.length > 0 && window.portfolioUtils) {
            window.portfolioUtils.addPortfolioItems(portfolioImages);
        }
    });
} else {
    if (portfolioImages.length > 0 && window.portfolioUtils) {
        window.portfolioUtils.addPortfolioItems(portfolioImages);
    }
}

