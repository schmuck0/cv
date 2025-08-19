document.addEventListener("DOMContentLoaded", () => {
    // --- Scroll Animations Logic ---
    const scrollElements = document.querySelectorAll('.scroll-animate');

    const elementInView = (el, offset = 0) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <=
            (window.innerHeight || document.documentElement.clientHeight) - offset
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('is-visible');
    };

    const handleScrollAnimations = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 50)) {
                displayScrollElement(el);
            }
        });
    };

    window.addEventListener('scroll', () => {
        handleScrollAnimations();
    });

    handleScrollAnimations(); // Initial check on page load


    // --- Typewriter Effect Logic ---
    const typewriterElements = [
        { id: 'typewriter-name', delay: 100 },
        { id: 'typewriter-subtitle', delay: 500 },
        { id: 'typewriter-about', delay: 1500 }
    ];

    function typeWriter(element, text, delay) {
        if (!element) return;
        element.textContent = '';
        let i = 0;
        const speed = 50; // milliseconds
        
        setTimeout(() => {
            function type() {
                if (i < text.length) {
                    element.textContent += text.charAt(i);
                    i++;
                    setTimeout(type, speed);
                }
            }
            type();
        }, delay);
    }

    typewriterElements.forEach(item => {
        const element = document.getElementById(item.id);
        if (element) {
            const text = element.getAttribute('data-text');
            typeWriter(element, text, item.delay);
        }
    });

    // --- Theme Persistence Logic ---
    const savedTheme = localStorage.getItem('theme');
    const toggle = document.getElementById('theme-toggle');

    if (savedTheme) {
        document.body.classList.add(savedTheme);
        if (toggle) {
            toggle.textContent = savedTheme === 'dark-mode' ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
    }

    // --- Background Effect Logic ---
    const canvas = document.getElementById('background-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const numParticles = 100;
        let animationFrameId = null;

        const getParticleColor = () => {
            const isDarkMode = document.body.classList.contains('dark-mode');
            return isDarkMode ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.2)';
        };

        const setupParticles = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            
            particles = [];
            const particleColor = getParticleColor();
            for (let i = 0; i < numParticles; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    radius: Math.random() * 2 + 0.8,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    color: particleColor
                });
            }
        };

        const drawParticle = (particle) => {
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.fill();
            ctx.closePath();
        };

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x > canvas.width + p.radius) p.x = -p.radius;
                else if (p.x < -p.radius) p.x = canvas.width + p.radius;
                if (p.y > canvas.height + p.radius) p.y = -p.radius;
                else if (p.y < -p.radius) p.y = canvas.height + p.radius;

                drawParticle(p);
            });
        };

        window.addEventListener('resize', setupParticles);
        setupParticles();
        animate();
    }


    // --- Expanding Cards Logic ---
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        const readMoreBtn = card.querySelector(".read-more");
        if (readMoreBtn) {
            readMoreBtn.addEventListener("click", (e) => {
                // Prevents the event from bubbling up to the card itself
                e.stopPropagation(); 
                card.classList.toggle("expanded");
                if (card.classList.contains("expanded")) {
                    readMoreBtn.textContent = "Read Less";
                } else {
                    readMoreBtn.textContent = "Read More";
                }
            });
        }
    });

    // --- Dark / Light mode toggle (updated) ---
    if (toggle) {
        toggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDarkMode = document.body.classList.contains('dark-mode');
            
            localStorage.setItem('theme', isDarkMode ? 'dark-mode' : 'light-mode');

            if (canvas) {
                setupParticles();
            }

            toggle.textContent = isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
        });
    }
});
