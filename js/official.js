// ============================================
// ZAMZAM OFFICIAL - OPTIMIZED JAVASCRIPT
// Fast, Efficient & SEO Friendly
// ============================================

'use strict';

// ========== UTILITY FUNCTIONS ==========
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Debounce function for performance
const debounce = (func, delay = 250) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

// Throttle function for scroll events
const throttle = (func, delay = 100) => {
    let lastCall = 0;
    return (...args) => {
        const now = Date.now();
        if (now - lastCall >= delay) {
            lastCall = now;
            func(...args);
        }
    };
};

// ========== NAVIGATION ==========
const header = $('#header');
const mobileToggle = $('#mobileToggle');
const navMenu = $('#navMenu');
const navLinks = $$('.nav-link');

// Mobile menu toggle
mobileToggle?.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    const isExpanded = navMenu.classList.contains('active');
    mobileToggle.setAttribute('aria-expanded', isExpanded);
});

// Close mobile menu when clicking on nav link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileToggle?.classList.remove('active');
        navMenu?.classList.remove('active');
        mobileToggle?.setAttribute('aria-expanded', 'false');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-container') && navMenu?.classList.contains('active')) {
        mobileToggle?.classList.remove('active');
        navMenu?.classList.remove('active');
        mobileToggle?.setAttribute('aria-expanded', 'false');
    }
});

// Header scroll effect
const handleScroll = throttle(() => {
    if (window.pageYOffset > 50) {
        header?.classList.add('scrolled');
    } else {
        header?.classList.remove('scrolled');
    }
}, 100);

window.addEventListener('scroll', handleScroll);

// ========== SMOOTH SCROLLING ==========
$$('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = $(href);
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========== ACTIVE SECTION HIGHLIGHTING ==========
const sections = $$('section[id]');

const updateActiveLink = throttle(() => {
    const scrollY = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, 100);

window.addEventListener('scroll', updateActiveLink);

// ========== STATISTICS COUNTER ==========
const statNumbers = $$('.stat-number');
let counterAnimated = false;

const animateCounter = (element) => {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString('ar-SA');
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString('ar-SA') + '+';
        }
    };
    
    updateCounter();
};

const handleCounterAnimation = () => {
    if (counterAnimated) return;
    
    const statsSection = $('.stats-section');
    if (!statsSection) return;
    
    const rect = statsSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
    
    if (isVisible) {
        counterAnimated = true;
        statNumbers.forEach(stat => animateCounter(stat));
    }
};

window.addEventListener('scroll', throttle(handleCounterAnimation, 200));

// ========== INTERSECTION OBSERVER FOR ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            fadeInObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
$$('.about-card, .goal-card, .value-card, .product-card, .gallery-item').forEach(el => {
    fadeInObserver.observe(el);
});

// ========== LAZY LOADING IMAGES ==========
if ('loading' in HTMLImageElement.prototype) {
    // Browser supports native lazy loading
    $$('img[loading="lazy"]').forEach(img => {
        img.src = img.src;
    });
} else {
    // Fallback for browsers that don't support native lazy loading
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    $$('img[data-src]').forEach(img => imageObserver.observe(img));
}

// ========== CONTACT FORM HANDLING ==========
const contactForm = $('#contactForm');

contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    
    // Basic validation
    if (!data.name || !data.email || !data.message) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
        return;
    }
    
    // Simulate form submission (replace with actual API call)
    try {
        // Show loading state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>جاري الإرسال...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Success
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
        contactForm.reset();
        
        // Restore button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Log data (replace with actual API call in production)
        console.log('Form data:', data);
    } catch (error) {
        showNotification('حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.', 'error');
        console.error('Form submission error:', error);
    }
});

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existingNotification = $('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    const bgColor = type === 'success' ? '#28a745' : '#dc3545';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 12px;
        font-weight: 600;
        animation: slideInRight 0.4s ease;
        max-width: 90%;
        word-wrap: break-word;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 5000);
}

// Add notification animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    .fade-in {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(styleSheet);

// ========== BACK TO TOP BUTTON ==========
const backToTop = $('#backToTop');

