// Initialize all carousels when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeCarousels();
    addKeyboardNavigation();
    addTouchSupport();
});

// Initialize carousel indicators for all carousels
function initializeCarousels() {
    const carouselCount = 5; // Total number of carousels
    
    for (let i = 0; i < carouselCount; i++) {
        createIndicators(i);
    }
}

// Create indicator dots for a specific carousel
function createIndicators(carouselId) {
    const carousel = document.getElementById(`carousel-${carouselId}`);
    const indicators = document.getElementById(`indicators-${carouselId}`);
    
    if (!carousel || !indicators) return;
    
    const images = carousel.querySelectorAll('img');
    
    // Create indicator dots
    images.forEach((img, index) => {
        const dot = document.createElement('span');
        dot.className = `indicator ${index === 0 ? 'active' : ''}`;
        dot.onclick = () => goToSlide(carouselId, index);
        indicators.appendChild(dot);
    });
}

// Show the selected image in a carousel
function showSlide(carouselId, index) {
    const carousel = document.getElementById(`carousel-${carouselId}`);
    const indicators = document.getElementById(`indicators-${carouselId}`);
    
    if (!carousel) return;
    
    const images = carousel.querySelectorAll('img');
    const dots = indicators?.querySelectorAll('.indicator') || [];
    
    // Remove active class from all images and indicators
    images.forEach(img => img.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to selected image and indicator
    if (images[index]) {
        images[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

// Move to the previous image in the carousel
function prevSlide(carouselId) {
    const images = document.querySelectorAll(`#carousel-${carouselId} img`);
    let index = Array.from(images).findIndex(img => img.classList.contains('active'));
    index = (index === 0) ? images.length - 1 : index - 1;
    showSlide(carouselId, index);
}

// Move to the next image in the carousel
function nextSlide(carouselId) {
    const images = document.querySelectorAll(`#carousel-${carouselId} img`);
    let index = Array.from(images).findIndex(img => img.classList.contains('active'));
    index = (index === images.length - 1) ? 0 : index + 1;
    showSlide(carouselId, index);
}

// Go to a specific slide
function goToSlide(carouselId, slideIndex) {
    showSlide(carouselId, slideIndex);
}

// Add keyboard navigation support
function addKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        const focusedCarousel = document.querySelector('.carousel-container:hover');
        if (!focusedCarousel) return;
        
        const carouselId = parseInt(focusedCarousel.querySelector('.carousel').id.split('-')[1]);
        
        if (e.key === 'ArrowLeft') {
            prevSlide(carouselId);
        } else if (e.key === 'ArrowRight') {
            nextSlide(carouselId);
        }
    });
}

// Add touch/swipe support for mobile
function addTouchSupport() {
    const carousels = document.querySelectorAll('.carousel-container');
    
    carousels.forEach((container, carouselId) => {
        let touchStartX = 0;
        let touchEndX = 0;
        
        container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        });
        
        container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe(carouselId);
        });
        
        function handleSwipe(id) {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                // Swipe left - next slide
                nextSlide(id);
            }
            if (touchEndX > touchStartX + swipeThreshold) {
                // Swipe right - previous slide
                prevSlide(id);
            }
        }
    });
}

// Auto-play functionality (optional - uncomment to enable)
/*
function autoPlayCarousels() {
    const carouselCount = 5;
    const autoPlayInterval = 5000; // 5 seconds
    
    setInterval(() => {
        for (let i = 0; i < carouselCount; i++) {
            nextSlide(i);
        }
    }, autoPlayInterval);
}

// Uncomment this line to enable auto-play
// autoPlayCarousels();
*/

// Smooth scroll for navigation links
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

// Add animation on scroll for carousel containers
function animateOnScroll() {
    const carousels = document.querySelectorAll('.carousel-container');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    carousels.forEach(carousel => {
        carousel.style.opacity = '0';
        carousel.style.transform = 'translateY(30px)';
        carousel.style.transition = 'all 0.6s ease';
        observer.observe(carousel);
    });
}

// Initialize animations
animateOnScroll();