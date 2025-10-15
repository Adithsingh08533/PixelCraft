document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (!document.querySelector('.mobile-nav')) {
                const mobileNav = document.createElement('div');
                mobileNav.className = 'mobile-nav';
                mobileNav.innerHTML = navLinks.innerHTML;
                document.querySelector('.navbar').appendChild(mobileNav);
                
                const mobileNavLinks = mobileNav.querySelectorAll('a');
                mobileNavLinks.forEach(link => {
                    link.addEventListener('click', function() {
                        mobileMenuToggle.classList.remove('active');
                        mobileNav.classList.remove('active');
                    });
                });
            }
            
            const mobileNav = document.querySelector('.mobile-nav');
            mobileNav.classList.toggle('active');
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        });
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';
            
            setTimeout(() => {
                const formGroups = this.querySelectorAll('.form-group');
                formGroups.forEach(group => group.style.display = 'none');
                
                submitButton.style.display = 'none';
                
                const successMessage = document.createElement('div');
                successMessage.className = 'success-message';
                successMessage.innerHTML = `
                    <div class="success-icon">✓</div>
                    <h3>Message Sent Successfully!</h3>
                    <p>Thank you for contacting us. We'll get back to you shortly.</p>
                    <button class="btn-primary send-another">Send Another Message</button>
                `;
                
                this.appendChild(successMessage);
                
                const resetButton = successMessage.querySelector('.send-another');
                resetButton.addEventListener('click', function() {
                    contactForm.reset();
                    successMessage.remove();
                    formGroups.forEach(group => group.style.display = 'block');
                    submitButton.style.display = 'block';
                    submitButton.disabled = false;
                    submitButton.textContent = originalText;
                });
            }, 1500);
        });
    }
});
