// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 90, // Adjust for header height
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('nav ul li a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.padding = '15px 10%';
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.95)';
            header.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.padding = '20px 10%';
            header.style.backgroundColor = 'rgba(10, 25, 47, 0.9)';
            header.style.boxShadow = 'none';
        }
        
        // Update active nav link based on scroll position
        updateActiveNavOnScroll();
    });
    
    // Update active navigation link based on scroll position
    function updateActiveNavOnScroll() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('nav ul li a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Here you would typically send the form data to a server
            // For now, we'll just log it to the console
            console.log('Form submitted:', { name, email, subject, message });
            
            // Show a success message (you can replace this with a more sophisticated notification)
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset the form
            contactForm.reset();
        });
    }
    
    // Initialize the page with the correct active nav link
    updateActiveNavOnScroll();

    // --- Scroll Reveal ---
    const revealTargets = document.querySelectorAll('.service-card, .portfolio-item, .journey, .education, .languages, .technical-skills, .soft-skills, .hero-text, .hero-image');
    revealTargets.forEach(el => el.classList.add('reveal-init'));

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                entry.target.classList.remove('reveal-init');
                io.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });

    revealTargets.forEach(el => io.observe(el));

    // --- 3D Tilt / Parallax ---
    const tiltElements = document.querySelectorAll('.portfolio-item, .service-card');
    const profileTilt = document.querySelector('.profile-3d');

    tiltElements.forEach(card => {
        let rafId = null;
        let bounds = null;
        const maxTilt = 10; // degrees
        const glare = document.createElement('div');
        glare.style.position = 'absolute';
        glare.style.inset = '0';
        glare.style.pointerEvents = 'none';
        glare.style.background = 'radial-gradient(600px 200px at 50% 50%, rgba(255,255,255,0.25), transparent 60%)';
        glare.style.opacity = '0';
        glare.style.transition = 'opacity 0.2s ease';
        card.style.transformStyle = 'preserve-3d';
        card.appendChild(glare);

        function onEnter() {
            bounds = card.getBoundingClientRect();
            glare.style.opacity = '1';
        }

        function onMove(e) {
            if (!bounds) bounds = card.getBoundingClientRect();
            const x = e.clientX - bounds.left;
            const y = e.clientY - bounds.top;
            const px = (x / bounds.width) - 0.5;
            const py = (y / bounds.height) - 0.5;
            const rx = (py * -maxTilt).toFixed(2);
            const ry = (px * maxTilt).toFixed(2);

            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
                glare.style.background = `radial-gradient(500px 180px at ${x}px ${y}px, rgba(255,255,255,0.25), transparent 60%)`;
            });
        }

        function onLeave() {
            if (rafId) cancelAnimationFrame(rafId);
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)';
            glare.style.opacity = '0';
            bounds = null;
        }

        card.addEventListener('mouseenter', onEnter);
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
    });

    // Stronger tilt for profile 3D wrapper
    if (profileTilt) {
        let rafId = null;
        let bounds = null;
        const maxTilt = 14;
        function onEnter() { bounds = profileTilt.getBoundingClientRect(); }
        function onMove(e) {
            if (!bounds) bounds = profileTilt.getBoundingClientRect();
            const x = e.clientX - bounds.left;
            const y = e.clientY - bounds.top;
            const px = (x / bounds.width) - 0.5;
            const py = (y / bounds.height) - 0.5;
            const rx = (py * -maxTilt).toFixed(2);
            const ry = (px * maxTilt).toFixed(2);
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
                profileTilt.style.transform = `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg)`;
            });
        }
        function onLeave() {
            if (rafId) cancelAnimationFrame(rafId);
            profileTilt.style.transform = 'perspective(1400px) rotateX(0deg) rotateY(0deg)';
            bounds = null;
        }
        profileTilt.addEventListener('mouseenter', onEnter);
        profileTilt.addEventListener('mousemove', onMove);
        profileTilt.addEventListener('mouseleave', onLeave);
    }

    // --- Starfield Canvas ---
    const canvas = document.getElementById('starfield');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        const DPR = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
        canvas.width = Math.floor(width * DPR);
        canvas.height = Math.floor(height * DPR);
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
        ctx.scale(DPR, DPR);

        const numStarsBase = 160; // tuned for performance
        let stars = [];

        function initStars() {
            width = canvas.clientWidth;
            height = canvas.clientHeight;
            stars = new Array(numStarsBase).fill(0).map(() => ({
                x: Math.random() * width,
                y: Math.random() * height,
                z: Math.random() * 0.8 + 0.2,
                r: Math.random() * 1.2 + 0.3,
                vx: (Math.random() - 0.5) * 0.2,
                vy: (Math.random() - 0.5) * 0.2
            }));
        }

        function resize() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = w + 'px';
            canvas.style.height = h + 'px';
            ctx.setTransform(1,0,0,1,0,0);
            ctx.scale(dpr, dpr);
            initStars();
        }
        window.addEventListener('resize', resize);

        function draw() {
            ctx.clearRect(0, 0, width, height);
            // subtle space gradient
            const grad = ctx.createRadialGradient(width*0.3, height*0.2, 0, width*0.3, height*0.2, Math.max(width, height));
            grad.addColorStop(0, 'rgba(138,92,255,0.06)');
            grad.addColorStop(0.5, 'rgba(0,229,255,0.04)');
            grad.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, width, height);

            stars.forEach(s => {
                s.x += s.vx * s.z;
                s.y += s.vy * s.z;

                if (s.x < -5) s.x = width + 5;
                if (s.x > width + 5) s.x = -5;
                if (s.y < -5) s.y = height + 5;
                if (s.y > height + 5) s.y = -5;

                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r * s.z, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(230,241,255,${0.6 * s.z + 0.2})`;
                ctx.fill();

                // twinkle
                if (Math.random() < 0.02) s.r = Math.random() * 1.2 + 0.3;
            });
            requestAnimationFrame(draw);
        }

        initStars();
        draw();
    }

    // --- Mobile Drawer Navigation ---
    const bodyEl = document.body;
    const drawer = document.querySelector('.drawer');
    const backdrop = document.querySelector('.drawer-backdrop');
    const btnOpen = document.querySelector('.nav-toggle');
    const btnClose = document.querySelector('.drawer-close');
    const drawerLinks = document.querySelectorAll('.drawer-link');

    function openDrawer() {
        bodyEl.classList.add('drawer-open');
        if (btnOpen) btnOpen.setAttribute('aria-expanded', 'true');
        if (drawer) drawer.setAttribute('aria-hidden', 'false');
        if (backdrop) backdrop.setAttribute('aria-hidden', 'false');
    }

    function closeDrawer() {
        bodyEl.classList.remove('drawer-open');
        if (btnOpen) btnOpen.setAttribute('aria-expanded', 'false');
        if (drawer) drawer.setAttribute('aria-hidden', 'true');
        if (backdrop) backdrop.setAttribute('aria-hidden', 'true');
    }

    btnOpen && btnOpen.addEventListener('click', openDrawer);
    btnClose && btnClose.addEventListener('click', closeDrawer);
    backdrop && backdrop.addEventListener('click', closeDrawer);

    drawerLinks.forEach(a => a.addEventListener('click', () => {
        closeDrawer();
    }));

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeDrawer();
    });

    // Close drawer if resizing to desktop
    window.addEventListener('resize', () => {
        if (window.innerWidth > 900) closeDrawer();
    });
});

// Portfolio filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        // Get filter value
        const filterValue = this.getAttribute('data-filter');
        
        // Filter portfolio items
        portfolioItems.forEach(item => {
            if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    });
});