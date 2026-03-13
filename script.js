document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer for elements to slide up on scroll
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Stop observing once it's visible so it doesn't animate out and in again
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const slideUpElements = document.querySelectorAll('.slide-up');
    slideUpElements.forEach(el => observer.observe(el));

    // 2. Glitch effect on mouseover for the main heading
    const nameEl = document.querySelector('.glitch-effect');
    if (nameEl) {
        nameEl.addEventListener('mouseover', () => {
            nameEl.style.textShadow = '2px 0 0 var(--accent), -2px 0 0 var(--primary)';
            setTimeout(() => {
                nameEl.style.textShadow = 'none';
            }, 300);
        });
    }

    // 3. Navbar background style change on scroll down
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
            navbar.style.padding = '1rem 3rem'; // Slightly shrink padding
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1.5rem 3rem'; // Restore padding
        }
    });

    // 4. Smooth scrolling for nav links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
