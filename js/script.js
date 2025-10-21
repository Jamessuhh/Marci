document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSmoothScroll();
    initNavbarScroll();
    initScrollSpy();
    initDynamicOfficeHours();
    initContactForm();
    initSearchForm();
    initGalleryCarousel();
    initOfficeHoursToggle();
    initLazyLoading();
});

function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = mobileMenuToggle?.querySelector('.menu-icon');
    const closeIcon = mobileMenuToggle?.querySelector('.close-icon');

    if (!mobileMenuToggle || !mobileMenu) return;

    mobileMenuToggle.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.contains('hidden');

        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            menuIcon?.classList.add('hidden');
            closeIcon?.classList.remove('hidden');
        } else {
            mobileMenu.classList.add('hidden');
            menuIcon?.classList.remove('hidden');
            closeIcon?.classList.add('hidden');
        }
    });

    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon?.classList.remove('hidden');
            closeIcon?.classList.add('hidden');
        });
    });

    document.addEventListener('click', (e) => {
        if (!mobileMenu.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            mobileMenu.classList.add('hidden');
            menuIcon?.classList.remove('hidden');
            closeIcon?.classList.add('hidden');
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;

            e.preventDefault();
            const target = document.querySelector(href);

            if (target) {
                const navbar = document.getElementById('navbar');
                const navbarHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = target.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            navbar.style.transform = 'translateY(0)';
            return;
        }

        if (currentScroll > lastScroll && currentScroll > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else if (currentScroll < lastScroll) {
            navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });
}

function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    function setActiveLink(id) {
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
                link.classList.remove('text-gray-700', 'hover:bg-primary-50');
                link.classList.add('bg-primary-600', 'text-white', 'shadow-md');
            } else {
                link.classList.remove('bg-primary-600', 'text-white', 'shadow-md');
                link.classList.add('text-gray-700', 'hover:bg-primary-50');
            }
        });

        mobileNavLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${id}`) {
                link.classList.remove('text-gray-700', 'hover:bg-primary-50');
                link.classList.add('bg-primary-600', 'text-white');
            } else {
                link.classList.remove('bg-primary-600', 'text-white');
                link.classList.add('text-gray-700', 'hover:bg-primary-50');
            }
        });
    }

    function checkScroll() {
        const scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                setActiveLink(sectionId);
            }
        });

        if (window.scrollY < 300) {
            setActiveLink('home');
        }
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll();
}

function initDynamicOfficeHours() {
    const officeHoursContainer = document.getElementById('officeHours');
    if (!officeHoursContainer) return;

    const today = new Date().getDay();
    const hourElements = officeHoursContainer.querySelectorAll('p[data-day]');

    hourElements.forEach(element => {
        const day = parseInt(element.getAttribute('data-day'));
        if (day === today) {
            element.classList.add('bg-primary-100', 'font-bold', 'text-primary-800');
        }
    });
}

function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('name');
        const messageInput = document.getElementById('message');

        let isValid = true;

        if (!nameInput.value.trim()) {
            nameInput.classList.add('border-red-500');
            isValid = false;
        } else {
            nameInput.classList.remove('border-red-500');
        }

        if (!emailInput.value.trim()) {
            emailInput.classList.add('border-red-500');
            emailError.classList.remove('hidden');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            emailInput.classList.add('border-red-500');
            emailError.classList.remove('hidden');
            isValid = false;
        } else {
            emailInput.classList.remove('border-red-500');
            emailError.classList.add('hidden');
        }

        if (!messageInput.value.trim()) {
            messageInput.classList.add('border-red-500');
            isValid = false;
        } else {
            messageInput.classList.remove('border-red-500');
        }

        if (isValid) {
            const formData = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            };

            console.log('Form submitted:', formData);

            alert('Thank you for your message! We will get back to you soon.');
            contactForm.reset();
            emailError.classList.add('hidden');
        }
    });

    if (emailInput) {
        emailInput.addEventListener('blur', () => {
            if (emailInput.value.trim() && !isValidEmail(emailInput.value)) {
                emailInput.classList.add('border-red-500');
                emailError.classList.remove('hidden');
            }
        });

        emailInput.addEventListener('input', () => {
            if (emailInput.value.trim() && isValidEmail(emailInput.value)) {
                emailInput.classList.remove('border-red-500');
                emailError.classList.add('hidden');
            }
        });
    }
}

function initSearchForm() {
    const searchForm = document.getElementById('searchForm');
    if (!searchForm) return;
    
    searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(searchForm);
        const searchParams = {};
        
        for (let [key, value] of formData.entries()) {
            if (value) {
                searchParams[key] = value;
            }
        }
        
        console.log('Search parameters:', searchParams);
        
        alert('Search functionality would connect to your property listing database. Search parameters logged to console.');
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function initGalleryCarousel() {
    const slides = document.getElementById('gallerySlides');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');
    const dots = document.querySelectorAll('#galleryDots button');

    if (!slides || !prevBtn || !nextBtn) return;

    let currentSlide = 0;
    const totalSlides = 7;
    let autoPlayInterval;

    function updateSlide(index) {
        currentSlide = (index + totalSlides) % totalSlides;
        slides.style.transform = `translateX(-${currentSlide * 100}%)`;

        dots.forEach((dot, i) => {
            if (i === currentSlide) {
                dot.classList.remove('bg-white/50', 'hover:bg-white/75', 'ring-0');
                dot.classList.add('bg-white', 'ring-2', 'ring-white/50');
            } else {
                dot.classList.remove('bg-white', 'ring-2', 'ring-white/50');
                dot.classList.add('bg-white/50', 'hover:bg-white/75');
            }
        });
    }

    function nextSlide() {
        updateSlide(currentSlide + 1);
    }

    function prevSlide() {
        updateSlide(currentSlide - 1);
    }

    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 4000);
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    prevBtn.addEventListener('click', () => {
        prevSlide();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            updateSlide(index);
        });
    });

    startAutoPlay();
}

function initOfficeHoursToggle() {
    const toggleBtn = document.getElementById('toggleOfficeHours');
    const container = document.getElementById('officeHoursContainer');
    const toggleIcon = document.getElementById('toggleIcon');
    const toggleText = document.getElementById('toggleText');

    if (!toggleBtn || !container) return;

    let isOpen = false;

    toggleBtn.addEventListener('click', () => {
        isOpen = !isOpen;

        if (isOpen) {
            container.style.maxHeight = container.scrollHeight + 'px';
            toggleIcon.classList.add('rotate-180');
            toggleText.textContent = 'Hide Hours';
        } else {
            container.style.maxHeight = '0';
            toggleIcon.classList.remove('rotate-180');
            toggleText.textContent = 'Show Hours';
        }
    });
}

function initLazyLoading() {
    const lazyImages = document.querySelectorAll('.lazy-img');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;

                if (img.complete) {
                    img.classList.add('loaded');
                } else {
                    img.addEventListener('load', () => {
                        img.classList.add('loaded');
                    });

                    img.addEventListener('error', () => {
                        img.classList.add('loaded');
                    });
                }

                observer.unobserve(img);
            }
        });
    }, {
        rootMargin: '50px'
    });

    lazyImages.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            imageObserver.observe(img);
        }
    });
}
