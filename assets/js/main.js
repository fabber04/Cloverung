// Hero Slideshow Functionality
let currentSlide = 0;
let slideshowInterval;

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.hero-slide');
    const indicators = document.querySelectorAll('.hero-indicator');
    const totalSlides = slides.length;
    
    if (totalSlides === 0) return;
    
    // Load images dynamically and set background
    slides.forEach((slide, index) => {
        const imagePath = slide.getAttribute('data-bg');
        if (imagePath) {
            const img = new Image();
            img.onload = function() {
                slide.style.backgroundImage = `url('${imagePath}')`;
                console.log(`Hero image ${index + 1} loaded successfully`);
            };
            img.onerror = function() {
                // Image failed to load, use fallback gradient
                slide.style.backgroundImage = 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)';
                console.error(`Hero image ${index + 1} (${imagePath}) failed to load, using fallback`);
            };
            // Set a timeout to ensure images load
            img.src = imagePath;
            
            // Force load check after a delay
            setTimeout(() => {
                if (!img.complete || img.naturalHeight === 0) {
                    console.warn(`Image ${index + 1} may not have loaded properly`);
                }
            }, 2000);
        }
    });
    
    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Add active class to current slide and indicator
        if (slides[index]) {
            slides[index].classList.add('active');
        }
        if (indicators[index]) {
            indicators[index].classList.add('active');
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }
    
    // Auto-advance slideshow every 5 seconds
    slideshowInterval = setInterval(nextSlide, 5000);
    
    // Pause slideshow on hover
    const heroSection = document.getElementById('home');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', () => {
            if (slideshowInterval) {
                clearInterval(slideshowInterval);
            }
        });
        
        heroSection.addEventListener('mouseleave', () => {
            slideshowInterval = setInterval(nextSlide, 5000);
        });
    }
    
    // Click on indicators to jump to specific slide
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            if (slideshowInterval) {
                clearInterval(slideshowInterval);
            }
            showSlide(index);
            slideshowInterval = setInterval(nextSlide, 5000);
        });
    });
    
    // Initialize first slide
    showSlide(0);
});

// Navigation functionality
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
function toggleMobileMenu() {
    const isActive = navMenu.classList.contains('active');
    navMenu.classList.toggle('active');
    mobileMenuToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (!isActive) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    mobileMenuToggle.classList.remove('active');
    document.body.style.overflow = '';
}

mobileMenuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleMobileMenu();
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('active') && 
        !navMenu.contains(e.target) && 
        !mobileMenuToggle.contains(e.target)) {
        closeMobileMenu();
    }
});

// Close mobile menu on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileMenu();
    }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (navLink) {
                navLink.classList.add('active');
            }
        }
    });
});

// Portfolio filter functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.getElementById('portfolioGrid');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filter = button.getAttribute('data-filter');
        filterPortfolio(filter);
    });
});

function filterPortfolio(filter) {
    const items = portfolioGrid.querySelectorAll('.portfolio-item');
    
    items.forEach(item => {
        if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.style.display = 'block';
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
            }, 10);
        } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.8)';
            setTimeout(() => {
                item.style.display = 'none';
            }, 300);
        }
    });
}

// Portfolio images configuration
const portfolioConfig = {
    'shop-fitting': {
        folder: 'shop-fitting',
        title: 'Shop Fitting Project',
        description: 'Professional shop fitting solution'
    },
    'aluminium': {
        folder: 'aluminium',
        title: 'Aluminium Works Project',
        description: 'Expert aluminium fabrication and installation'
    },
    'joinery': {
        folder: 'joinery',
        title: 'Joinery Project',
        description: 'Custom joinery and woodwork'
    },
    'renovations': {
        folder: 'renovations',
        title: 'Building Renovation Project',
        description: 'Complete building renovation and transformation'
    },
    'ceilings': {
        folder: 'ceilings',
        title: 'Ceiling Project',
        description: 'Professional ceiling installation'
    },
    'cupboards': {
        folder: 'cupboards',
        title: 'Built-in Cupboard Project',
        description: 'Custom built-in cupboard solution'
    },
    'kitchens': {
        folder: 'kitchens',
        title: 'Fitted Kitchen Project',
        description: 'Complete fitted kitchen design and installation'
    },
    'balustrades': {
        folder: 'balustrades',
        title: 'Balustrade Project',
        description: 'Expert balustrade installation'
    },
    'metal': {
        folder: 'metal',
        title: 'Metal Fabrication Project',
        description: 'Custom metal fabrication work'
    },
    'security': {
        folder: 'security',
        title: 'Security Wall Project',
        description: 'Professional security wall installation'
    },
    'interior': {
        folder: 'interior',
        title: 'Interior Finishing Project',
        description: 'Interior finishing and decoration'
    }
};

