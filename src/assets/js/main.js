// GSAP Initialization
gsap.registerPlugin(ScrollTrigger);

// Set initial states
document.addEventListener("DOMContentLoaded", () => {
    gsap.set(".reveal-element", { opacity: 0, y: 40 });
});

// Corrected reveal animations
window.addEventListener("load", () => {
    requestAnimationFrame(() => {
        document.querySelectorAll(".reveal-element").forEach((el) => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight * 0.8;

            if (isVisible) {
                gsap.set(el, { opacity: 1, y: 0 });
            } else {
                gsap.to(el, {
                    opacity: 1,
                    y: 0,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 80%"
                    }
                });
            }
        });
        ScrollTrigger.refresh();
    });
});

// Parallax Effects
const parallaxBg = document.querySelector('.parallax-bg');
const parallaxElements = document.querySelectorAll('.parallax-element');
const navbar = document.getElementById('navbar');

// Scroll-based transparency effects for navbar only
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Navbar transparency - becomes more opaque on scroll for better readability
    if(scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.classList.add('shadow-sm');
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.6)';
        navbar.classList.remove('shadow-sm');
    }

    // Parallax background
    if (parallaxBg) {
        const speed = parseFloat(parallaxBg.dataset.speed) || 0.03;
        parallaxBg.style.transform = `translateY(${scrollY * speed}px)`;
    }

    // Parallax elements
    parallaxElements.forEach(el => {
        const speed = parseFloat(el.dataset.speed) || -0.02;
        el.style.transform = `translateY(${scrollY * speed}px)`;
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        // Only process if href has a valid ID (more than just '#')
        if (href && href.length > 1) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// FAQ Accordion Functionality
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-icon');
        
        question.addEventListener('click', () => {
            const isOpen = answer.style.maxHeight && answer.style.maxHeight !== '0px';
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    const otherIcon = otherItem.querySelector('.faq-icon');
                    otherAnswer.style.maxHeight = '0px';
                    otherIcon.style.transform = 'rotate(0deg)';
                }
            });
            
            // Toggle current item
            if (isOpen) {
                answer.style.maxHeight = '0px';
                icon.style.transform = 'rotate(0deg)';
            } else {
                answer.style.maxHeight = answer.scrollHeight + 'px';
                icon.style.transform = 'rotate(180deg)';
            }
        });
    });
});
