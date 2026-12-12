let slideIndex = 0;
let slideTimer = null;

const slides = document.querySelectorAll(".mySlides");
const dots = document.querySelectorAll(".dot");
const track = document.querySelector(".track");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function showSlide(number) {
    if (!slides.length || !track) return;

    slideIndex = (number + slides.length) % slides.length;
    track.style.transform = `translateX(-${slideIndex * 100}%)`;

    dots.forEach((dot, index) => {
        dot.classList.toggle("active", index === slideIndex);
        dot.setAttribute("aria-current", index === slideIndex ? "true" : "false");
    });
}

function stopSlideshow() {
    if (slideTimer !== null) {
        clearInterval(slideTimer);
        slideTimer = null;
    }
}

function startSlideshow() {
    stopSlideshow();

    if (slides.length < 2 || reduceMotion.matches || document.hidden) return;

    slideTimer = setInterval(() => {
        showSlide(slideIndex + 1);
    }, 4000);
}

function changeSlide(amount) {
    showSlide(slideIndex + amount);
    startSlideshow();
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        stopSlideshow();
    } else {
        startSlideshow();
    }
});

reduceMotion.addEventListener?.("change", startSlideshow);

showSlide(0);
startSlideshow();
