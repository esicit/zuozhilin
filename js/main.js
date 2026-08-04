(function() {
    'use strict';
    const initLoadingScreen = () => {
        const loadingScreen = document.querySelector('.loading-screen');
        if (!loadingScreen) return;
        window.addEventListener('load', () => {
            setTimeout(() => {
                loadingScreen.classList.add('hidden');
                setTimeout(() => loadingScreen.remove(), 500);
            }, 800);
        });
    };
    const initHeaderScroll = () => {
        const header = document.querySelector('.site-header');
        if (!header) return;
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.pageYOffset > 50);
        }, { passive: true });
    };
    const initMobileMenu = () => {
        const menuToggle = document.querySelector('.menu-toggle');
        const navMenu = document.querySelector('.nav-menu');
        if (!menuToggle || !navMenu) return;
        menuToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', !isActive);
            const icon = menuToggle.querySelector('svg');
            if (icon) {
                icon.innerHTML = isActive
                    ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />'
                    : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />';
            }
        });
        navMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            });
        });
    };
    const initSmoothScroll = () => {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    e.preventDefault();
                    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            });
        });
    };
    const initCounters = () => {
        const counters = document.querySelectorAll('.counter[data-target]');
        if (!counters.length) return;
        const animateCounter = (counter) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const start = performance.now();
            const update = (currentTime) => {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.floor(target * eased).toLocaleString();
                if (progress < 1) requestAnimationFrame(update);
                else counter.textContent = target.toLocaleString();
            };
            requestAnimationFrame(update);
        };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        counters.forEach(counter => observer.observe(counter));
    };
    const initScrollReveal = () => {
        const elements = document.querySelectorAll('.reveal, .slide-reveal-left, .slide-reveal-right, .scale-reveal, .stagger, .animate-on-scroll');
        if (!elements.length) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in-view');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
        elements.forEach(el => observer.observe(el));
    };
    const initContactForm = () => {
        const form = document.querySelector('#contact-form');
        if (!form) return;
        const messageBox = form.querySelector('.form-message');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const name = formData.get('name')?.trim();
            const email = formData.get('email')?.trim();
            const subject = formData.get('subject')?.trim();
            const message = formData.get('message')?.trim();
            if (!name || !email || !subject || !message) {
                if (messageBox) { messageBox.textContent = 'Please fill in all required fields.'; messageBox.className = 'form-message error'; }
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                if (messageBox) { messageBox.textContent = 'Please enter a valid email address.'; messageBox.className = 'form-message error'; }
                return;
            }
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span class="loading-dots"><span></span><span></span><span></span></span>';
            setTimeout(() => {
                if (messageBox) { messageBox.textContent = 'Thank you for your message! We will get back to you within 24-48 hours.'; messageBox.className = 'form-message success'; }
                form.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
            }, 1500);
        });
    };
    const initNewsletter = () => {
        document.querySelectorAll('.newsletter-form').forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const input = form.querySelector('input[type="email"]');
                if (input && input.value) {
                    const button = form.querySelector('button');
                    const originalText = button.textContent;
                    button.textContent = 'Subscribed!';
                    input.value = '';
                    setTimeout(() => { button.textContent = originalText; }, 3000);
                }
            });
        });
    };
    const initBackToTop = () => {
        const button = document.querySelector('.back-to-top');
        if (!button) return;
        window.addEventListener('scroll', () => {
            button.classList.toggle('visible', window.pageYOffset > 500);
        }, { passive: true });
        button.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    };
    const initActiveNav = () => {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        document.querySelectorAll('.nav-menu a').forEach(link => {
            const linkPath = link.getAttribute('href');
            if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
                link.classList.add('active');
            }
        });
    };
    const init = () => {
        initLoadingScreen();
        initHeaderScroll();
        initMobileMenu();
        initSmoothScroll();
        initActiveNav();
        initCounters();
        initScrollReveal();
        initContactForm();
        initNewsletter();
        initBackToTop();
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
