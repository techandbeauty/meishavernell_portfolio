// ============================================
// MAIN.JS - Global JavaScript for meishavernell.com
// ============================================

'use strict';

// ============================================
// NAVIGATION
// ============================================

// Navigation scroll effect
window.addEventListener('scroll', () => {
    const nav = document.getElementById('nav');
    if (nav) {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }
});

// Mobile navigation toggle
function toggleMobileNav() {
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    
    if (navLinks && navOverlay) {
        const isActive = navLinks.classList.contains('active');
        
        if (isActive) {
            navLinks.classList.remove('active');
            navOverlay.classList.remove('active');
            document.body.style.overflow = '';
        } else {
            navLinks.classList.add('active');
            navOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
}

// Close mobile navigation
function closeMobileNav() {
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    
    if (navLinks && navOverlay) {
        navLinks.classList.remove('active');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Initialize navigation
function initNav() {
    const navToggle = document.getElementById('navToggle');
    const navOverlay = document.getElementById('navOverlay');
    
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }
    
    if (navOverlay) {
        navOverlay.addEventListener('click', closeMobileNav);
    }
    
    // Do NOT add click handlers to nav links - let them navigate naturally
    // The browser will handle navigation, menu will close on page load
}

// Initialize navigation immediately (defer ensures DOM is ready)
initNav();

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll to element
function smoothScrollTo(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Debounce function for performance
function debounce(func, wait) {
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


// footer year
document.addEventListener('DOMContentLoaded', function () { document.querySelectorAll('[data-yr]').forEach(function (e) { e.textContent = new Date().getFullYear(); }); });

// ============================================
// FOOTER MEDIA: every page ends with a photo or video from Cloudinary
// Video: public id mv-feature-video.  Photo: mv-footer-photo, else mv-feature-photo, else a local photo.
// ============================================
(function () {
    'use strict';
    var f = document.querySelector('.site-footer');
    if (!f || f.closest('.finale')) return;
    var BASE = 'https://res.cloudinary.com/didqb05ko';
    var box = document.createElement('div');
    box.className = 'foot-media';
    var img = new Image();
    img.alt = 'Meisha Vernell';
    var chain = [BASE + '/image/upload/c_limit,w_1800,q_auto,f_auto/mv-footer-photo', BASE + '/image/upload/c_limit,w_1800,q_auto,f_auto/mv-feature-photo', 'photos/p1.jpg'];
    var i = 0;
    img.onerror = function () { if (++i < chain.length) img.src = chain[i]; };
    img.onload = function () { if (window.HS && HS.measure) HS.measure(); };
    img.src = chain[0];
    box.appendChild(img);
    var v = document.createElement('video');
    v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'metadata';
    v.setAttribute('aria-hidden', 'true');
    v.addEventListener('loadeddata', function () { v.classList.add('on'); v.play().catch(function () {}); });
    v.addEventListener('error', function () { v.remove(); });
    v.src = BASE + '/video/upload/q_auto,w_1280/mv-feature-video.mp4';
    box.appendChild(v);
    var panel = f.closest('.footer-panel');
    if (panel) { panel.classList.add('has-media'); panel.insertBefore(box, panel.firstChild); }
    else { box.classList.add('band'); f.parentNode.insertBefore(box, f); }
})();
