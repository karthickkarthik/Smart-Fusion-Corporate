// SmartFusion - Professional IT/Web Services Company Website JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Get navbar height dynamically
    const navbar = document.getElementById('mainNav');
    const navbarHeight = navbar.offsetHeight;
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Enhanced smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - navbarHeight - 20; // Extra 20px buffer
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update active state immediately
                updateActiveNavLink(this);
            }
        });
    });
    
    // Enhanced active navigation highlighting with better detection
    const sections = document.querySelectorAll('section[id], .page-header');
    const navItems = document.querySelectorAll('.nav-link');
    
    function updateActiveNavLink(activeLink) {
        navItems.forEach(item => {
            item.classList.remove('active');
        });
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
    
    function updateActiveSection() {
        let current = '';
        const scrollPosition = window.pageYOffset + navbarHeight + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        // Update navigation based on current section
        navItems.forEach(item => {
            item.classList.remove('active');
            if (current && item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
        
        // Special handling for homepage sections
        if (window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/')) {
            const homeSections = document.querySelectorAll('#hero, #services-overview, #about-section, #detailed-services, #portfolio-preview, #testimonials-preview');
            homeSections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    const homeLink = document.querySelector('.nav-link[href="index.html"]');
                    if (homeLink) {
                        updateActiveNavLink(homeLink);
                    }
                }
            });
        }
    }
    
    // Throttled scroll event for better performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        scrollTimeout = setTimeout(updateActiveSection, 10);
    });
    
    // Fix section padding issues
    function fixSectionPadding() {
        const sections = document.querySelectorAll('section:not(.hero-section):not(.page-header)');
        sections.forEach(section => {
            if (!section.style.paddingTop) {
                section.style.paddingTop = '60px';
            }
        });
    }
    
    // Fix portfolio and training section visibility
    function fixContentVisibility() {
        // Portfolio section
        const portfolioSection = document.querySelector('#portfolio-preview, .portfolio-section');
        if (portfolioSection) {
            portfolioSection.style.paddingTop = '80px';
        }
        
        // Training section
        const trainingSection = document.querySelector('#training-preview, .training-section');
        if (trainingSection) {
            trainingSection.style.paddingTop = '80px';
        }
        
        // Services section
        const servicesSection = document.querySelector('#services-overview, .services-section');
        if (servicesSection) {
            servicesSection.style.paddingTop = '80px';
        }
    }
    
    // Initialize fixes
    fixSectionPadding();
    fixContentVisibility();
    
    // Re-run fixes on window resize
    window.addEventListener('resize', function() {
        fixSectionPadding();
        fixContentVisibility();
    });
    
    // Smooth scroll for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - navbarHeight - 20;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Back to top button functionality
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.display = 'block';
            } else {
                backToTopBtn.style.display = 'none';
            }
        });
        
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Fix dropdown menu positioning
    const dropdownMenus = document.querySelectorAll('.dropdown-menu');
    dropdownMenus.forEach(menu => {
        menu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Prevent navbar collapse on dropdown click
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    });
    
    // Form validation enhancement
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!form.checkValidity()) {
                e.preventDefault();
                e.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
    
    // Animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial-item, .feature-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Mobile menu enhancement
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbarCollapse.contains(e.target) && !navbarToggler.contains(e.target)) {
                navbarCollapse.classList.remove('show');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }
    
    // Initialize active section on page load
    setTimeout(updateActiveSection, 100);
});

// Additional utility functions
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navbar = document.getElementById('mainNav');
    const navbarHeight = navbar.offsetHeight;
    
    if (section) {
        const offsetTop = section.offsetTop - navbarHeight - 20;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// Export for global access
window.scrollToSection = scrollToSection;