// Hero Slideshow with navigation arrows
const slides = document.querySelectorAll(".slide");
const indicators = document.querySelectorAll(".indicator");
let currentSlide = 0;

function showSlide(index) {
    // Remove active class from all slides and indicators
    slides.forEach(slide => slide.classList.remove("active"));
    if (indicators.length > 0) {
        indicators.forEach(indicator => indicator.classList.remove("active"));
    }
    
    // Add active class to current slide and indicator
    if (slides[index]) {
        slides[index].classList.add("active");
    }
    if (indicators[index]) {
        indicators[index].classList.add("active");
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    showSlide(currentSlide);
}

// Auto-advance slides every 5 seconds
if (slides.length > 0) {
    setInterval(nextSlide, 5000);
    
    // Add navigation arrow listeners
    const prevArrow = document.querySelector('.slide-arrow.prev');
    const nextArrow = document.querySelector('.slide-arrow.next');
    
    if (prevArrow) {
        prevArrow.addEventListener('click', prevSlide);
    }
    if (nextArrow) {
        nextArrow.addEventListener('click', nextSlide);
    }
}

// Click indicators to change slides
indicators.forEach(indicator => {
    indicator.addEventListener('click', () => {
        currentSlide = parseInt(indicator.getAttribute('data-slide'));
        showSlide(currentSlide);
    });
});

// Smooth scroll for anchor links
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

console.log("Couple Closet website loaded successfully!");
