document.addEventListener("DOMContentLoaded", () => {
    // Reveal Animations on Scroll
    const reveals = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 100;

        reveals.forEach((reveal) => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", revealOnScroll);
    // Trigger once on load
    revealOnScroll();

    // Navbar scroll effect
    const navbar = document.getElementById("navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.style.padding = "1rem 5%";
            navbar.style.background = "rgba(0, 0, 0, 0.95)";
        } else {
            navbar.style.padding = "1.5rem 5%";
            navbar.style.background = "rgba(13, 13, 13, 0.85)";
        }
    });

    // Smooth Scrolling for anchor links
    document.querySelectorAll('.nav-links a, .btn').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    window.scrollTo({
                        top: targetSection.offsetTop - 70, // offset for navbar
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});
