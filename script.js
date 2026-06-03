document.addEventListener('DOMContentLoaded', () => {


    // Neural Skill Matrix Progressive Fills initialization
    const skillFills = document.querySelectorAll('.skill-module-bar-fill');
    skillFills.forEach(fill => {
        const targetPct = fill.style.width || '100%';
        fill.style.width = '0%';
        fill.setAttribute('data-target-pct', targetPct);
    });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fills = entry.target.querySelectorAll('.skill-module-bar-fill');
                    fills.forEach(fill => {
                        const target = fill.getAttribute('data-target-pct');
                        fill.style.width = target;
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        skillsObserver.observe(skillsSection);
    }

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        themeToggleBtn.style.transform = 'scale(0.9) rotate(30deg)';
        setTimeout(() => {
            themeToggleBtn.style.transform = 'none';
        }, 150);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun';
            themeToggleBtn.setAttribute('aria-label', 'Switch to light mode');
        } else {
            themeIcon.className = 'fa-solid fa-moon';
            themeToggleBtn.setAttribute('aria-label', 'Switch to dark mode');
        }
    }

    // Mobile Navigation Drawer Menu Toggle
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('open');
        navLinks.classList.toggle('open');
    });

    links.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });

    // Navigation Active Link Highlighting & Sticky Navbar
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.pageYOffset || window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollPos >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href').slice(1) === current) {
                item.classList.add('active');
            }
        });

        // Trigger moving nav indicator
        updateNavIndicator();

        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
            navbar.style.borderBottom = '1px solid var(--accent-primary)';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.borderBottom = '1px solid var(--card-border)';
        }
    });

    // Dynamic Role Typing Effect in Hero
    const typedTextEl = document.getElementById('typed-output');
    const roles = [
        'Full-Stack Developer',
        'AI / ML Specialist',
        'Deep Learning Researcher',
        'React UI Specialist'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;
    
    function typeEffect() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; 
        } else {
            typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100; 
        }

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 1500; 
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 500; 
        }

        setTimeout(typeEffect, typeSpeed);
    }
    setTimeout(typeEffect, 1000);

    // Skills Interactive Tab Filtering
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCategories = document.querySelectorAll('.skills-category');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            skillCategories.forEach(category => {
                if (filterValue === 'all' || category.id === filterValue) {
                    category.style.display = 'block';
                    category.style.opacity = '0';
                    category.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        category.style.opacity = '1';
                        category.style.transform = 'translateY(0)';
                        
                        // Re-trigger progress bar animations when category tab is changed
                        const fills = category.querySelectorAll('.skill-module-bar-fill');
                        fills.forEach(fill => {
                            fill.style.width = '0%';
                            setTimeout(() => {
                                const target = fill.getAttribute('data-target-pct') || '100%';
                                fill.style.width = target;
                            }, 50);
                        });
                    }, 50);
                } else {
                    category.style.display = 'none';
                }
            });
        });
    });

    // Projects interactive filtering
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card-wrap');

    projectFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            projectFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 250);
                }
            });
        });
    });



    // Scroll Reveal Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));



    // Form Submission Handling
    const contactForm = document.getElementById('contactForm');
    const submitBtn = contactForm.querySelector('.btn-primary');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    // Add dynamic input validation listeners to clear errors on type
    const formFields = [nameInput, emailInput, messageInput];
    formFields.forEach(field => {
        field.addEventListener('input', () => {
            if (field.classList.contains('is-invalid')) {
                field.classList.remove('is-invalid');
            }
        });
    });

    // Simple email regex validation
    function validateEmail(email) {
        const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return re.test(String(email).toLowerCase());
    }

    // Custom Toast Notification System
    function showToast(message, type = 'success') {
        let container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        const icon = type === 'success' 
            ? '<i class="fa-solid fa-circle-check" style="color: #10b981;"></i>' 
            : '<i class="fa-solid fa-circle-exclamation" style="color: #ef4444;"></i>';
            
        toast.innerHTML = `
            <div class="toast-content">
                ${icon}
                <span class="toast-message">${message}</span>
            </div>
            <button class="toast-close" aria-label="Close message">&times;</button>
        `;
        
        container.appendChild(toast);
        
        // Trigger reflow & show
        setTimeout(() => {
            toast.classList.add('show');
        }, 10);
        
        // Setup close button
        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 300);
        });
        
        // Auto close after 6 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.classList.remove('show');
                setTimeout(() => toast.remove(), 300);
            }
        }, 6000);
    }

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Reset errors
        formFields.forEach(field => field.classList.remove('is-invalid'));
        
        // Validate name
        if (nameInput.value.trim() === '') {
            nameInput.classList.add('is-invalid');
            isValid = false;
        }
        
        // Validate email
        if (emailInput.value.trim() === '' || !validateEmail(emailInput.value.trim())) {
            emailInput.classList.add('is-invalid');
            isValid = false;
        }
        
        // Validate message
        if (messageInput.value.trim() === '') {
            messageInput.classList.add('is-invalid');
            isValid = false;
        }
        
        if (!isValid) {
            showToast('Please fill out all fields correctly.', 'error');
            return;
        }
        
        submitBtn.disabled = true;
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Transmitting...';

        // Send via FormSubmit AJAX endpoint to Divya's email
        fetch("https://formsubmit.co/ajax/divyareddyyaredla64@gmail.com", {
            method: "POST",
            headers: { 
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            })
        })
        .then(response => {
            if (response.ok) {
                return response.json();
            } else {
                throw new Error("Telemetry connection failed");
            }
        })
        .then(data => {
            submitBtn.innerHTML = '<i class="fa-solid fa-check"></i> Transmitted!';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';
            submitBtn.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.4)';
            
            contactForm.reset();
            showToast('Message transmitted successfully! Thank you for reaching out.', 'success');

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
            }, 3000);
        })
        .catch(error => {
            submitBtn.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Link Error';
            submitBtn.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
            submitBtn.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.4)';
            
            showToast('Failed to transmit message. Please try again later or email me directly.', 'error');
            
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
            }, 4000);
        });
    });


    // Ambient floating particles creation
    createParticles();
    
    function createParticles() {
        const body = document.body;
        const particleCount = window.innerWidth < 768 ? 15 : 30;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'glow-particle';
            
            const size = Math.random() * 6 + 2;
            const top = Math.random() * window.innerHeight * 3; 
            const left = Math.random() * window.innerWidth;
            const delay = Math.random() * 20;
            const duration = Math.random() * 25 + 15;
            
            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${Math.random() > 0.5 ? 'var(--accent-primary)' : 'var(--accent-secondary)'};
                border-radius: 50%;
                opacity: ${Math.random() * 0.2 + 0.05};
                top: ${top}px;
                left: ${left}px;
                pointer-events: none;
                z-index: 1;
                animation: float-particle ${duration}s linear infinite;
                animation-delay: -${delay}s;
            `;
            
            body.appendChild(particle);
        }
    }

    // =============================================================
    // DOCK CAPSULE NAVBAR SHRINK DYNAMICS
    // =============================================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 45) {
            navbar.classList.add('shrink');
        } else {
            navbar.classList.remove('shrink');
        }
    });

    // =============================================================
    // COLLAPSIBLE RESEARCH ABSTRACT Accordions
    // =============================================================
    const cnnTrigger = document.getElementById('trigger-abstract-cnn');
    const cnnDrawer = document.getElementById('abstract-cnn');
    const arvrTrigger = document.getElementById('trigger-abstract-arvr');
    const arvrDrawer = document.getElementById('abstract-arvr');

    function setupDrawer(trigger, drawer) {
        if (trigger && drawer) {
            trigger.addEventListener('click', () => {
                const isOpen = drawer.classList.contains('open');
                if (isOpen) {
                    drawer.classList.remove('open');
                    trigger.classList.remove('active');
                    drawer.setAttribute('aria-hidden', 'true');
                } else {
                    drawer.classList.add('open');
                    trigger.classList.add('active');
                    drawer.setAttribute('aria-hidden', 'false');
                }
            });
        }
    }
    setupDrawer(cnnTrigger, cnnDrawer);
    setupDrawer(arvrTrigger, arvrDrawer);

    // =============================================================
    // INITIALIZE SKILLS RADAR CHART (CHART.JS)
    // =============================================================
    const skillsRadarCanvas = document.getElementById('skillsRadarChart');
    if (skillsRadarCanvas) {
        const ctx = skillsRadarCanvas.getContext('2d');
        
        // Define theme-aware colors
        const isLightTheme = document.documentElement.getAttribute('data-theme') === 'light';
        const gridColor = isLightTheme ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.06)';
        const angleLineColor = isLightTheme ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.06)';
        const labelColor = isLightTheme ? '#475569' : '#94a3b8';
        const accentPrimary = isLightTheme ? '#6366f1' : '#8b5cf6';
        const accentSecondary = isLightTheme ? '#0d9488' : '#06b6d4';
        
        const skillsChart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Frontend', 'Backend', 'AI & ML', 'Mobile Dev', 'GIS Mapping', 'Developer Tools'],
                datasets: [{
                    label: 'Core Competence',
                    data: [92, 90, 94, 80, 88, 85],
                    backgroundColor: isLightTheme ? 'rgba(13, 148, 136, 0.15)' : 'rgba(6, 182, 212, 0.15)',
                    borderColor: accentSecondary,
                    pointBackgroundColor: accentPrimary,
                    pointBorderColor: '#ffffff',
                    pointHoverBackgroundColor: '#ffffff',
                    pointHoverBorderColor: accentPrimary,
                    borderWidth: 2,
                    pointRadius: 3
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        grid: {
                            color: gridColor
                        },
                        angleLines: {
                            color: angleLineColor
                        },
                        pointLabels: {
                            color: labelColor,
                            font: {
                                family: 'Plus Jakarta Sans',
                                size: 10,
                                weight: '600'
                            }
                        },
                        ticks: {
                            display: false,
                            stepSize: 20
                        },
                        min: 0,
                        max: 100
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        enabled: true,
                        callbacks: {
                            label: function(context) {
                                return `Level: ${context.raw}%`;
                            }
                        }
                    }
                }
            }
        });

        // Update chart colors dynamically when theme is toggled
        const themeToggleBtn = document.getElementById('theme-toggle');
        if (themeToggleBtn) {
            themeToggleBtn.addEventListener('click', () => {
                setTimeout(() => {
                    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
                    skillsChart.options.scales.r.grid.color = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.06)';
                    skillsChart.options.scales.r.angleLines.color = isLight ? 'rgba(0, 0, 0, 0.08)' : 'rgba(255, 255, 255, 0.06)';
                    skillsChart.options.scales.r.pointLabels.color = isLight ? '#475569' : '#94a3b8';
                    skillsChart.data.datasets[0].backgroundColor = isLight ? 'rgba(13, 148, 136, 0.15)' : 'rgba(6, 182, 212, 0.15)';
                    skillsChart.data.datasets[0].borderColor = isLight ? '#0d9488' : '#06b6d4';
                    skillsChart.data.datasets[0].pointBackgroundColor = isLight ? '#6366f1' : '#8b5cf6';
                    skillsChart.update();
                }, 50);
            });
        }
    }



    // =============================================================
    // LIGHTWEIGHT GRID SPOTLIGHT TRACKING (LERP ANIMATED)
    // =============================================================
    const gridOverlay = document.getElementById('interactive-grid');
    if (gridOverlay) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;

        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function updateSpotlight() {
            // Lerp interpolation for premium smooth tracking
            currentX += (mouseX - currentX) * 0.08;
            currentY += (mouseY - currentY) * 0.08;
            
            gridOverlay.style.setProperty('--mouse-x', `${currentX}px`);
            gridOverlay.style.setProperty('--mouse-y', `${currentY}px`);
            
            requestAnimationFrame(updateSpotlight);
        }
        requestAnimationFrame(updateSpotlight);
    }

    // =============================================================
    // ANIMATED SLIDING NAVBAR ACTIVE LINK UNDERLINE
    // =============================================================
    const navIndicator = document.getElementById('nav-indicator');
    
    function updateNavIndicator() {
        if (!navIndicator) return;
        
        // Disable indicator on mobile viewports since navbar links stack or drawer is used
        if (window.innerWidth < 1024) {
            navIndicator.style.opacity = '0';
            return;
        }
        
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) {
            const parentLi = activeLink.parentElement;
            navIndicator.style.width = `${parentLi.offsetWidth}px`;
            navIndicator.style.left = `${parentLi.offsetLeft}px`;
            navIndicator.style.opacity = '1';
        } else {
            navIndicator.style.opacity = '0';
        }
    }

    // Call updates on scroll (controlled by window scroll event above), resize, and interaction
    window.addEventListener('resize', updateNavIndicator);
    setTimeout(updateNavIndicator, 300);
});


