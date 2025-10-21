// assets/js/script.js

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const dropdowns = document.querySelectorAll('.dropdown');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            this.classList.toggle('fa-bars');
            this.classList.toggle('fa-times');
        });
    }
    
    // Mobile dropdown handling
    if (window.innerWidth <= 768) {
        dropdowns.forEach(dropdown => {
            const link = dropdown.querySelector('a');
            
            link.addEventListener('click', function(e) {
                if (navLinks.classList.contains('active')) {
                    e.preventDefault();
                    dropdown.classList.toggle('active');
                }
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    hamburger.classList.remove('fa-times');
                    hamburger.classList.add('fa-bars');
                }
            }
        });
    });
    
    // Header scroll effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.9)';
            header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        }
    });
    
    // Animation on scroll
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.service-card, .product-card, .gallery-item');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('slide-up');
            }
        });
    };
    
    window.addEventListener('scroll', animateOnScroll);
    // Initial check
    animateOnScroll();
});

// Order page specific functionality
function initOrderPage() {
    const productSelect = document.getElementById('product-select');
    const customQuoteCheckbox = document.getElementById('custom-quote');
    const productDetails = document.getElementById('product-details');
    const productName = document.getElementById('product-name');
    const productDescription = document.getElementById('product-description');
    const productPrice = document.getElementById('product-price');
    
    if (productSelect) {
        productSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const productId = selectedOption.value;
            
            if (productId) {
                productName.value = selectedOption.getAttribute('data-name');
                productDescription.value = selectedOption.getAttribute('data-description');
                productPrice.value = selectedOption.getAttribute('data-price');
                productDetails.style.display = 'block';
            } else {
                productDetails.style.display = 'none';
            }
        });
    }
    
    if (customQuoteCheckbox) {
        customQuoteCheckbox.addEventListener('change', function() {
            if (this.checked) {
                productSelect.disabled = true;
                productSelect.value = '';
                productDetails.style.display = 'none';
                
                // Clear product details
                productName.value = '';
                productDescription.value = '';
                productPrice.value = '';
            } else {
                productSelect.disabled = false;
            }
        });
    }
    
    // WhatsApp order function
    window.sendOrder = function() {
        const name = document.getElementById('customer-name').value;
        const phone = document.getElementById('customer-phone').value;
        const email = document.getElementById('customer-email').value;
        const product = document.getElementById('product-name').value;
        const description = document.getElementById('product-description').value;
        const price = document.getElementById('product-price').value;
        const customQuote = document.getElementById('custom-quote').checked;
        
        if (!name || !phone || !email) {
            alert('Please fill in all required fields');
            return;
        }
        
        let message = `Hello Saintcom Solutions!%0A%0A`;
        message += `I would like to place an order:%0A%0A`;
        message += `Name: ${name}%0A`;
        message += `Phone: ${phone}%0A`;
        message += `Email: ${email}%0A`;
        
        if (customQuote) {
            message += `Request: Custom Quotation%0A`;
        } else if (product) {
            message += `Product: ${product}%0A`;
            message += `Description: ${description}%0A`;
            message += `Price: ${price}%0A`;
        }
        
        message += `%0AThank you!`;
        
        const whatsappUrl = `https://wa.me/254743830389?text=${message}`;
        
        // Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
        
        // Set a flag to reload when returning
        sessionStorage.setItem('reloadOnReturn', 'true');
        
        // Reset form after a delay
        setTimeout(() => {
            document.getElementById('order-form').reset();
            document.getElementById('product-details').style.display = 'none';
        }, 1000);
    };
    
    // Check if we need to reload the page (returning from WhatsApp)
    if (sessionStorage.getItem('reloadOnReturn') === 'true') {
        sessionStorage.removeItem('reloadOnReturn');
        setTimeout(() => {
            window.location.reload();
        }, 500);
    }
}

// Gallery lightbox functionality
function initGallery() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: none;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        cursor: pointer;
    `;
    
    const lightboxImg = document.createElement('img');
    lightboxImg.style.maxWidth = '90%';
    lightboxImg.style.maxHeight = '90%';
    lightboxImg.style.borderRadius = '10px';
    lightboxImg.style.boxShadow = '0 5px 25px rgba(0, 0, 0, 0.5)';
    
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);
    
    galleryItems.forEach(item => {
        item.style.cursor = 'pointer';
        item.addEventListener('click', function() {
            const imgSrc = this.querySelector('img').src;
            lightboxImg.src = imgSrc;
            lightbox.style.display = 'flex';
        });
    });
    
    lightbox.addEventListener('click', function() {
        this.style.display = 'none';
    });
}

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the order page
    if (document.getElementById('order-form')) {
        initOrderPage();
    }
    
    // Check if we're on a gallery page
    if (document.querySelector('.gallery-grid')) {
        initGallery();
    }
});

// Additional JavaScript for new homepage sections

// Statistics Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-count');
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Testimonials Slider
function initTestimonialsSlider() {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const navButtons = document.querySelectorAll('.nav-btn');
    let currentSlide = 0;
    
    function showSlide(index) {
        // Hide all slides
        testimonialCards.forEach(card => {
            card.classList.remove('active');
        });
        
        // Remove active class from all nav buttons
        navButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        // Show current slide and activate corresponding nav button
        testimonialCards[index].classList.add('active');
        navButtons[index].classList.add('active');
        currentSlide = index;
    }
    
    // Add click events to nav buttons
    navButtons.forEach((button, index) => {
        button.addEventListener('click', () => {
            showSlide(index);
        });
    });
    
    // Auto-advance slides every 5 seconds
    setInterval(() => {
        let nextSlide = currentSlide + 1;
        if (nextSlide >= testimonialCards.length) {
            nextSlide = 0;
        }
        showSlide(nextSlide);
    }, 5000);
}

// Initialize all homepage-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the homepage
    if (document.querySelector('.hero')) {
        animateCounters();
        initTestimonialsSlider();
    }
});