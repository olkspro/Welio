// Age Slider Interactive Widget
document.addEventListener('DOMContentLoaded', function() {
    const ageSlider = document.getElementById('ageSlider');
    const ageValue = document.getElementById('ageValue');
    const nadValue = document.getElementById('nadValue');
    
    if (ageSlider && ageValue && nadValue) {
        ageSlider.addEventListener('input', function() {
            const age = parseInt(this.value);
            ageValue.textContent = age;
            
            // Calculate NAD+ restoration percentage based on age
            // Formula: Higher age = more potential restoration
            // Base: 35 years = 30%, 70 years = 60%
            const baseRestoration = 30;
            const ageFactor = (age - 35) * 0.857; // (60-30)/(70-35) = 0.857 per year
            const restoration = Math.round(baseRestoration + ageFactor);
            
            nadValue.textContent = `+${restoration}%`;
        });
        
        // Initialize on load
        ageSlider.dispatchEvent(new Event('input'));
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#order' && href !== '#cart' && href !== '#login') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // FAQ Accordion functionality (optional enhancement)
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        if (question && answer) {
            // Initially hide answers
            answer.style.display = 'none';
            
            question.style.cursor = 'pointer';
            question.addEventListener('click', function() {
                const isOpen = answer.style.display === 'block';
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        if (otherAnswer) {
                            otherAnswer.style.display = 'none';
                        }
                    }
                });
                
                // Toggle current item
                answer.style.display = isOpen ? 'none' : 'block';
            });
        }
    });
    
    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            header.style.boxShadow = 'none';
        }
        
        lastScroll = currentScroll;
    });
    
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Lazy loading for images (if needed)
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // Mobile menu toggle (if needed)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            navLinks.classList.toggle('mobile-open');
        });
    }
    
    // Form validation for order buttons (placeholder)
    document.querySelectorAll('a[href="#order"]').forEach(link => {
        link.addEventListener('click', function(e) {
            // In a real implementation, this would open an order form
            // For now, we'll just prevent default and show a message
            e.preventDefault();
            alert('Order form would open here. In production, this would redirect to checkout.');
        });
    });
    
    // Animate numbers on scroll (for statistics section)
    const animateValue = (element, start, end, duration) => {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const currentValue = Math.floor(progress * (end - start) + start);
            element.textContent = currentValue + (element.textContent.includes('%') ? '%' : '');
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };
    
    const numberObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const numberCard = entry.target;
                const numberValue = numberCard.querySelector('.number-value');
                if (numberValue && !numberCard.dataset.animated) {
                    const text = numberValue.textContent;
                    const isPercentage = text.includes('%');
                    const isFraction = text.includes('/');
                    
                    if (isPercentage) {
                        const value = parseInt(text);
                        animateValue(numberValue, 0, value, 2000);
                    } else if (isFraction) {
                        // Don't animate fractions
                    } else {
                        const value = parseInt(text);
                        animateValue(numberValue, 0, value, 2000);
                    }
                    
                    numberCard.dataset.animated = 'true';
                }
            }
        });
    }, { threshold: 0.5 });
    
    document.querySelectorAll('.number-card').forEach(card => {
        numberObserver.observe(card);
    });
    
    // Testimonial carousel (optional - if you want rotating testimonials)
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    if (testimonialCards.length > 0) {
        let currentTestimonial = 0;
        
        // Auto-rotate testimonials every 5 seconds (optional)
        // setInterval(() => {
        //     testimonialCards[currentTestimonial].style.opacity = '0.5';
        //     currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        //     testimonialCards[currentTestimonial].style.opacity = '1';
        // }, 5000);
    }
    
    // Add loading state to CTA buttons
    document.querySelectorAll('.cta-btn, .cta-btn-large, .cta-btn-primary').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if (this.href === '#order' || this.href.includes('#order')) {
                // Add loading state
                const originalText = this.textContent;
                this.textContent = 'Loading...';
                this.style.opacity = '0.7';
                this.style.pointerEvents = 'none';
                
                // Reset after 2 seconds (in production, this would be after API call)
                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.opacity = '1';
                    this.style.pointerEvents = 'auto';
                }, 2000);
            }
        });
    });
    
    // Parallax effect for hero section (optional)
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    console.log('Welio NAD+ Landing Page - Scripts Loaded');
});
