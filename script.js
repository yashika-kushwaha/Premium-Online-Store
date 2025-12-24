// ====================
// DOM ELEMENTS
// ====================
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const searchIcon = document.getElementById('searchIcon');
const searchBar = document.getElementById('searchBar');
const newsletterForm = document.getElementById('newsletterForm');

// ====================
// NAVBAR SCROLL EFFECT
// ====================
window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ====================
// MOBILE MENU TOGGLE
// ====================
mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    searchBar.classList.remove('active');
    
    // Toggle menu icon
    const icon = this.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// ====================
// SEARCH BAR TOGGLE
// ====================
searchIcon.addEventListener('click', function() {
    searchBar.classList.toggle('active');
    navLinks.classList.remove('active');
    
    // Reset mobile menu icon
    const menuIcon = mobileMenuBtn.querySelector('i');
    menuIcon.classList.remove('fa-times');
    menuIcon.classList.add('fa-bars');
});

// Close search bar when clicking outside
document.addEventListener('click', function(event) {
    if (!searchIcon.contains(event.target) && !searchBar.contains(event.target)) {
        searchBar.classList.remove('active');
    }
});

// ====================
// SMOOTH SCROLL FOR NAV LINKS
// ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            // Close mobile menu if open
            navLinks.classList.remove('active');
            const menuIcon = mobileMenuBtn.querySelector('i');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
            
            // Scroll to target
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// ====================
// NEWSLETTER FORM HANDLING
// ====================
newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const emailInput = this.querySelector('input[type="email"]');
    const email = emailInput.value.trim();
    
    if (!email) {
        showNotification('Please enter your email address', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    showNotification('Thank you for subscribing! Check your email for confirmation.', 'success');
    emailInput.value = '';
    
    // In a real application, you would send the data to a server here
    console.log('Newsletter subscription:', email);
});

// ====================
// COUNTDOWN TIMER FOR OFFER
// ====================
function updateCountdown() {
    // Set the target date (2 days from now)
    const now = new Date();
    const targetDate = new Date(now);
    targetDate.setDate(now.getDate() + 2);
    targetDate.setHours(12, 45, 30, 0); // Set to match initial display
    
    const timeDifference = targetDate - now;
    
    if (timeDifference <= 0) {
        // Offer expired
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    // Calculate time components
    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);
    
    // Update display
    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

// Update countdown every second
setInterval(updateCountdown, 1000);

// ====================
// CART INTERACTIONS
// ====================
document.getElementById('cartIcon').addEventListener('click', function() {
    showNotification('Cart functionality would open here', 'info');
});

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.closest('.product-card').querySelector('.product-name').textContent;
        showNotification(`"${productName}" added to cart!`, 'success');
        
        // Update cart count
        const cartCount = document.querySelector('.cart-count');
        let currentCount = parseInt(cartCount.textContent);
        cartCount.textContent = currentCount + 1;
        
        // Add animation to cart icon
        const cartIcon = document.getElementById('cartIcon');
        cartIcon.classList.add('pulse');
        setTimeout(() => {
            cartIcon.classList.remove('pulse');
        }, 500);
    });
});

// ====================
// WEBSITE BAR CLICK
// ====================
document.querySelector('.website-bar').addEventListener('click', function() {
    showNotification('Redirecting to www.yoursite.com', 'info');
    // In a real implementation, this would redirect to the website
    // window.open('https://www.yoursite.com', '_blank');
});

// ====================
// HELPER FUNCTIONS
// ====================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Remove any existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

// ====================
// ADDITIONAL STYLES FOR JS ELEMENTS
// ====================
const style = document.createElement('style');
style.textContent = `
    .notification {
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 9999;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 350px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification.success {
        background-color: #4CAF50;
    }
    
    .notification.error {
        background-color: #F44336;
    }
    
    .notification.info {
        background-color: #2196F3;
    }
    
    .pulse {
        animation: pulse 0.5s ease;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.1); }
        100% { transform: scale(1); }
    }
`;
document.head.appendChild(style);

// ====================
// INITIALIZE ON LOAD
// ====================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize countdown
    updateCountdown();
    
    // Add active class to current nav link based on scroll position
    function highlightNavLink() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let currentSection = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', highlightNavLink);
    
    // Initialize with active home link
    highlightNavLink();
});