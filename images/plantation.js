/**
 * Plantation Project - Main Interaction Script
 * Handles: Nav logic, Scroll Animations, and Form Feedback
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. ACTIVE LINK HIGHLIGHTING
    // Automatically highlights the current page in the navbar
    const highlightActiveNav = () => {
        const currentPage = window.location.pathname.split("/").pop() || "home.html";
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('text-[#4ade80]', 'font-bold');
                link.classList.remove('text-gray-500', 'text-gray-600');
            }
        });
    };

    // 2. SCROLL REVEAL ANIMATION
    // Mimics the smooth "fade-up" effect seen in the video
    const revealOnScroll = () => {
        const observerOptions = {
            threshold: 0.15, // Triggers when 15% of the element is visible
            rootMargin: "0px 0px -50px 0px"
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('opacity-100', 'translate-y-0');
                    entry.target.classList.remove('opacity-0', 'translate-y-10');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Apply to cards and sections
        const scrollElements = document.querySelectorAll('.card-hover, section, .reveal');
        scrollElements.forEach(el => {
            // Initial state (hidden)
            el.classList.add('opacity-0', 'translate-y-10', 'transition-all', 'duration-700', 'ease-out');
            observer.observe(el);
        });
    };

    // 3. FORM HANDLING (Request Demo & Tracking)
    // Provides feedback for the email inputs seen in home.html and trackplant.html
    const handleForms = () => {
        const forms = document.querySelectorAll('form');
        
        forms.forEach(form => {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const submitBtn = form.querySelector('button');
                const emailInput = form.querySelector('input[type="email"]');
                
                if (emailInput && emailInput.value) {
                    // Visual feedback
                    const originalText = submitBtn.innerText;
                    submitBtn.innerText = "Processing...";
                    submitBtn.disabled = true;

                    setTimeout(() => {
                        alert(`Success! We've sent details to ${emailInput.value}`);
                        submitBtn.innerText = originalText;
                        submitBtn.disabled = false;
                        form.reset();
                    }, 1200);
                }
            });
        });
    };

    // 4. DYNAMIC CARE TIP FILTERING (Optional enhancement)
    // If you have a search bar in caretips.html, this filters the cards
    const setupCareSearch = () => {
        const searchInput = document.querySelector('#careSearch');
        if (!searchInput) return;

        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.card-hover');
            
            cards.forEach(card => {
                const title = card.querySelector('h3').innerText.toLowerCase();
                card.style.display = title.includes(term) ? 'block' : 'none';
            });
        });
    };

    // Initialize all functions
    highlightActiveNav();
    revealOnScroll();
    handleForms();
    setupCareSearch();

    console.log("🌿 Plantation AI Engine: Initialized");
});

// Extra: Smooth transition effect when clicking links
window.addEventListener('beforeunload', () => {
    document.body.classList.add('animate-pulse'); // Simple transition hint
});