// ============================================
// FAQ Accordion Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
            const isExpanded = this.getAttribute('aria-expanded') === 'true';
            const answer = this.nextElementSibling;
            
            // Close all other FAQs
            faqQuestions.forEach(q => {
                if (q !== this) {
                    q.setAttribute('aria-expanded', 'false');
                    q.nextElementSibling.style.maxHeight = '0';
                }
            });
            
            // Toggle current FAQ
            this.setAttribute('aria-expanded', !isExpanded);
            
            if (!isExpanded) {
                answer.style.maxHeight = answer.scrollHeight + 'px';
            } else {
                answer.style.maxHeight = '0';
            }
        });
    });
});

// ============================================
// Smooth Scrolling for Anchor Links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Skip if it's just "#"
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Form Handling
// ============================================
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Basic validation
        if (!data.name || !data.email || !data.phone || !data.offer) {
            alert('Please fill in all required fields.');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            alert('Please enter a valid email address.');
            return;
        }
        
        // Phone validation (basic)
        const phoneRegex = /^[\d\s\-\+\(\)]+$/;
        if (!phoneRegex.test(data.phone)) {
            alert('Please enter a valid phone number.');
            return;
        }
        
        // Here you would typically send the data to your server
        // For now, we'll show a success message and log the data
        console.log('Form submission:', data);
        
        // Show success message
        showFormSuccess();
        
        // Reset form
        this.reset();
    });
}

// ============================================
// Form Success Message
// ============================================
function showFormSuccess() {
    const formContainer = document.querySelector('.booking-form-container');
    const form = document.getElementById('bookingForm');
    
    // Create success message
    const successMessage = document.createElement('div');
    successMessage.className = 'form-success';
    successMessage.style.cssText = `
        background: #10b981;
        color: white;
        padding: 1.5rem;
        border-radius: 0.75rem;
        text-align: center;
        margin-top: 1rem;
        box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
    `;
    successMessage.innerHTML = `
        <h3 style="margin-bottom: 0.5rem; color: white;">Thank You!</h3>
        <p style="margin: 0; color: rgba(255, 255, 255, 0.95);">
            We've received your booking request. Our team will contact you shortly to confirm your appointment.
        </p>
    `;
    
    // Hide form temporarily
    form.style.display = 'none';
    
    // Insert success message
    formContainer.insertBefore(successMessage, form);
    
    // Show form again after 5 seconds
    setTimeout(() => {
        successMessage.remove();
        form.style.display = 'block';
    }, 5000);
}

// ============================================
// Scroll Animation (Optional Enhancement)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for fade-in animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.offer-card, .trust-item, .testimonial-card, .step');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ============================================
// Phone Number Formatting (Optional)
// ============================================
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        
        e.target.value = value;
    });
}

// ============================================
// Date Input - Set Minimum Date to Today
// ============================================
const dateInput = document.getElementById('preferred-date');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// ============================================
// Analytics / Tracking (Placeholder)
// ============================================
// Add your analytics tracking here
// Example:
// function trackEvent(eventName, eventData) {
//     if (typeof gtag !== 'undefined') {
//         gtag('event', eventName, eventData);
//     }
//     // Or use your preferred analytics tool
// }

// Track CTA clicks
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        // trackEvent('cta_click', {
        //     'cta_text': this.textContent,
        //     'cta_location': this.closest('section').id || 'unknown'
        // });
    });
});

// Track form submissions
if (bookingForm) {
    bookingForm.addEventListener('submit', function() {
        // trackEvent('form_submit', {
        //     'form_name': 'booking_form',
        //     'offer_selected': document.getElementById('offer').value
        // });
    });
}

