// SmartFusion Portfolio JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // Portfolio filtering functionality
    const filterButtons = document.querySelectorAll('.filter-buttons .btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Portfolio card hover effects
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    portfolioCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 25px rgba(0, 0, 0, 0.08)';
        });
    });
    
    // Portfolio overlay animations
    const portfolioImages = document.querySelectorAll('.portfolio-image');
    portfolioImages.forEach(image => {
        image.addEventListener('mouseenter', function() {
            const overlay = this.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
                overlay.style.transform = 'translateY(0)';
            }
        });
        
        image.addEventListener('mouseleave', function() {
            const overlay = this.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                overlay.style.transform = 'translateY(20px)';
            }
        });
    });
    
    // Smooth scrolling for portfolio actions
    const portfolioActions = document.querySelectorAll('.portfolio-actions a');
    portfolioActions.forEach(action => {
        action.addEventListener('click', function(e) {
            if (this.getAttribute('data-bs-toggle') === 'modal') {
                e.preventDefault();
                const modalId = this.getAttribute('data-bs-target');
                const modal = document.querySelector(modalId);
                if (modal) {
                    const bsModal = new bootstrap.Modal(modal);
                    bsModal.show();
                }
            }
        });
    });
    
    // Portfolio modal enhancements
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.addEventListener('shown.bs.modal', function() {
            // Add animation to modal content
            const modalBody = this.querySelector('.modal-body');
            if (modalBody) {
                modalBody.style.opacity = '0';
                modalBody.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    modalBody.style.transition = 'all 0.3s ease';
                    modalBody.style.opacity = '1';
                    modalBody.style.transform = 'translateY(0)';
                }, 100);
            }
        });
    });
    
    // Portfolio search functionality (if search input exists)
    const searchInput = document.querySelector('#portfolioSearch');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            portfolioItems.forEach(item => {
                const title = item.querySelector('h5').textContent.toLowerCase();
                const description = item.querySelector('p').textContent.toLowerCase();
                const tags = Array.from(item.querySelectorAll('.tag')).map(tag => tag.textContent.toLowerCase());
                
                if (title.includes(searchTerm) || 
                    description.includes(searchTerm) || 
                    tags.some(tag => tag.includes(searchTerm))) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    }
    
    // Portfolio lazy loading (if images are added later)
    const portfolioImagesWithSrc = document.querySelectorAll('.portfolio-image img[data-src]');
    if (portfolioImagesWithSrc.length > 0) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        portfolioImagesWithSrc.forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Portfolio statistics counter animation
    const counters = document.querySelectorAll('.counter');
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                counterObserver.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
    
    // Counter animation function
    function animateCounter(element, target) {
        let start = 0;
        const increment = target / (2000 / 16); // 2 seconds duration
        
        function updateCounter() {
            start += increment;
            if (start < target) {
                element.textContent = Math.floor(start);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        }
        
        updateCounter();
    }
    
    // Portfolio tag interactions
    const portfolioTags = document.querySelectorAll('.tag');
    portfolioTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagText = this.textContent.toLowerCase();
            
            // Filter by tag
            portfolioItems.forEach(item => {
                const itemTags = Array.from(item.querySelectorAll('.tag')).map(t => t.textContent.toLowerCase());
                
                if (itemTags.includes(tagText)) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeInUp 0.6s ease-out';
                } else {
                    item.style.display = 'none';
                }
            });
            
            // Update filter buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Show all button as active when filtering by tag
            const allButton = document.querySelector('[data-filter="all"]');
            if (allButton) {
                allButton.classList.add('active');
            }
        });
    });
    
    // Portfolio masonry layout (if needed)
    function initMasonry() {
        const container = document.querySelector('#portfolioContainer');
        if (container && typeof Masonry !== 'undefined') {
            const msnry = new Masonry(container, {
                itemSelector: '.portfolio-item',
                columnWidth: '.portfolio-item',
                percentPosition: true
            });
            
            // Re-layout on window resize
            window.addEventListener('resize', function() {
                msnry.layout();
            });
        }
    }
    
    // Initialize masonry if available
    if (typeof Masonry !== 'undefined') {
        initMasonry();
    }
    
    // Portfolio view mode toggle (grid/list)
    const viewModeButtons = document.querySelectorAll('.view-mode-btn');
    const portfolioContainer = document.querySelector('#portfolioContainer');
    
    viewModeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const mode = this.getAttribute('data-mode');
            
            // Update active button
            viewModeButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update container class
            if (portfolioContainer) {
                portfolioContainer.className = portfolioContainer.className.replace(/view-\w+/g, '');
                portfolioContainer.classList.add(`view-${mode}`);
            }
        });
    });
    
    // Portfolio sharing functionality
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const projectTitle = this.closest('.portfolio-card').querySelector('h5').textContent;
            const projectUrl = window.location.href;
            
            if (navigator.share) {
                navigator.share({
                    title: projectTitle,
                    text: `Check out this project: ${projectTitle}`,
                    url: projectUrl
                });
            } else {
                // Fallback: copy to clipboard
                navigator.clipboard.writeText(projectUrl).then(() => {
                    showNotification('Project link copied to clipboard!', 'success');
                });
            }
        });
    });
    
    // Portfolio favorite functionality
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            this.classList.toggle('active');
            
            const projectId = this.getAttribute('data-project-id');
            const isFavorited = this.classList.contains('active');
            
            // Save to localStorage
            let favorites = JSON.parse(localStorage.getItem('portfolioFavorites') || '[]');
            
            if (isFavorited) {
                if (!favorites.includes(projectId)) {
                    favorites.push(projectId);
                }
            } else {
                favorites = favorites.filter(id => id !== projectId);
            }
            
            localStorage.setItem('portfolioFavorites', JSON.stringify(favorites));
            
            // Show notification
            const message = isFavorited ? 'Added to favorites!' : 'Removed from favorites!';
            showNotification(message, 'info');
        });
    });
    
    // Load saved favorites
    function loadFavorites() {
        const favorites = JSON.parse(localStorage.getItem('portfolioFavorites') || '[]');
        favorites.forEach(projectId => {
            const button = document.querySelector(`[data-project-id="${projectId}"]`);
            if (button) {
                button.classList.add('active');
            }
        });
    }
    
    // Initialize favorites on page load
    loadFavorites();
    
    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="d-flex align-items-center">
                <i class="fas fa-${getNotificationIcon(type)} me-2"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '10px',
            color: 'white',
            fontWeight: '500',
            zIndex: '9999',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            maxWidth: '400px',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)'
        });
        
        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            info: '#17a2b8',
            warning: '#ffc107'
        };
        notification.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }
    
    // Get notification icon based on type
    function getNotificationIcon(type) {
        const icons = {
            success: 'check-circle',
            error: 'exclamation-circle',
            info: 'info-circle',
            warning: 'exclamation-triangle'
        };
        return icons[type] || 'info-circle';
    }
    
    console.log('Portfolio functionality initialized successfully!');
});
