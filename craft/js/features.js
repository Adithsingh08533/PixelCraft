document.addEventListener('DOMContentLoaded', function() {
    
    // Skills Animation with enhanced effects
    const skillBars = document.querySelectorAll('.skill-progress');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevel = entry.target.getAttribute('data-skill');
                
                // Add loading animation first
                entry.target.classList.add('loading');
                
                setTimeout(() => {
                    entry.target.classList.remove('loading');
                    entry.target.style.width = skillLevel + '%';
                    
                    // Animate the percentage counter
                    const percentageElement = entry.target.parentElement.nextElementSibling;
                    animateCounter(percentageElement, 0, parseInt(skillLevel), 2000, '%');
                }, 500);
                
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        skillsObserver.observe(bar);
    });
    
    // Enhanced Timeline Interaction
    const timelineItems = document.querySelectorAll('.timeline-item');
    let currentActiveTimeline = 0;
    
    timelineItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            timelineItems.forEach(i => i.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
            currentActiveTimeline = index;
        });
    });
    
    // Auto-advance timeline every 8 seconds
    setInterval(() => {
        timelineItems.forEach(i => i.classList.remove('active'));
        currentActiveTimeline = (currentActiveTimeline + 1) % timelineItems.length;
        timelineItems[currentActiveTimeline].classList.add('active');
    }, 8000);
    
    // Enhanced FAQ Accordion with smooth animations
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const toggle = item.querySelector('.faq-toggle');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items with smooth animation
            faqItems.forEach(faq => {
                if (faq !== item) {
                    faq.classList.remove('active');
                    const faqAnswer = faq.querySelector('.faq-answer');
                    const faqToggle = faq.querySelector('.faq-toggle');
                    faqAnswer.style.maxHeight = '0px';
                    faqToggle.textContent = '+';
                }
            });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 20 + 'px';
                toggle.textContent = '−';
                
                // Scroll into view if needed
                setTimeout(() => {
                    const rect = item.getBoundingClientRect();
                    if (rect.bottom > window.innerHeight) {
                        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }
                }, 300);
            } else {
                item.classList.remove('active');
                answer.style.maxHeight = '0px';
                toggle.textContent = '+';
            }
        });
    });
    
    // Enhanced Floating Action Button
    const floatingBtn = document.getElementById('floatingBtn');
    const fabMain = floatingBtn.querySelector('.fab-main');
    let fabTimeout;
    
    fabMain.addEventListener('click', function() {
        floatingBtn.classList.toggle('active');
        
        // Auto-close after 10 seconds
        if (floatingBtn.classList.contains('active')) {
            fabTimeout = setTimeout(() => {
                floatingBtn.classList.remove('active');
            }, 10000);
        } else {
            clearTimeout(fabTimeout);
        }
    });
    
    // Close FAB when clicking outside
    document.addEventListener('click', function(e) {
        if (!floatingBtn.contains(e.target)) {
            floatingBtn.classList.remove('active');
            clearTimeout(fabTimeout);
        }
    });
    
    // Enhanced scroll-based animations
    let lastScrollTop = 0;
    let scrollTimeout;
    
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        
        scrollTimeout = setTimeout(() => {
            let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Show/hide floating button with enhanced logic
            if (scrollTop > 500) {
                floatingBtn.classList.add('visible');
            } else {
                floatingBtn.classList.remove('visible');
                floatingBtn.classList.remove('active');
            }
            
            // Add parallax effect to hero section
            const hero = document.querySelector('.hero');
            if (hero && scrollTop < hero.offsetHeight) {
                const shapes = hero.querySelectorAll('.floating-shape');
                shapes.forEach((shape, index) => {
                    const speed = 0.5 + (index * 0.1);
                    shape.style.transform = `translateY(${scrollTop * speed}px)`;
                });
            }
            
            lastScrollTop = scrollTop;
        }, 10);
    });
    
    // Enhanced reveal animations for new sections
    const revealElements = document.querySelectorAll('.skills, .process, .faq');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Stagger child animations
                const children = entry.target.querySelectorAll('.skill-item, .timeline-item, .faq-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
                
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(element => {
        revealObserver.observe(element);
        
        // Initially hide child elements for stagger effect
        const children = element.querySelectorAll('.skill-item, .timeline-item, .faq-item');
        children.forEach(child => {
            child.style.opacity = '0';
            child.style.transform = 'translateY(30px)';
            child.style.transition = 'all 0.6s ease';
        });
    });
    
    // Enhanced counter animation function
    function animateCounter(element, start, end, duration, suffix = '') {
        if (!element) return;
        
        const range = end - start;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // Use easing function for smoother animation
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (range * easeOutQuart));
            
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = end + suffix;
            }
        }
        
        requestAnimationFrame(updateCounter);
    }
    
    // Enhanced form handling with better UX
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        const inputs = contactForm.querySelectorAll('input, textarea');
        
        // Add floating label effect
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
            });
            
            input.addEventListener('blur', function() {
                if (!this.value) {
                    this.parentElement.classList.remove('focused');
                }
            });
            
            // Check if already has value on load
            if (input.value) {
                input.parentElement.classList.add('focused');
            }
        });
        
        // Enhanced form validation
        inputs.forEach(input => {
            input.addEventListener('input', function() {
                if (this.checkValidity()) {
                    this.parentElement.classList.remove('error');
                    this.parentElement.classList.add('valid');
                } else {
                    this.parentElement.classList.remove('valid');
                }
            });
        });
    }
    
    // Add smooth hover effects to service cards
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Enhanced portfolio interactions
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.zIndex = '10';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
    
    // Add loading states for better UX
    function showLoading(element) {
        const loader = document.createElement('div');
        loader.className = 'loading-spinner';
        loader.innerHTML = '<div class="spinner"></div>';
        element.appendChild(loader);
    }
    
    function hideLoading(element) {
        const loader = element.querySelector('.loading-spinner');
        if (loader) {
            loader.remove();
        }
    }
    
    // Enhanced button interactions
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
    
    // Keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // ESC key closes FAB
        if (e.key === 'Escape') {
            floatingBtn.classList.remove('active');
        }
        
        // Arrow keys navigate timeline
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
            const direction = e.key === 'ArrowLeft' ? -1 : 1;
            const activeTimeline = document.querySelector('.timeline-item.active');
            if (activeTimeline) {
                timelineItems.forEach(i => i.classList.remove('active'));
                let newIndex = Array.from(timelineItems).indexOf(activeTimeline) + direction;
                newIndex = Math.max(0, Math.min(newIndex, timelineItems.length - 1));
                timelineItems[newIndex].classList.add('active');
                timelineItems[newIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    });
    
    // Performance optimization: Intersection Observer for all animations
    const performanceObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px'
    });
    
    // Observe all animatable elements
    document.querySelectorAll('.service-card, .team-member, .portfolio-item').forEach(el => {
        performanceObserver.observe(el);
    });
    
    console.log('Enhanced features loaded successfully! 🚀');
});

// CSS for ripple effect and additional animations
const additionalStyles = `
<style>
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.4);
    transform: scale(0);
    animation: ripple-animation 0.6s linear;
    pointer-events: none;
}

@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}

.loading-spinner {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    z-index: 1000;
}

.spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #667eea;
    border-radius: 50%;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
}

.animate {
    animation: slideInUp 0.6s ease forwards;
}

@keyframes slideInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form-group.focused label {
    transform: translateY(-20px) scale(0.8);
    color: #667eea;
}

.form-group.valid input,
.form-group.valid textarea {
    border-color: #28a745;
}

.form-group.error input,
.form-group.error textarea {
    border-color: #dc3545;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);