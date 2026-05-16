document.addEventListener('DOMContentLoaded', () => {
    
    // --- Mobile Navigation ---
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    menuIcon.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = menuIcon.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = menuIcon.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        });
    });

    // --- Navbar Scroll Effect & Active State ---
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        // Sticky Navbar styling
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Active Link highlighting
        let current = '';
        const sections = document.querySelectorAll('.section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(li => {
            li.classList.remove('active');
            if (li.getAttribute('href').includes(current)) {
                li.classList.add('active');
            }
        });
    });

    // --- Typing Animation ---
    const typingText = document.getElementById('typing-text');
    const textArray = ['Front End Developer', 'React Enthusiast', 'UI/UX Developer'];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 2000;

    function type() {
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = erasingDelay;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typingDelay = newTextDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex++;
            if (textIndex >= textArray.length) {
                textIndex = 0;
            }
            typingDelay = 500;
        }

        setTimeout(type, typingDelay);
    }
    
    if(typingText) setTimeout(type, newTextDelay);


    // --- Populate Skills Dynamically ---
    const skills = [
        { name: 'HTML5', icon: 'fab fa-html5', color: '#E34F26', level: '95%' },
        { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#1572B6', level: '90%' },
        { name: 'JavaScript', icon: 'fab fa-js', color: '#F7DF1E', level: '85%' },
        { name: 'React.js', icon: 'fab fa-react', color: '#61DAFB', level: '80%' },
        { name: 'Tailwind CSS', icon: 'fas fa-wind', color: '#06B6D4', level: '90%' }, 
        { name: 'Bootstrap', icon: 'fab fa-bootstrap', color: '#7952B3', level: '85%' },
        { name: 'Firebase', icon: 'fas fa-fire', color: '#FFCA28', level: '70%' },
        { name: 'Git/GitHub', icon: 'fab fa-github', color: '#ffffff', level: '85%' }
    ];

    const skillsGrid = document.querySelector('.skills-grid');
    if (skillsGrid) {
        skills.forEach(skill => {
            const skillHTML = `
                <div class="skill-item">
                    <i class="${skill.icon} skill-icon" style="color: ${skill.color}"></i>
                    <span class="skill-name">${skill.name}</span>
                    <div class="skill-progress-bar">
                        <div class="skill-progress" data-width="${skill.level}"></div>
                    </div>
                </div>
            `;
            skillsGrid.innerHTML += skillHTML;
        });
    }

    // --- Scroll Reveal Animation & Progress Bars ---
    const reveals = document.querySelectorAll('.reveal');
    
    function reveal() {
        const windowHeight = window.innerHeight;
        const elementVisible = 150;

        reveals.forEach(reveal => {
            const elementTop = reveal.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('active');
            }
        });

        // Animate progress bars when skills section is visible
        const progressBars = document.querySelectorAll('.skill-progress');
        progressBars.forEach(bar => {
            const elementTop = bar.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
            }
        });
    }

    window.addEventListener('scroll', reveal);
    reveal(); // Trigger once on load

    // --- Contact Form Submission (EmailJS) ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            const templateParams = {
                name: document.getElementById('name').value,
                from_name: document.getElementById('name').value,
                user_name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                from_email: document.getElementById('email').value,
                user_email: document.getElementById('email').value,
                reply_to: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            emailjs.send('service_1beelnn', 'template_k1osgyg', templateParams, 'wKt8UniTEAfEDoxOJ')
                .then(() => {
                    btn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                    btn.style.background = '#10B981';
                    btn.style.color = '#fff';
                    contactForm.reset();
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.background = '';
                        btn.style.color = '';
                    }, 3000);
                }, (error) => {
                    console.log('FAILED...', error);
                    alert('Error: ' + JSON.stringify(error));
                    btn.innerHTML = '<i class="fas fa-times"></i> Failed to Send';
                    btn.style.background = '#EF4444';
                    btn.style.color = '#fff';
                    
                    setTimeout(() => {
                        btn.innerHTML = originalText;
                        btn.style.background = '';
                        btn.style.color = '';
                    }, 3000);
                });
        });
    }

    // --- Footer Year ---
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- Background Particles using Canvas ---
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    
    let particlesArray = [];
    
    function setCanvasSize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    setCanvasSize();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            // Slight blue tint for particles
            this.color = 'rgba(56, 189, 248, 0.15)'; 
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Boundary check to keep particles on screen
            if (this.x < 0) this.x = canvas.width;
            if (this.x > canvas.width) this.x = 0;
            if (this.y < 0) this.y = canvas.height;
            if (this.y > canvas.height) this.y = 0;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        // Calculate number of particles based on screen size
        const numberOfParticles = Math.floor((canvas.width * canvas.height) / 12000);
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();

    // Resize event for canvas
    window.addEventListener('resize', () => {
        setCanvasSize();
        initParticles();
    });
});
