// =========================================
// Risasweet Landing Page - Interactive Features
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    // Navigation scroll effect
    initScrollNavigation();
    
    // Smooth scroll for anchor links
    initSmoothScroll();
    
    // Intersection Observer for animations
    initScrollAnimations();
    
    // Contact form handling
    initContactForm();
    
    // Menu card interactions
    initMenuCards();
});

// =========================================
// Navigation Scroll Effect
// =========================================
function initScrollNavigation() {
    const nav = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// =========================================
// Smooth Scroll for Navigation Links
// =========================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const navHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =========================================
// Scroll Animations with Intersection Observer
// =========================================
function initScrollAnimations() {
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
    
    // Observe menu cards
    const menuCards = document.querySelectorAll('.menu-card');
    menuCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });
    
    // Observe feature items
    const features = document.querySelectorAll('.feature-item');
    features.forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateX(-30px)';
        feature.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(feature);
    });
    
    // Observe stats
    const stats = document.querySelectorAll('.stat');
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'scale(0.9)';
        stat.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(stat);
    });
}

// =========================================
// Contact Form Handling
// =========================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Show success message (in a real app, this would send data to a server)
        showFormFeedback('success', 'ขอบคุณสำหรับข้อความของคุณ! เราจะติดต่อกลับโดยเร็วที่สุด 💝');
        
        // Reset form
        form.reset();
        
        // In a real application, you would send this data to your backend
        console.log('Form submitted:', { name, email, message });
    });
}

function showFormFeedback(type, message) {
    // Remove existing feedback if any
    const existingFeedback = document.querySelector('.form-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    // Create feedback element
    const feedback = document.createElement('div');
    feedback.className = `form-feedback ${type}`;
    feedback.style.cssText = `
        padding: 1rem 1.5rem;
        margin-top: 1rem;
        border-radius: 12px;
        background-color: ${type === 'success' ? '#D5C4A1' : '#f8d7da'};
        color: ${type === 'success' ? '#4A4238' : '#721c24'};
        font-weight: 500;
        text-align: center;
        animation: fadeInUp 0.5s ease;
    `;
    feedback.textContent = message;
    
    // Insert after form
    const form = document.getElementById('contactForm');
    form.appendChild(feedback);
    
    // Remove after 5 seconds
    setTimeout(() => {
        feedback.style.opacity = '0';
        feedback.style.transform = 'translateY(-10px)';
        feedback.style.transition = 'all 0.3s ease';
        setTimeout(() => feedback.remove(), 300);
    }, 5000);
}

// =========================================
// Menu Card Interactions
// =========================================
function initMenuCards() {
    const menuButtons = document.querySelectorAll('.menu-btn');
    
    menuButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const card = this.closest('.menu-card');
            const menuName = card.querySelector('.menu-name').textContent;
            
            // Add ripple effect
            createRipple(e, this);
            
            // Show order message (in a real app, this would open an order modal or redirect)
            setTimeout(() => {
                showOrderConfirmation(menuName);
            }, 300);
        });
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
    `;
    
    // Add ripple animation to CSS if not exists
    if (!document.querySelector('#ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

function showOrderConfirmation(menuName) {
    // Create overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(74, 66, 56, 0.8);
        backdrop-filter: blur(5px);
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        animation: fadeIn 0.3s ease;
    `;
    
    // Create modal
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: white;
        padding: 2.5rem;
        border-radius: 20px;
        max-width: 400px;
        text-align: center;
        box-shadow: 0 8px 32px rgba(166, 124, 82, 0.16);
        animation: fadeInUp 0.5s ease;
    `;
    
    modal.innerHTML = `
        <div style="font-size: 3rem; margin-bottom: 1rem;">🍰</div>
        <h3 style="font-family: 'Playfair Display', serif; font-size: 1.75rem; color: #8B6F47; margin-bottom: 1rem;">
            เพิ่มลงตะกร้าแล้ว!
        </h3>
        <p style="color: #8B7E74; margin-bottom: 1.5rem;">
            ${menuName}<br>
            <small>กรุณาติดต่อเราเพื่อยืนยันคำสั่งซื้อ</small>
        </p>
        <button id="closeModal" style="
            background: #A67C52;
            color: white;
            border: none;
            padding: 0.875rem 2rem;
            border-radius: 50px;
            font-weight: 500;
            cursor: pointer;
            font-family: 'Prompt', sans-serif;
            font-size: 1rem;
            transition: all 0.3s ease;
        ">
            ปิด
        </button>
    `;
    
    overlay.appendChild(modal);
    document.body.appendChild(overlay);
    
    // Close modal
    const closeBtn = modal.querySelector('#closeModal');
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#8B6F47';
        this.style.transform = 'scale(1.05)';
    });
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = '#A67C52';
        this.style.transform = 'scale(1)';
    });
    closeBtn.addEventListener('click', () => {
        overlay.style.opacity = '0';
        setTimeout(() => overlay.remove(), 300);
    });
    
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.style.opacity = '0';
            setTimeout(() => overlay.remove(), 300);
        }
    });
}

// =========================================
// Parallax Effect on Hero Image
// =========================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroImage = document.querySelector('.hero-image');
    
    if (heroImage && scrolled < window.innerHeight) {
        heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// =========================================
// Add hover sound effects (optional)
// =========================================
function addHoverEffects() {
    const buttons = document.querySelectorAll('.btn, .menu-btn, .social-link');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
}

addHoverEffects();
