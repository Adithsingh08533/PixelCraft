document.addEventListener('DOMContentLoaded', function() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.testimonial-dots .dot');
    let currentSlide = 0;
    
    function showSlide(index) {
        testimonials.forEach(testimonial => {
            testimonial.style.opacity = '0';
            setTimeout(() => {
                testimonial.classList.remove('active');
                testimonial.style.display = 'none';
            }, 600);
        });
        
        dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        setTimeout(() => {
            testimonials[index].style.display = 'block';
            void testimonials[index].offsetWidth;
            testimonials[index].classList.add('active');
            testimonials[index].style.opacity = '1';
            dots[index].classList.add('active');
            currentSlide = index;
        }, 600);
    }
    
    testimonials[0].classList.add('active');
    testimonials[0].style.opacity = '1';
    testimonials[0].style.display = 'block';
    
    for (let i = 1; i < testimonials.length; i++) {
        testimonials[i].style.opacity = '0';
        testimonials[i].style.display = 'none';
        testimonials[i].classList.remove('active');
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            if (index !== currentSlide) {
                showSlide(index);
            }
        });
    });
    
    let interval = setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }, 5000);
    
    dots.forEach(dot => {
        dot.addEventListener('mouseenter', () => {
            clearInterval(interval);
        });
        
        dot.addEventListener('mouseleave', () => {
            interval = setInterval(() => {
                currentSlide = (currentSlide + 1) % testimonials.length;
                showSlide(currentSlide);
            }, 5000);
        });
    });
    
    testimonials.forEach(testimonial => {
        testimonial.addEventListener('mouseenter', () => {
            clearInterval(interval);
        });
        
        testimonial.addEventListener('mouseleave', () => {
            interval = setInterval(() => {
                currentSlide = (currentSlide + 1) % testimonials.length;
                showSlide(currentSlide);
            }, 5000);
        });
    });
    
    let touchStartX = 0;
    let touchEndX = 0;
    const slider = document.querySelector('.testimonials-slider');
    
    slider.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, false);
    
    slider.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, false);
    
    function handleSwipe() {
        if (touchStartX - touchEndX > 50) {
            currentSlide = (currentSlide + 1) % testimonials.length;
            showSlide(currentSlide);
        } else if (touchEndX - touchStartX > 50) {
            currentSlide = (currentSlide - 1 + testimonials.length) % testimonials.length;
            showSlide(currentSlide);
        }
    }
});
