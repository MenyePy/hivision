// Currency Toggle Functionality
let currentCurrency = 'USD';
const exchangeRate = 1600; // 1 USD = 1600 NGN (approximate)

const currencyBtn = document.getElementById('currencyBtn');
const currencyText = document.getElementById('currencyText');
const alternateCurrency = document.getElementById('alternateCurrency');

if (currencyBtn) {
    currencyBtn.addEventListener('click', () => {
        const usdPrices = document.querySelectorAll('.usd-price');
        const ngnPrices = document.querySelectorAll('.ngn-price');
        
        if (currentCurrency === 'USD') {
            // Switch to NGN
            currentCurrency = 'NGN';
            currencyText.textContent = 'NGN';
            alternateCurrency.textContent = 'USD';
            
            // Hide USD prices, show NGN prices
            usdPrices.forEach(price => price.style.display = 'none');
            ngnPrices.forEach(price => price.style.display = 'inline');
        } else {
            // Switch to USD
            currentCurrency = 'USD';
            currencyText.textContent = 'USD';
            alternateCurrency.textContent = 'NGN';
            
            // Show USD prices, hide NGN prices
            usdPrices.forEach(price => price.style.display = 'inline');
            ngnPrices.forEach(price => price.style.display = 'none');
        }
    });
}

// Smooth scrolling for anchor links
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

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe course cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.course-card, .feature');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
});

// Highlight active navigation
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        
        if (navLink && scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink.style.color = 'var(--primary-color)';
        } else if (navLink) {
            navLink.style.color = 'var(--text-dark)';
        }
    });
});
