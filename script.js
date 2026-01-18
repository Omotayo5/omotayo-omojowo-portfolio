document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking a link
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section');
    const cards = document.querySelectorAll('.skill-card, .project-card, .timeline-item');

    sections.forEach(section => {
        section.classList.add('fade-in-section'); // Add base class via JS or CSS
        observer.observe(section);
    });

    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
        observer.observe(card);
    });

    // View More Experience Button Logic
    const viewMoreBtn = document.getElementById('view-more-exp');
    if (viewMoreBtn) {
        viewMoreBtn.addEventListener('click', () => {
            // In a real app, this would load more or expand text.
            // For now, we'll alert or redirect to a PDF if available.
            window.location.href = "mailto:Omojowo7@gmail.com?subject=Requesting Full Resume&body=Hi Omotayo, I'd like to see your full CV.";
        });
    }

    // Add CSS for JS-triggered animations
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-section, .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        
        .in-view {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);
});
