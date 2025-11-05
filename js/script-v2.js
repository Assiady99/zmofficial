// ============================================
// ZAMZAM V2 - PREMIUM JAVASCRIPT
// Ultra Modern & Sophisticated Interactions
// ============================================

// ========== PRELOADER ==========
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hide');
    }, 1500);
});

// ========== PARTICLES ANIMATION ==========
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 1}px;
            height: ${Math.random() * 4 + 1}px;
            background: rgba(212, 175, 55, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            top: ${Math.random() * 100}%;
            left: ${Math.random() * 100}%;
            animation: particle-float ${Math.random() * 10 + 10}s linear infinite;
            animation-delay: ${Math.random() * 5}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Add particle animation CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes particle-float {
        0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(styleSheet);

createParticles();

// ========== NAVIGATION FUNCTIONALITY ==========
const mainNav = document.getElementById('mainNav');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-item');

// Scroll effect for navbar
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        mainNav.classList.add('scrolled');
    } else {
        mainNav.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Mobile menu toggle
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close menu when clicking on nav item
navItems.forEach(item => {
    item.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-wrapper')) {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
    }
});

// ========== SMOOTH SCROLLING ==========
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

// ========== ACTIVE NAV LINK ON SCROLL ==========
const sections = document.querySelectorAll('section[id]');

function updateActiveLink() {
    const scrollPosition = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${sectionId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ========== STATISTICS COUNTER ANIMATION ==========
const statValues = document.querySelectorAll('.stat-value');
let counterActivated = false;

function animateCounters() {
    if (counterActivated) return;
    
    const statsSection = document.querySelector('.stats-section');
    if (!statsSection) return;
    
    const statsSectionTop = statsSection.offsetTop;
    const scrollPosition = window.pageYOffset + window.innerHeight;
    
    if (scrollPosition >= statsSectionTop + 100) {
        counterActivated = true;
        
        statValues.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    stat.textContent = Math.floor(current).toLocaleString('ar-SA');
                    requestAnimationFrame(updateCounter);
                } else {
                    stat.textContent = target.toLocaleString('ar-SA') + '+';
                }
            };
            
            updateCounter();
        });
    }
}

window.addEventListener('scroll', animateCounters);

// ========== ANIMATE ON SCROLL (AOS) ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

document.querySelectorAll('[data-aos]').forEach(element => {
    observer.observe(element);
});

// ========== CONTACT FORM HANDLING ==========
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Show success notification
        showNotification('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت.', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Log data (in production, send to server)
        console.log('Form Data:', data);
    });
}

// ========== NOTIFICATION SYSTEM ==========
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
    const bgColor = type === 'success' 
        ? 'linear-gradient(135deg, #ffd700 0%, #d4af37 100%)' 
        : 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${bgColor};
        color: #0a1628;
        padding: 20px 30px;
        border-radius: 50px;
        box-shadow: 0 10px 40px rgba(212, 175, 55, 0.4);
        z-index: 99999;
        display: flex;
        align-items: center;
        gap: 15px;
        font-weight: 700;
        animation: slide-in-right 0.5s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slide-out-right 0.5s ease';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 4000);
}

