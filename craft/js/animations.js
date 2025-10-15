document.addEventListener('DOMContentLoaded', function() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                } else {
                    entry.target.classList.add('fade-in-up');
                }
                animationObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    statNumbers.forEach(statNumber => {
        animationObserver.observe(statNumber);
    });
    
    const sectionTitles = document.querySelectorAll('section h2');
    sectionTitles.forEach(title => {
        animationObserver.observe(title);
    });
    
    const serviceCards = document.querySelectorAll('.service-card');
    serviceCards.forEach((card, index) => {
        card.style.animationDelay = `${0.2 * index}s`;
        animationObserver.observe(card);
    });
    
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.style.animationDelay = `${0.2 * index}s`;
        animationObserver.observe(member);
    });
    
    function animateCounter(el) {
        const target = parseInt(el.getAttribute('data-target'));
        let currentCount = 0;
        const duration = 2000;
        const frameRate = 30;
        const totalFrames = duration / 1000 * frameRate;
        const countIncrement = target / totalFrames;
        
        el.classList.add('counting');
        
        const counter = setInterval(() => {
            currentCount += countIncrement;
            
            if (currentCount >= target) {
                el.textContent = target;
                clearInterval(counter);
                el.classList.remove('counting');
            } else {
                el.textContent = Math.floor(currentCount);
            }
        }, 1000 / frameRate);
    }
    
    const shapes = document.querySelectorAll('.floating-shape');
    shapes.forEach((shape, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        const speed = 2 + index;
        
        animateShape(shape, direction, speed);
    });
    
    function animateShape(shape, direction, speed) {
        let position = 0;
        
        setInterval(() => {
            position += 0.1 * direction;
            const rotateValue = Math.sin(position) * 5;
            
            shape.style.transform = `translateY(${Math.sin(position) * 20}px) rotate(${rotateValue}deg)`;
        }, 50 * speed);
    }
});