// Load portfolio images dynamically from project media directory
async function loadPortfolioImages() {
    const placeholder = portfolioGrid.querySelector('.portfolio-placeholder');
    const imageExtensions = ['.jpg', '.jpeg', '.png', '.webp', '.gif'];
    let loadedImages = 0;
    const projectMediaPath = 'project media /';
    
    // List of known images from the project media directory
    const knownImages = [
        '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpeg', '8.jpeg', '9.jpeg',
        '10.jpeg', '11.jpeg', '12.jpeg', '13.jpeg', '14.jpeg', '15.jpeg',
        '16.jpeg', '17.jpeg', '20.jpeg', '21.jpeg', '23.jpeg', '24.jpeg',
        '25.jpeg', '26.jpeg', '27.jpeg', '28.jpeg', '29.jpeg', '30.jpeg',
        '31.jpeg', '32.jpeg', '34.jpeg', '35.jpeg', '36.jpeg', '37.jpeg',
        '38.jpeg', 'f1.jpeg',
        'WhatsApp Image 2025-11-15 at 11.30.12.jpeg',
        'WhatsApp Image 2025-11-15 at 11.30.13.jpeg',
        'WhatsApp Image 2025-11-15 at 11.42.49.jpeg'
    ];
    
    // Get all categories except 'ceilings' for distribution
    const allCategories = Object.keys(portfolioConfig);
    const categoriesForDistribution = allCategories.filter(cat => cat !== 'ceilings');
    
    // First, load images from Ceilings directory
    const ceilingsPath = `${projectMediaPath}Ceilings /`;
    const ceilingsImages = ['1.jpeg', '2.jpeg', '3.jpeg', '4.jpeg', '5.jpeg', '6.jpeg', '7.jpeg'];
    
    ceilingsImages.forEach((imageName, index) => {
        const imagePath = `${ceilingsPath}${imageName}`;
        const img = new Image();
        
        img.onload = function() {
            const config = portfolioConfig['ceilings'] || portfolioConfig['renovations'];
            const portfolioItem = createPortfolioItem(
                imagePath,
                `${config.title} ${index + 1}`,
                config.description,
                'ceilings'
            );
            
            if (placeholder && placeholder.parentNode) {
                placeholder.parentNode.insertBefore(portfolioItem, placeholder);
            } else {
                portfolioGrid.appendChild(portfolioItem);
            }
            
            loadedImages++;
            
            if (loadedImages > 0 && placeholder && placeholder.parentNode) {
                placeholder.remove();
            }
        };
        
        img.onerror = function() {
            // Try alternative path (in case of escaped filename)
            if (imageName === '4.jpeg') {
                const altPath = `${ceilingsPath}4\\.jpeg`;
                const altImg = new Image();
                altImg.onload = function() {
                    const config = portfolioConfig['ceilings'] || portfolioConfig['renovations'];
                    const portfolioItem = createPortfolioItem(
                        altPath,
                        `${config.title} 4`,
                        config.description,
                        'ceilings'
                    );
                    
                    if (placeholder && placeholder.parentNode) {
                        placeholder.parentNode.insertBefore(portfolioItem, placeholder);
                    } else {
                        portfolioGrid.appendChild(portfolioItem);
                    }
                    
                    loadedImages++;
                    
                    if (loadedImages > 0 && placeholder && placeholder.parentNode) {
                        placeholder.remove();
                    }
                };
                altImg.src = altPath;
            }
        };
        
        img.src = imagePath;
    });
    
    // Try to load known images (excluding ceilings from distribution)
    knownImages.forEach((imageName, index) => {
        const imagePath = `${projectMediaPath}${imageName}`;
        const img = new Image();
        
        img.onload = function() {
            // Distribute across categories excluding 'ceilings'
            const categoryIndex = index % categoriesForDistribution.length;
            const category = categoriesForDistribution[categoryIndex] || 'renovations';
            
            const config = portfolioConfig[category] || portfolioConfig['renovations'];
            const portfolioItem = createPortfolioItem(
                imagePath,
                `${config.title} ${index + 1}`,
                config.description,
                category
            );
            
            // Insert before placeholder or append
            if (placeholder && placeholder.parentNode) {
                placeholder.parentNode.insertBefore(portfolioItem, placeholder);
            } else {
                portfolioGrid.appendChild(portfolioItem);
            }
            
            loadedImages++;
            
            // Remove placeholder if we have images
            if (loadedImages > 0 && placeholder && placeholder.parentNode) {
                placeholder.remove();
            }
        };
        
        img.onerror = function() {
            // Image doesn't exist or failed to load
            console.log(`Failed to load: ${imagePath}`);
        };
        
        img.src = imagePath;
    });
    
    // Also try numbered images (3-50) to catch any we might have missed (excluding ceilings)
    for (let i = 3; i <= 50; i++) {
        for (const ext of imageExtensions) {
            const imagePath = `${projectMediaPath}${i}${ext}`;
            
            // Skip if we already tried this image
            if (knownImages.includes(`${i}${ext}`)) continue;
            
            const img = new Image();
            
            img.onload = function() {
                // Distribute across categories excluding 'ceilings'
                const categoryIndex = i % categoriesForDistribution.length;
                const category = categoriesForDistribution[categoryIndex] || 'renovations';
                
                const config = portfolioConfig[category] || portfolioConfig['renovations'];
                const portfolioItem = createPortfolioItem(
                    imagePath,
                    `${config.title} ${i}`,
                    config.description,
                    category
                );
                
                if (placeholder && placeholder.parentNode) {
                    placeholder.parentNode.insertBefore(portfolioItem, placeholder);
                } else {
                    portfolioGrid.appendChild(portfolioItem);
                }
                
                loadedImages++;
                
                if (loadedImages > 0 && placeholder && placeholder.parentNode) {
                    placeholder.remove();
                }
            };
            
            img.onerror = function() {
                // Image doesn't exist, continue
            };
            
            img.src = imagePath;
        }
    }
    
    // Fallback: If no images found after a delay, show instructions
    setTimeout(() => {
        if (loadedImages === 0 && placeholder) {
            placeholder.innerHTML = `
                <h3 style="margin-bottom: 1rem; color: var(--text-dark);">No Images Found</h3>
                <p>Add your project images to the <code>project media /</code> directory</p>
                <p style="margin-top: 0.5rem;">Supported formats: JPG, PNG, WebP, GIF</p>
                <p style="margin-top: 0.5rem; font-size: 0.9rem;">Images will be automatically loaded and displayed</p>
            `;
        }
    }, 3000);
}

