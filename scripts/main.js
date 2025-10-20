// Main JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function(tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Enhanced progress bars animation
    const animateProgressBars = () => {
        const progressBars = document.querySelectorAll('.progress-bar');
        progressBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 300);
        });
    };

    // Enhanced Intersection Observer with staggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                    if (entry.target.classList.contains('progress-bar')) {
                        animateProgressBars();
                    }
                }, index * 150);
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.skill-item, .project-card, .diary-entry, .contact-item, .stat-item').forEach(el => {
        observer.observe(el);
    });

    // Enhanced smooth scrolling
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

    // Add floating animation to random elements
    const floatingElements = document.querySelectorAll('.student-photo, .contact-item, .project-card');
    floatingElements.forEach((el, index) => {
        el.classList.add('floating');
        el.style.animationDelay = `${index * 0.2}s`;
    });

    // Add gradient border animation
    const gradientBorders = document.querySelectorAll('.skill-item, .project-card');
    gradientBorders.forEach(border => {
        border.addEventListener('mouseenter', function() {
            this.style.borderImage = 'linear-gradient(45deg, #6366f1, #8b5cf6, #d946ef) 1';
        });
        
        border.addEventListener('mouseleave', function() {
            this.style.borderImage = 'none';
        });
    });

    // Particle background effect for hero section
    createParticles();

    console.log('Portfolio website initialized successfully!');
});

// Particle background effect
function createParticles() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = 'rgba(99, 102, 241, 0.5)';
        particle.style.borderRadius = '50%';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `float ${Math.random() * 10 + 10}s infinite ease-in-out`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        
        heroSection.appendChild(particle);
    }
}