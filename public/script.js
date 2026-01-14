// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');
let menuOpen = false;

menuBtn.addEventListener('click', () => {
    if (!menuOpen) {
        menuBtn.classList.add('open');
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.background = 'var(--bg-dark)';
        navLinks.style.padding = '2rem';
        navLinks.style.borderBottom = '1px solid var(--glass-border)';
        
        gsap.from(navLinks.querySelectorAll('li'), {
            opacity: 0,
            y: 20,
            stagger: 0.1,
            duration: 0.4
        });
        
        menuOpen = true;
    } else {
        menuBtn.classList.remove('open');
        navLinks.style.display = 'none';
        menuOpen = false;
    }
});

// GSAP Entrance Animations
window.addEventListener('load', () => {
    const tl = gsap.timeline();
    
    tl.to('.hero-content .reveal', {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power4.out'
    })
    .to('.hero-image.reveal', {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: 'elastic.out(1, 0.5)'
    }, '-=1');
});

// Scroll Reveal Animations
const revealElements = document.querySelectorAll('.section .reveal');

revealElements.forEach(el => {
    gsap.to(el, {
        scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none none'
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out'
    });
});

// Skills Progress Bar Animation
const skillCategories = document.querySelectorAll('.skill-category');

skillCategories.forEach(category => {
    ScrollTrigger.create({
        trigger: category,
        start: 'top 80%',
        onEnter: () => category.classList.add('active')
    });
});

// Project Cards Hover Effect (Optional GSAP enhancement)
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    const img = card.querySelector('img');
    
    // Hide placeholder text if image loads
    if (img.complete) {
        card.querySelector('.project-img').classList.add('loaded');
    } else {
        img.addEventListener('load', () => {
            card.querySelector('.project-img').classList.add('loaded');
        });
    }

    card.addEventListener('mouseenter', () => {
        gsap.to(img, {
            scale: 1.1,
            duration: 0.5
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(img, {
            scale: 1,
            duration: 0.5
        });
    });
});

// Contact Form Submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple validation feedback
    const btn = contactForm.querySelector('button');
    const originalText = btn.innerText;
    
    btn.innerText = 'Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
        btn.innerText = 'Message Sent!';
        btn.style.backgroundColor = '#10b981'; // Success green
        contactForm.reset();
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = 'var(--primary-color)';
            btn.disabled = false;
        }, 3000);
    }, 1500);
});

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (menuOpen) {
                menuBtn.click();
            }
        }
    });
});
