// Main JavaScript code wrapped in an IIFE for encapsulation
(function() {
    'use strict';

    // Theme management
    const defaultTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const currentTheme = localStorage.getItem('theme') || defaultTheme;
    document.documentElement.setAttribute('data-theme', currentTheme);

    // Toast notification system
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        `;
        document.querySelector('.toast-container').appendChild(toast);
        
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    // Scroll progress indicator
    const progressBar = document.querySelector('.scroll-progress-bar');
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';
    });

    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Theme toggle
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = themeToggle.querySelector('i');

    function updateThemeIcon(theme) {
        themeIcon.className = theme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
    }

    updateThemeIcon(currentTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        showToast(`Switched to ${newTheme} theme`);
    });

    // Contact form handling
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(contactForm);
            
            // Here you would typically send the data to a server
            // For demo, we'll just show a success message
            showToast('Message sent successfully!', 'success');
            contactForm.reset();
        });
    }

    // Enhanced animations and page load
    window.addEventListener('load', () => {
        document.querySelector('.loading-screen').style.opacity = '0';
        setTimeout(() => {
            document.querySelector('.loading-screen').style.display = 'none';
        }, 500);
    });

    // Animate on page load
    document.addEventListener('DOMContentLoaded', function() {
            // Hero animation
            anime({
                targets: '.hero .fade-in',
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 1000,
                delay: 500,
                easing: 'easeOutExpo'
            });

            // Profile picture animation
            anime({
                targets: '.profile-pic',
                scale: [0.8, 1],
                opacity: [0, 1],
                duration: 800,
                delay: 300,
                easing: 'easeOutElastic(1, .6)'
            });

            // Navigation fade in
            anime({
                targets: 'nav',
                opacity: [0, 1],
                translateY: [-50, 0],
                duration: 800,
                easing: 'easeOutExpo'
            });
        });

        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    if (element.classList.contains('fade-in')) {
                        anime({
                            targets: element,
                            opacity: [0, 1],
                            translateY: [30, 0],
                            duration: 800,
                            easing: 'easeOutExpo'
                        });
                    }
                    
                    if (element.classList.contains('slide-in-left')) {
                        anime({
                            targets: element,
                            opacity: [0, 1],
                            translateX: [-50, 0],
                            duration: 800,
                            easing: 'easeOutExpo'
                        });
                    }
                    
                    if (element.classList.contains('slide-in-right')) {
                        anime({
                            targets: element,
                            opacity: [0, 1],
                            translateX: [50, 0],
                            duration: 800,
                            easing: 'easeOutExpo'
                        });
                    }
                    
                    if (element.classList.contains('scale-in')) {
                        anime({
                            targets: element,
                            opacity: [0, 1],
                            scale: [0.8, 1],
                            duration: 600,
                            delay: anime.stagger(100),
                            easing: 'easeOutElastic(1, .6)'
                        });
                    }
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe all animated elements
        document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
            observer.observe(el);
        });

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Debounce function for better performance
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

        // Add active class to navigation on scroll
        const handleScroll = debounce(() => {
            try {
                const sections = document.querySelectorAll('section[id]');
                const navLinks = document.querySelectorAll('.nav-links a');
                
                let current = '';
                sections.forEach(section => {
                    const sectionTop = section.getBoundingClientRect().top;
                    if (sectionTop <= 150) {
                        current = section.getAttribute('id');
                    }
                });

                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${current}`) {
                        link.classList.add('active');
                    }
                });
            } catch (error) {
                console.error('Error updating navigation:', error);
            }
        }, 100); // 100ms debounce

        window.addEventListener('scroll', handleScroll);

        // Floating animation for skill items
        anime({
            targets: '.skill-item',
            translateY: [0, -10, 0],
            duration: 2000,
            loop: true,
            delay: anime.stagger(200),
            easing: 'easeInOutSine'
        });

        // Project cards hover animation
        document.querySelectorAll('.project-card').forEach(card => {
            card.addEventListener('mouseenter', function() {
                anime({
                    targets: this.querySelector('h3'),
                    color: ['#00ffff', '#ff6b35'],
                    duration: 300,
                    easing: 'easeInOutQuad'
                });
            });
            
            card.addEventListener('mouseleave', function() {
                anime({
                    targets: this.querySelector('h3'),
                    color: ['#ff6b35', '#00ffff'],
                    duration: 300,
                    easing: 'easeInOutQuad'
                });
            });
        });

        // Background circuit animation
        anime({
            targets: '.circuit-lines::before',
            opacity: [0.03, 0.1, 0.03],
            duration: 4000,
            loop: true,
            easing: 'easeInOutSine'
        });

        // Typewriter effect for hero subtitle
        function typeWriter(element, text, speed = 100) {
            let i = 0;
            element.innerHTML = '';
            
            function type() {
                if (i < text.length) {
                    element.innerHTML += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            
            setTimeout(type, 1500); // Delay to start after main animation
        }

    // Initialize typewriter effect
    const subtitleElement = document.querySelector('.hero .subtitle');
    if (subtitleElement) {
        const subtitleText = subtitleElement.textContent || '';
        if (subtitleText.trim()) {
            typeWriter(subtitleElement, subtitleText, 80);
        }
    }        // Add pulse animation to CTA buttons
        anime({
            targets: '.cta-btn',
            scale: [1, 1.02, 1],
            duration: 2000,
            loop: true,
            delay: anime.stagger(200),
            easing: 'easeInOutSine'
        });

        // Mobile menu toggle (if you want to add mobile menu later)
        // Mobile menu functionality
        function toggleMobileMenu() {
            const navLinks = document.querySelector('.nav-links');
            const menuBtn = document.querySelector('.mobile-menu-toggle');
            const isOpen = navLinks.classList.toggle('mobile-open');
            
            // Animate hamburger to X
            menuBtn.classList.toggle('active');
            
            // Prevent scrolling when menu is open
            document.body.style.overflow = isOpen ? 'hidden' : '';
            
            // Close menu when clicking outside
            if (isOpen) {
                document.addEventListener('click', closeMenuOutside);
            } else {
                document.removeEventListener('click', closeMenuOutside);
            }
        }

        function closeMenuOutside(e) {
            const navLinks = document.querySelector('.nav-links');
            const menuBtn = document.querySelector('.mobile-menu-toggle');
            
            if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {
                toggleMobileMenu();
            }
        }

        // Initialize mobile menu
        const menuBtn = document.querySelector('.mobile-menu-toggle');
        if (menuBtn) {
            menuBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                toggleMobileMenu();
            });
        }

        // Close menu on navigation
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                if (document.querySelector('.nav-links.mobile-open')) {
                    toggleMobileMenu();
                }
            });
        });

        // Add some interactive particles (optional enhancement)
        function createParticle() {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = '#00ffff';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '999';
            particle.style.left = Math.random() * window.innerWidth + 'px';
            particle.style.top = window.innerHeight + 'px';
            
            document.body.appendChild(particle);
            
            anime({
                targets: particle,
                translateY: -window.innerHeight - 100,
                opacity: [0, 1, 0],
                duration: Math.random() * 3000 + 2000,
                easing: 'linear',
                complete: () => {
                    document.body.removeChild(particle);
                }
            });
        }

        // Create particles periodically with cleanup
        const particleInterval = setInterval(createParticle, 2000);
        
        // Cleanup interval on page unload
        window.addEventListener('unload', () => {
            clearInterval(particleInterval);
        });

        // Add loading animation and performance monitoring
        window.addEventListener('load', function() {
            // Check if the browser supports the Performance API
            if ('performance' in window) {
                // Log performance metrics
                const navigationTiming = performance.getEntriesByType('navigation')[0];
                const loadTime = navigationTiming.loadEventEnd - navigationTiming.navigationStart;
                console.log(`Page load time: ${loadTime}ms`);
            }

            // Fade in body
            anime({
                targets: 'body',
                opacity: [0, 1],
                duration: 500,
                easing: 'easeOutExpo'
            });

            // Clean up function for removing observers and event listeners
            window.addEventListener('unload', function() {
                observer.disconnect();
                window.removeEventListener('scroll', handleScroll);
                clearInterval(particleInterval);
            });
        });

        // Clean up function for removing observers and event listeners
        window.addEventListener('unload', function() {
            observer.disconnect();
            // Clean up any remaining particles
            document.querySelectorAll('.particle').forEach(el => el.remove());
        });
})();