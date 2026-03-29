document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       0. Page Loader
    ========================================== */
    const loader = document.getElementById('page-loader');
    
    // Fallback if animation somehow hangs, but CSS handles standard animation
    setTimeout(() => {
        loader.classList.add('fade-out');
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500); // Wait for fade out animation
    }, 1800);

    /* ==========================================
       1. Navbar Scroll Behavior
    ========================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================
       2. Hamburger Mobile Menu
    ========================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenuOverlay = document.getElementById('mobile-menu');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMobileMenu = () => {
        mobileMenuBtn.classList.toggle('active');
        mobileMenuOverlay.classList.toggle('active');
        document.body.style.overflow = mobileMenuOverlay.classList.contains('active') ? 'hidden' : '';
    };

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    mobileNavLinks.forEach(link => {
        link.addEventListener('click', toggleMobileMenu);
    });

    /* ==========================================
       3. Scroll Progress Bar
    ========================================== */
    const progressBar = document.getElementById('progress-bar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
        const clientHeight = document.documentElement.clientHeight || window.innerHeight;
        
        const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    /* ==========================================
       4. Reveal on Scroll (Intersection Observer)
    ========================================== */
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================
       5. Stat Number Counter Animation
    ========================================== */
    const statsSection = document.querySelector('.stats-row');
    const statNumbers = document.querySelectorAll('.stat-number');
    let counted = false;

    const countUp = (el) => {
        const target = +el.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const startTime = performance.now();
        
        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // easeOutExpo
            const easeOutProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            
            const currentCount = Math.floor(easeOutProgress * target);
            el.innerText = currentCount;

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                el.innerText = target;
            }
        };
        
        requestAnimationFrame(updateCount);
    };

    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !counted) {
                counted = true;
                statNumbers.forEach(stat => countUp(stat));
            }
        }, { threshold: 0.5 });
        
        statsObserver.observe(statsSection);
    }

    /* ==========================================
       6. Project Filter Tabs
    ========================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === category) {
                    card.classList.remove('hidden', 'filtering');
                    // Timeout to allow display:block to apply before animating opacity/scale
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.classList.add('filtering');
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    
                    // Wait for transition to finish before hiding
                    setTimeout(() => {
                        if (card.classList.contains('filtering')) {
                            card.classList.add('hidden');
                        }
                    }, 500); // Matches CSS transition duration
                }
            });
        });
    });

    /* ==========================================
       7. Testimonials Carousel
    ========================================== */
    const carousel = document.getElementById('testimonial-carousel');
    if (carousel) {
        const slides = carousel.querySelectorAll('.testimonial-card');
        const prevBtn = document.getElementById('carousel-prev');
        const nextBtn = document.getElementById('carousel-next');
        const dots = document.querySelectorAll('.dot');
        
        let currentIndex = 0;
        const totalSlides = slides.length;
        let slideInterval;

        const updateCarousel = () => {
            carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
            
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentIndex].classList.add('active');
        };

        const nextSlide = () => {
            currentIndex = (currentIndex + 1) % totalSlides;
            updateCarousel();
        };

        const prevSlide = () => {
            currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
            updateCarousel();
        };

        const startSlider = () => {
            slideInterval = setInterval(nextSlide, 5000);
        };

        const stopSlider = () => {
            clearInterval(slideInterval);
        };

        nextBtn.addEventListener('click', () => {
            nextSlide();
            stopSlider();
            startSlider();
        });

        prevBtn.addEventListener('click', () => {
            prevSlide();
            stopSlider();
            startSlider();
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                currentIndex = index;
                updateCarousel();
                stopSlider();
                startSlider();
            });
        });

        // Pause on hover
        const carouselWrapper = document.querySelector('.carousel-wrapper');
        carouselWrapper.addEventListener('mouseenter', stopSlider);
        carouselWrapper.addEventListener('mouseleave', startSlider);

        startSlider();
    }

    /* ==========================================
       8. Custom Cursor
    ========================================== */
    const cursor = document.getElementById('custom-cursor');
    const interactiveElements = document.querySelectorAll('a, button, .filter-btn, input, select, textarea, .project-card, .service-card');
    const darkSections = document.querySelectorAll('.section-dark, .hero, .footer');
    
    // Only enable if device format supports hover
    if (window.matchMedia("(pointer: fine)").matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });

        darkSections.forEach(sec => {
            sec.addEventListener('mouseenter', () => document.documentElement.classList.add('dark-section-hover'));
            sec.addEventListener('mouseleave', () => document.documentElement.classList.remove('dark-section-hover'));
        });
        
        // Ensure cursor is visible when moving, hidden when leaving window
        document.addEventListener('mouseenter', () => cursor.style.display = 'block');
        document.addEventListener('mouseleave', () => cursor.style.display = 'none');
    }

    /* ==========================================
       9. Smooth Anchor Scroll
    ========================================== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    /* ==========================================
       10. Form Validation & Submission
    ========================================== */
    const form = document.getElementById('contact-form');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isValid = true;
            
            // Fields
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const service = document.getElementById('service');
            
            // Error elements
            const nameError = document.getElementById('name-error');
            const emailError = document.getElementById('email-error');
            const phoneError = document.getElementById('phone-error');
            const serviceError = document.getElementById('service-error');
            
            // Reset errors
            document.querySelectorAll('.error-msg').forEach(msg => {
                msg.style.display = 'none';
                msg.textContent = '';
            });
            
            // Validate Name
            if (!name.value.trim()) {
                nameError.textContent = 'Name is required';
                nameError.style.display = 'block';
                isValid = false;
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!email.value.trim() || !emailRegex.test(email.value.trim())) {
                emailError.textContent = 'Valid email is required';
                emailError.style.display = 'block';
                isValid = false;
            }
            
            // Validate Phone
            const phoneValue = phone.value.replace(/\D/g, ''); // strip non-digits
            if (phoneValue.length < 10) {
                phoneError.textContent = 'Valid phone number is required (min 10 digits)';
                phoneError.style.display = 'block';
                isValid = false;
            }
            
            // Validate Service
            if (!service.value) {
                serviceError.textContent = 'Please select a service';
                serviceError.style.display = 'block';
                isValid = false;
            }
            
            if (isValid) {
                const submitBtn = document.getElementById('submit-btn');
                const originalText = submitBtn.innerHTML;
                
                submitBtn.innerHTML = 'Sending...';
                submitBtn.style.opacity = '0.7';
                submitBtn.disabled = true;

                // Checking if EmailJS is defined and configured
                if (typeof emailjs !== 'undefined' && emailjs._publicKey && emailjs._publicKey !== "YOUR_PUBLIC_KEY") {
                    
                    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with actual ones
                    emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form)
                        .then(() => {
                            showSuccess();
                        }, (error) => {
                            console.error('EmailJS Error:', error);
                            alert('Failed to send message. Please try again.');
                            resetBtn(submitBtn, originalText);
                        });
                } else {
                    // Simulate API call for demo since EmailJS keys might missing
                    console.log('Form data:', {
                        name: name.value,
                        email: email.value,
                        phone: phone.value,
                        service: service.value,
                        budget: document.getElementById('budget').value,
                        message: document.getElementById('message').value
                    });
                    
                    setTimeout(() => {
                        showSuccess();
                    }, 1500);
                }
            }
        });
        
        function showSuccess() {
            const successMsg = document.getElementById('form-success');
            const submitBtn = document.getElementById('submit-btn');
            
            submitBtn.style.display = 'none';
            successMsg.style.display = 'block';
            form.reset();
            
            // Reset state after 5 seconds
            setTimeout(() => {
                successMsg.style.display = 'none';
                submitBtn.style.display = 'block';
                submitBtn.innerHTML = 'Send Enquiry &rarr;';
                submitBtn.style.opacity = '1';
                submitBtn.disabled = false;
            }, 5000);
        }
        
        function resetBtn(btn, text) {
            btn.innerHTML = text;
            btn.style.opacity = '1';
            btn.disabled = false;
        }
    }
});