const handleBackToTop = throttle(() => {
    if (window.pageYOffset > 300) {
        backToTop?.classList.add('show');
    } else {
        backToTop?.classList.remove('show');
    }
}, 100);

window.addEventListener('scroll', handleBackToTop);

backToTop?.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== VIDEO OPTIMIZATION ==========
const heroVideo = $('.hero-video');

if (heroVideo) {
    // Pause video when not in viewport (performance optimization)
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                heroVideo.play();
            } else {
                heroVideo.pause();
            }
        });
    }, { threshold: 0.25 });
    
    videoObserver.observe(heroVideo);
    
    // Reduce video quality on mobile for better performance
    if (window.innerWidth < 768) {
        heroVideo.style.transform = 'scale(1.2)';
    }
}

// ========== GALLERY LIGHTBOX ==========
const galleryItems = $$('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        const img = this.querySelector('img');
        const caption = this.querySelector('figcaption');
        
        if (!img) return;
        
        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="إغلاق">&times;</button>
                <img src="${img.src}" alt="${img.alt}">
                ${caption ? `<p>${caption.textContent}</p>` : ''}
            </div>
        `;
        
        lightbox.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.95);
            z-index: 10000;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 20px;
            animation: fadeIn 0.3s ease;
        `;
        
        const content = lightbox.querySelector('.lightbox-content');
        content.style.cssText = `
            position: relative;
            max-width: 1200px;
            width: 100%;
            text-align: center;
        `;
        
        const lightboxImg = lightbox.querySelector('img');
        lightboxImg.style.cssText = `
            max-width: 100%;
            max-height: 80vh;
            border-radius: 12px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        `;
        
        const lightboxText = lightbox.querySelector('p');
        if (lightboxText) {
            lightboxText.style.cssText = `
                color: white;
                font-size: 1.2rem;
                font-weight: 600;
                margin-top: 20px;
            `;
        }
        
        const closeBtn = lightbox.querySelector('.lightbox-close');
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            background: white;
            border: none;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            font-size: 2rem;
            cursor: pointer;
            line-height: 1;
            transition: all 0.3s ease;
        `;
        
        document.body.appendChild(lightbox);
        document.body.style.overflow = 'hidden';
        
        // Close lightbox
        const closeLightbox = () => {
            lightbox.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => {
                lightbox.remove();
                document.body.style.overflow = '';
            }, 300);
        };
        
        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        
        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape') {
                closeLightbox();
                document.removeEventListener('keydown', escHandler);
            }
        });
    });
});

// Add lightbox animations
const lightboxStyle = document.createElement('style');
lightboxStyle.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .lightbox-close:hover {
        transform: scale(1.1);
        background: #0066cc !important;
        color: white !important;
    }
`;
document.head.appendChild(lightboxStyle);

// ========== PERFORMANCE OPTIMIZATIONS ==========

// Defer non-critical scripts
window.addEventListener('load', () => {
    // Mark page as fully loaded
    document.body.classList.add('loaded');
    
    // Log page load time
    if (window.performance) {
        const perfData = window.performance.timing;
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
        console.log(`⚡ Page loaded in ${pageLoadTime}ms`);
    }
});

// Reduce motion for users who prefer it (Accessibility)
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.scrollBehavior = 'auto';
}

// ========== SERVICE WORKER FOR OFFLINE SUPPORT (Optional) ==========
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to enable service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// ========== CONSOLE MESSAGE ==========
console.log(
    '%c🌊 مرحباً بك في موقع شركة زمزم الرسمي 🌊',
    'color: #0066cc; font-size: 24px; font-weight: bold;'
);
console.log(
    '%cموقع احترافي متكامل مع SEO محسّن',
    'color: #00d4ff; font-size: 14px;'
);
console.log(
    '%c© 2024 Zamzam Company - All Rights Reserved',
    'color: #6c757d; font-size: 12px;'
);

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Zamzam Official Website Loaded Successfully!');
    
    // Initial calls
    updateActiveLink();
    handleBackToTop();
    handleCounterAnimation();
});