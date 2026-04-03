document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Intense Sticky Navbar ---
    const navbar = document.getElementById('mainNav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 2. High-Energy Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px" 
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealOnScroll.observe(el));


    // --- 3. Animated Statistics Counters (Fast Exploding) ---
    const counters = document.querySelectorAll('.stat-number');
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute('data-target');
                animateCounter(entry.target, target);
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));

    function animateCounter(el, target) {
        let current = 0;
        const duration = 1500; // Much faster! 1.5s
        const increment = target / (duration / 16); 

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.ceil(current).toLocaleString() + (target > 100 ? "+" : "");
                requestAnimationFrame(updateCounter);
            } else {
                el.innerText = target.toLocaleString() + (target > 100 ? "+" : "");
            }
        };
        updateCounter();
    }


    // --- 4. Extreme 3D Card Tilt Effects ---
    const tiltWrappers = document.querySelectorAll('.tilt-wrapper');
    
    tiltWrappers.forEach(wrapper => {
        const card = wrapper.querySelector('.tilt-card') || wrapper; 
        
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Extreme tilt: Up to 15 degrees for maximum 3D popup
            const rotateX = (-y / (rect.height / 2)) * 15;
            const rotateY = (x / (rect.width / 2)) * 15;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            card.style.transition = 'none'; 
        });

        wrapper.addEventListener('mouseleave', () => {
            card.style.transform = `rotateX(0deg) rotateY(0deg) scale(1)`;
            // Elastic snap-back
            card.style.transition = 'transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.4s ease'; 
        });

        wrapper.addEventListener('mouseenter', () => {
             card.style.transition = 'transform 0.1s ease-out';
        });
    });

});
