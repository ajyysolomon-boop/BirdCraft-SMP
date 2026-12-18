
// Smooth scrolling for page links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

const worldCarousel = document.querySelector('.world-carousel');

if (worldCarousel) {
    const slides = Array.from(worldCarousel.querySelectorAll('[data-carousel-slide]'));
    const previousButton = worldCarousel.querySelector('[data-carousel-previous]');
    const nextButton = worldCarousel.querySelector('[data-carousel-next]');
    let activeIndex = 0;

    const showSlide = (index) => {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.hidden = !isActive;
            slide.classList.toggle('is-active', isActive);

            if (isActive) {
                slide.setAttribute('aria-current', 'true');
            } else {
                slide.removeAttribute('aria-current');
            }
        });
    };

    previousButton.addEventListener('click', () => showSlide(activeIndex - 1));
    nextButton.addEventListener('click', () => showSlide(activeIndex + 1));
    showSlide(activeIndex);
}