// Portfolio modal functionality
const modal = document.getElementById('portfolioModal');
const modalClose = document.getElementById('modalClose');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');

function openModal(imageSrc, title, description) {
    modalImage.src = imageSrc;
    modalTitle.textContent = title || '';
    modalDescription.textContent = description || '';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Add click handlers to portfolio items
document.addEventListener('click', (e) => {
    const portfolioItem = e.target.closest('.portfolio-item');
    if (portfolioItem) {
        const img = portfolioItem.querySelector('img');
        const title = portfolioItem.getAttribute('data-title') || 'Project';
        const description = portfolioItem.getAttribute('data-description') || '';
        if (img) {
            openModal(img.src, title, description);
        }
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        service: document.getElementById('service').value,
        message: document.getElementById('message').value
    };

    // Here you would typically send this to a server
    // For now, we'll just log it and show a success message
    console.log('Form submitted:', formData);
    
    // Show success message (you can customize this)
    alert('Thank you for your message! We will get back to you soon.');
    contactForm.reset();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadPortfolioImages();
    
    // Add fade-in animation to sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
});

// Helper function to create portfolio items
function createPortfolioItem(imageSrc, title, description, category) {
    const item = document.createElement('div');
    item.className = 'portfolio-item';
    item.setAttribute('data-category', category);
    item.setAttribute('data-title', title);
    item.setAttribute('data-description', description);
    
    item.innerHTML = `
        <img src="${imageSrc}" alt="${title}" loading="lazy">
        <div class="portfolio-overlay">
        </div>
    `;
    
    return item;
}

// Function to add portfolio items programmatically (for manual addition)
function addPortfolioItems(items) {
    const placeholder = portfolioGrid.querySelector('.portfolio-placeholder');
    if (placeholder && items.length > 0) {
        placeholder.remove();
    }
    
    items.forEach(item => {
        const portfolioItem = createPortfolioItem(
            item.image,
            item.title,
            item.description,
            item.category
        );
        portfolioGrid.appendChild(portfolioItem);
    });
}

// Export for use in other scripts if needed
window.portfolioUtils = {
    createPortfolioItem,
    addPortfolioItems,
    loadPortfolioImages
};

// WhatsApp Chat Button Functionality
const whatsappButton = document.getElementById('whatsappButton');
const whatsappChat = document.getElementById('whatsappChat');

if (whatsappButton) {
    // WhatsApp phone number (replace with your actual number)
    // Format: country code + number without + or spaces
    // Example: 1234567890 for +1 234 567 890
    const whatsappNumber = '263772967382'; // +263 772 967 382 
    
    // Pre-filled message
    const whatsappMessage = encodeURIComponent('Hello! I have a question about your services.');
    
    // WhatsApp URL
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    
    whatsappButton.addEventListener('click', () => {
        window.open(whatsappUrl, '_blank');
    });
    
    // Show tooltip on hover (desktop) or tap (mobile)
    let tooltipTimeout;
    whatsappChat.addEventListener('mouseenter', () => {
        clearTimeout(tooltipTimeout);
    });
    
    whatsappChat.addEventListener('mouseleave', () => {
        tooltipTimeout = setTimeout(() => {
            // Tooltip will hide via CSS
        }, 100);
    });
}
