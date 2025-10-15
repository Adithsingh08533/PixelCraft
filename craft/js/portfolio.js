document.addEventListener('DOMContentLoaded', function() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            const filterValue = button.getAttribute('data-filter');
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                item.classList.add('filtering');
                setTimeout(() => {
                    if (filterValue === 'all' || filterValue === category) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.classList.remove('filtering');
                        }, 10);
                    } else {
                        item.style.display = 'none';
                    }
                }, 300);
            });
        });
    });
    
    portfolioItems.forEach(item => {
        item.addEventListener('click', function() {
            const projectTitle = this.querySelector('h4').textContent;
            const projectDesc = this.querySelector('p').textContent;
            const projectCategory = this.getAttribute('data-category');
            console.log(`Project clicked: ${projectTitle} - ${projectDesc} (${projectCategory})`);
        });
    });
    
    function showProjectDetails(title, desc, category) {
        const modal = document.createElement('div');
        modal.className = 'portfolio-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${title}</h2>
                <span class="category">${category}</span>
                <div class="project-image ${category}-project">
                    <div class="placeholder-image">${title}</div>
                </div>
                <p>${desc}</p>
                <div class="project-details">
                    <div class="detail-item">
                        <h4>Client</h4>
                        <p>Example Client Ltd.</p>
                    </div>
                    <div class="detail-item">
                        <h4>Duration</h4>
                        <p>4 weeks</p>
                    </div>
                    <div class="detail-item">
                        <h4>Technologies</h4>
                        <p>HTML5, CSS3, JavaScript, React</p>
                    </div>
                </div>
                <a href="#" class="btn-primary">Visit Live Project</a>
            </div>
        `;
        document.body.appendChild(modal);
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
        const closeButton = modal.querySelector('.close-modal');
        closeButton.addEventListener('click', () => {
            modal.classList.remove('active');
            setTimeout(() => {
                modal.remove();
            }, 300);
        });
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                setTimeout(() => {
                    modal.remove();
                }, 300);
            }
        });
    }
});
