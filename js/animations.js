(function() {
    'use strict';
    class ParticleSystem {
        constructor(container, options = {}) {
            this.container = container;
            this.options = { count: 30, color: 'rgba(0, 240, 255, 0.4)', size: 2, duration: 20, ...options };
            this.particles = [];
            this.init();
        }
        init() {
            for (let i = 0; i < this.options.count; i++) this.createParticle();
        }
        createParticle() {
            const particle = document.createElement('div');
            particle.className = 'particle';
            const startX = Math.random() * 100;
            const size = this.options.size + Math.random() * 2;
            const duration = this.options.duration + Math.random() * 10;
            const delay = Math.random() * this.options.duration;
            particle.style.cssText = `left: ${startX}%; bottom: -10px; width: ${size}px; height: ${size}px; background: ${this.options.color}; box-shadow: 0 0 ${size * 2}px ${this.options.color}; animation-duration: ${duration}s; animation-delay: -${delay}s;`;
            this.container.appendChild(particle);
            this.particles.push(particle);
        }
    }
    class TypingEffect {
        constructor(element, options = {}) {
            this.element = element;
            this.text = element.getAttribute('data-typed') || element.textContent;
            this.options = { speed: 80, cursor: true, ...options };
            this.index = 0;
            this.init();
        }
        init() {
            if (this.options.cursor) {
                this.cursor = document.createElement('span');
                this.cursor.className = 'cursor-blinker';
                this.element.parentNode.insertBefore(this.cursor, this.element.nextSibling);
            }
            setTimeout(() => this.type(), 0);
        }
        type() {
            if (this.index < this.text.length) {
                this.element.textContent = this.text.substring(0, this.index + 1);
                this.index++;
                setTimeout(() => this.type(), this.options.speed);
            }
        }
    }
    class CursorGlow {
        constructor() {
            this.cursor = document.createElement('div');
            this.cursor.className = 'cursor-trail';
            document.body.appendChild(this.cursor);
            this.mouseX = 0; this.mouseY = 0; this.cursorX = 0; this.cursorY = 0;
            document.addEventListener('mousemove', (e) => { this.mouseX = e.clientX; this.mouseY = e.clientY; });
            this.animate();
        }
        animate() {
            this.cursorX += (this.mouseX - this.cursorX) * 0.15;
            this.cursorY += (this.mouseY - this.cursorY) * 0.15;
            this.cursor.style.left = this.cursorX + 'px';
            this.cursor.style.top = this.cursorY + 'px';
            requestAnimationFrame(() => this.animate());
        }
    }
    const init = () => {
        const particleContainer = document.querySelector('.particles-container');
        if (particleContainer) new ParticleSystem(particleContainer);
        document.querySelectorAll('[data-typed]').forEach(el => new TypingEffect(el));
        if (!('ontouchstart' in window)) new CursorGlow();
        const updateTime = () => {
            const now = new Date();
            const utcTime = now.toUTCString().split(' ')[4];
            document.querySelectorAll('[data-live-time]').forEach(el => { el.textContent = utcTime + ' UTC'; });
        };
        updateTime();
        setInterval(updateTime, 1000);
        document.querySelectorAll('[data-cursor-follow]').forEach(el => {
            document.addEventListener('mousemove', (e) => {
                const speed = parseFloat(el.getAttribute('data-cursor-follow')) || 0.1;
                const rect = el.getBoundingClientRect();
                el.style.transform = `translate(${(e.clientX - rect.left - rect.width/2) * speed}px, ${(e.clientY - rect.top - rect.height/2) * speed}px)`;
            });
        });
    };
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
