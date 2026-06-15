document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & SCROLL SPY
       ========================================================================== */
    const header = document.querySelector('.site-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky Header Toggle
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Active Navigation Scroll Tracker (Scroll Spy)
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger on load to set initial state


    /* ==========================================================================
       2. MOBILE MENU NAVIGATION
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        mobileOverlay.classList.toggle('active');
        
        // Prevent body scroll when menu is active
        if (mobileOverlay.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            mobileOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    });


    /* ==========================================================================
       3. PRODUCT FILTER SYSTEM
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Remove active status from other buttons, add to current
            filterButtons.forEach(button => button.classList.remove('active'));
            e.currentTarget.classList.add('active');

            const filterValue = e.currentTarget.getAttribute('data-filter');

            productCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');

                if (filterValue === 'all' || cardCategory === filterValue) {
                    card.classList.remove('hidden');
                    card.classList.add('visible');
                } else {
                    card.classList.remove('visible');
                    card.classList.add('hidden');
                }
            });
        });
    });

    // Initialize products animation on load
    productCards.forEach(card => card.classList.add('visible'));


    /* ==========================================================================
       4. CONTACT FORM VALIDATION & SUBMISSION
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    const resetFormBtn = document.getElementById('resetFormBtn');
    
    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const messageInput = document.getElementById('formMessage');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    // Simple Email Regex Validation
    const isValidEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const validateForm = () => {
        let isValid = true;

        // Name Validation
        if (nameInput.value.trim() === '') {
            nameError.style.display = 'block';
            nameInput.style.borderColor = '#cc0000';
            isValid = false;
        } else {
            nameError.style.display = 'none';
            nameInput.style.borderColor = '';
        }

        // Email Validation
        if (emailInput.value.trim() === '' || !isValidEmail(emailInput.value)) {
            emailError.style.display = 'block';
            emailInput.style.borderColor = '#cc0000';
            isValid = false;
        } else {
            emailError.style.display = 'none';
            emailInput.style.borderColor = '';
        }

        // Message Validation
        if (messageInput.value.trim() === '') {
            messageError.style.display = 'block';
            messageInput.style.borderColor = '#cc0000';
            isValid = false;
        } else {
            messageError.style.display = 'none';
            messageInput.style.borderColor = '';
        }

        return isValid;
    };

    // Form Submit Handler
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (validateForm()) {
            const submitBtn = document.getElementById('submitBtn');
            const submitSpan = submitBtn.querySelector('span');
            
            // UI Visual state update: submitting...
            submitBtn.disabled = true;
            submitSpan.textContent = 'Sending Message...';
            submitBtn.style.opacity = '0.7';

            // Simulate server request delay
            setTimeout(() => {
                // Show success message overlay
                formSuccess.style.display = 'flex';
                
                // Reset form fields
                contactForm.reset();
                
                // Reset button properties
                submitBtn.disabled = false;
                submitSpan.textContent = 'Send Message';
                submitBtn.style.opacity = '';
            }, 1200);
        }
    });

    // Reset Form button action (inside success message panel)
    resetFormBtn.addEventListener('click', () => {
        formSuccess.style.display = 'none';
        
        // Reset borders
        nameInput.style.borderColor = '';
        emailInput.style.borderColor = '';
        messageInput.style.borderColor = '';
    });
});
