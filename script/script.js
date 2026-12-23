// ============================================
// HERO SLIDESHOW FUNCTIONALITY
// ============================================

let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;
let slideInterval;

// Function to show specific slide
function showSlide(index) {
    // Remove active class from all slides and indicators
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // Add active class to current slide and indicator
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
    
    currentSlide = index;
}

// Function to go to next slide
function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// Function to go to previous slide
function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Auto-advance slides every 5 seconds
function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

// Event listeners for navigation buttons
document.querySelector('.hero-nav.next').addEventListener('click', () => {
    nextSlide();
    stopSlideshow();
    startSlideshow(); // Restart timer after manual navigation
});

document.querySelector('.hero-nav.prev').addEventListener('click', () => {
    prevSlide();
    stopSlideshow();
    startSlideshow();
});

// Event listeners for indicators
indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
        showSlide(index);
        stopSlideshow();
        startSlideshow();
    });
});

// Pause slideshow on hover
document.querySelector('.hero').addEventListener('mouseenter', stopSlideshow);
document.querySelector('.hero').addEventListener('mouseleave', startSlideshow);

// Start the slideshow
startSlideshow();

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevSlide();
        stopSlideshow();
        startSlideshow();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
        stopSlideshow();
        startSlideshow();
    }
});

// ============================================
// RANDOMIZE PORTFOLIO GALLERY
// ============================================

function shuffleGallery() {
    const gallery = document.querySelector('.gallery-grid');
    const items = Array.from(gallery.querySelectorAll('.gallery-item'));
    
    // Fisher-Yates shuffle algorithm
    for (let i = items.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [items[i], items[j]] = [items[j], items[i]];
    }
    
    // Clear gallery and append shuffled items
    gallery.innerHTML = '';
    items.forEach((item, index) => {
        // Reset animation delay for shuffled order
        item.style.animationDelay = `${index * 0.1}s`;
        gallery.appendChild(item);
    });
}

// Optional: Add a shuffle button
function addShuffleButton() {
    const portfolio = document.querySelector('.portfolio');
    const title = portfolio.querySelector('.section-title');
    
    const shuffleBtn = document.createElement('button');
    shuffleBtn.className = 'shuffle-button';
    shuffleBtn.innerHTML = '🔀 Shuffle Gallery';
    shuffleBtn.onclick = () => {
        shuffleGallery();
        // Add visual feedback
        shuffleBtn.style.transform = 'rotate(360deg)';
        setTimeout(() => {
            shuffleBtn.style.transform = 'rotate(0deg)';
        }, 600);
    };
    
    title.parentNode.insertBefore(shuffleBtn, title.nextSibling);
}

// Shuffle gallery on page load
document.addEventListener('DOMContentLoaded', () => {
    shuffleGallery();
    
    // Uncomment the line below if you want a shuffle button
    // addShuffleButton();
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION LINKS
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// ACTIVE STATE FOR NAVIGATION LINKS
// ============================================

window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// LAZY LOADING IMAGES
// ============================================

if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// EMAIL LINK HANDLING
// ============================================

document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', function(e) {
        console.log('Email link clicked: ' + this.href);
    });
});

// ============================================
// SCROLL ANIMATIONS FOR ELEMENTS
// ============================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe portfolio items for scroll animations
document.querySelectorAll('.gallery-item, .rate-card').forEach(item => {
    observer.observe(item);
});

// ============================================
// MOBILE MENU TOGGLE (Optional)
// ============================================

function setupMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('nav ul');
    
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
}

setupMobileMenu();

// ============================================
// PAGE LOAD ANIMATION
// ============================================

window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Prevent flash of unstyled content
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.visibility = 'visible';
});


// ============================================
// BOOKING & OTP VERIFICATION FORM HANDLING
// ============================================

document.addEventListener("DOMContentLoaded", () => {
    // IMPORTANT: Replace this URL with your deployed Google Apps Script Web App URL!
    const GAS_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID_HERE/exec";
    
    const bookingForm = document.getElementById("bookingForm");
    
    // If the form doesn't exist on the page, don't run the script
    if (!bookingForm) return;

    const phase1 = document.getElementById("formPhase1");
    const phase2 = document.getElementById("formPhase2");
    const btnRequestOTP = document.getElementById("btnRequestOTP");
    const btnVerifyOTP = document.getElementById("btnVerifyOTP");
    const btnCancelOTP = document.getElementById("btnCancelOTP");
    const formMessage = document.getElementById("formMessage");

    let sessionToken = ""; // Stores the encrypted token temporarily

    // Step 1: Submit Form & Request OTP
    bookingForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        
        const name = document.getElementById("b_name").value;
        const email = document.getElementById("b_email").value;

        btnRequestOTP.textContent = "Sending Code...";
        btnRequestOTP.disabled = true;
        formMessage.textContent = "";

        try {
            const response = await fetch(GAS_URL, {
                method: "POST",
                // Using text/plain prevents strict CORS preflight errors
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify({
                    action: "requestOTP",
                    name: name,
                    email: email
                })
            });

            const result = await response.json();

            if (result.success) {
                sessionToken = result.token; // Save token for verification
                phase1.style.display = "none";
                phase2.style.display = "block";
            } else {
                formMessage.style.color = "red";
                formMessage.textContent = "Error: " + result.error;
            }
        } catch (error) {
            formMessage.style.color = "red";
            formMessage.textContent = "Network error. Please try again.";
        } finally {
            btnRequestOTP.textContent = "Request Booking";
            btnRequestOTP.disabled = false;
        }
    });

    // Step 2: Verify OTP & Dispatch Booking
    btnVerifyOTP.addEventListener("click", async () => {
        const otpInput = document.getElementById("b_otp").value;
        if (!otpInput || otpInput.length !== 6) {
            formMessage.style.color = "red";
            formMessage.textContent = "Please enter a valid 6-digit code.";
            return;
        }

        btnVerifyOTP.textContent = "Verifying...";
        btnVerifyOTP.disabled = true;
        formMessage.textContent = "";

        // Gather all form data
        const payload = {
            action: "submitBooking",
            name: document.getElementById("b_name").value,
            email: document.getElementById("b_email").value,
            phone: document.getElementById("b_phone").value,
            date: document.getElementById("b_date").value,
            pkg: document.getElementById("b_package").value,
            message: document.getElementById("b_message").value,
            userOtp: otpInput,
            token: sessionToken
        };

        try {
            const response = await fetch(GAS_URL, {
                method: "POST",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            if (result.success) {
                phase2.style.display = "none";
                formMessage.style.color = "green";
                formMessage.innerHTML = "<strong>Booking Confirmed!</strong><br>Check your email for the confirmation receipt.";
                bookingForm.reset();
            } else {
                formMessage.style.color = "red";
                formMessage.textContent = "Invalid code. Please try again.";
            }
        } catch (error) {
            formMessage.style.color = "red";
            formMessage.textContent = "Network error. Please try again.";
        } finally {
            btnVerifyOTP.textContent = "Confirm Booking";
            btnVerifyOTP.disabled = false;
        }
    });

    // Handle Back Button
    btnCancelOTP.addEventListener("click", () => {
        phase2.style.display = "none";
        phase1.style.display = "block";
        document.getElementById("b_otp").value = "";
        formMessage.textContent = "";
    });
});

// ============================================
// CONSOLE LOG 
// ============================================

console.log('MAGE ARK Studio - Website Loaded Successfully! 📸');
console.log('Hero Slideshow: Active ✓');
console.log('Portfolio Gallery: Randomized ✓');
console.log('OTP Booking System: Ready ✓');