// Add notification animations
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slide-in-right {
        from {
            transform: translateX(500px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slide-out-right {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(500px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(notificationStyle);

// ========== BACK TO TOP BUTTON ==========
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== FORM INPUT ANIMATIONS ==========
const inputGroups = document.querySelectorAll('.input-group input, .input-group textarea');

inputGroups.forEach(input => {
    input.addEventListener('focus', function() {
        this.parentElement.classList.add('focused');
    });
    
    input.addEventListener('blur', function() {
        if (this.value === '') {
            this.parentElement.classList.remove('focused');
        }
    });
});

// ========== PARALLAX EFFECT ==========
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Hero shapes parallax
    const shapes = document.querySelectorAll('.shape');
    shapes.forEach((shape, index) => {
        const speed = 0.1 + (index * 0.05);
        shape.style.transform = `translate(0, ${scrolled * speed}px)`;
    });
    
    // Orbit items parallax
    const orbitItems = document.querySelectorAll('.orbit-item');
    orbitItems.forEach((item, index) => {
        const speed = 0.05 + (index * 0.02);
        item.style.transform = `translateX(-50%) translateY(${scrolled * speed}px)`;
    });
});

// ========== CURSOR FOLLOWER EFFECT ==========
let cursorDot = null;
let cursorOutline = null;

function initCustomCursor() {
    if (window.innerWidth <= 992) return;
    
    cursorDot = document.createElement('div');
    cursorDot.style.cssText = `
        width: 8px;
        height: 8px;
        background: linear-gradient(135deg, #ffd700, #d4af37);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 99999;
        transition: transform 0.2s ease;
    `;
    
    cursorOutline = document.createElement('div');
    cursorOutline.style.cssText = `
        width: 40px;
        height: 40px;
        border: 2px solid rgba(212, 175, 55, 0.5);
        border-radius: 50%;
        position: fixed;
        pointer-events: none;
        z-index: 99998;
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(cursorDot);
    document.body.appendChild(cursorOutline);
    
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.left = e.clientX + 'px';
        cursorDot.style.top = e.clientY + 'px';
        
        setTimeout(() => {
            cursorOutline.style.left = (e.clientX - 20) + 'px';
            cursorOutline.style.top = (e.clientY - 20) + 'px';
        }, 100);
    });
    
    // Scale up on hover over clickable elements
    const clickables = document.querySelectorAll('a, button, .btn-primary, .btn-secondary, input, textarea, .goal-card, .product-box, .value-item');
    
    clickables.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorDot.style.transform = 'scale(2)';
            cursorOutline.style.transform = 'scale(1.5)';
        });
        
        element.addEventListener('mouseleave', () => {
            cursorDot.style.transform = 'scale(1)';
            cursorOutline.style.transform = 'scale(1)';
        });
    });
}

initCustomCursor();

// ========== CARD TILT EFFECT ==========
const cards = document.querySelectorAll('.goal-card, .product-box, .vm-box');

cards.forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = '';
    });
});

// ========== SCROLL PROGRESS BAR ==========
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, #ffd700, #d4af37);
        z-index: 99999;
        transition: width 0.2s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

createScrollProgress();

// ========== HERO TITLE ANIMATION ==========
const heroLines = document.querySelectorAll('.hero-title .line');
heroLines.forEach((line, index) => {
    setTimeout(() => {
        line.style.opacity = '1';
        line.style.transform = 'translateY(0)';
    }, 200 * (index + 1));
});

// ========== LAZY LOADING IMAGES ==========
const lazyImages = document.querySelectorAll('img[data-src]');

const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
});

lazyImages.forEach(img => imageObserver.observe(img));

// ========== REVEAL ON SCROLL ==========
function revealElements() {
    const reveals = document.querySelectorAll('.goal-card, .product-box, .value-item, .vm-box');
    
    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const revealPoint = 150;
        
        if (elementTop < windowHeight - revealPoint) {
            element.classList.add('revealed');
        }
    });
}

window.addEventListener('scroll', revealElements);
revealElements();

// ========== TYPING EFFECT ==========
function typeText(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ========== FLOATING ANIMATION FOR ORBIT ITEMS ==========
const orbitItems = document.querySelectorAll('.orbit-item');
orbitItems.forEach((item, index) => {
    setInterval(() => {
        item.style.transform += ` translateY(${Math.sin(Date.now() / 1000 + index) * 5}px)`;
    }, 50);
});

// ========== CONSOLE WELCOME MESSAGE ==========
console.log('%c🌊 مرحباً بك في موقع شركة زمزم - النسخة الفخمة! 🌊', 
    'color: #ffd700; font-size: 24px; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);');
console.log('%cتم تطوير هذا الموقع بتصميم فخم وعصري باستخدام HTML5, CSS3, JavaScript', 
    'color: #d4af37; font-size: 14px;');
console.log('%c© 2024 Zamzam Company - Premium Design', 
    'color: #0a1628; font-size: 12px;');

// ========== EASTER EGG ==========
let logoClickCount = 0;
const logoContainer = document.querySelector('.logo-container');

logoContainer.addEventListener('click', () => {
    logoClickCount++;
    if (logoClickCount === 7) {
        showNotification('🎉 تهانينا! لقد وجدت المفاجأة السرية! 🎉', 'success');
        
        // Add rainbow effect
        logoContainer.style.animation = 'rainbow-rotate 2s linear infinite';
        
        setTimeout(() => {
            logoContainer.style.animation = '';
            logoClickCount = 0;
        }, 5000);
    }
});

// Add rainbow animation
const rainbowStyle = document.createElement('style');
rainbowStyle.textContent = `
    @keyframes rainbow-rotate {
        0% { filter: hue-rotate(0deg); }
        100% { filter: hue-rotate(360deg); }
    }
`;
document.head.appendChild(rainbowStyle);

// ========== PERFORMANCE OPTIMIZATION ==========
// Debounce function
function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function
function throttle(func, delay = 100) {
    let lastCall = 0;
    return function(...args) {
        const now = new Date().getTime();
        if (now - lastCall < delay) {
            return;
        }
        lastCall = now;
        return func(...args);
    };
}

// Apply optimizations
window.addEventListener('scroll', debounce(() => {
    // Optimized scroll handlers
}, 10));

// ========== RESPONSIVE MENU ADJUSTMENTS ==========
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// ========== INITIALIZE ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Zamzam V2 Website Loaded Successfully!');
    
    // Trigger initial animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
    
    // Update active link on load
    updateActiveLink();
    
    // Initial reveal check
    revealElements();
});

// ========== SMOOTH HASH NAVIGATION ==========
if (window.location.hash) {
    setTimeout(() => {
        const target = document.querySelector(window.location.hash);
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    }, 500);
}