/* =====================================
   LOADER
===================================== */
window.addEventListener("load",()=>{

    setTimeout(()=>{

        document.querySelector(".loader")
        .style.display="none";

    },2500);

});

/* =====================================
   STICKY HEADER
===================================== */

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        header.classList.add("active");
    } else {
        header.classList.remove("active");
    }

});

/* =====================================
   COUNTER ANIMATION
===================================== */

const counters = document.querySelectorAll(".counter");

const startCounter = () => {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let count = 0;

        const speed = target / 100;

        const updateCounter = () => {

            if (count < target) {

                count += speed;

                counter.innerText = Math.ceil(count);

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target.toLocaleString();

            }

        };

        updateCounter();

    });

};

const statsSection = document.querySelector(".stats");

let counterStarted = false;

window.addEventListener("scroll", () => {

    if (!statsSection) return;

    const sectionTop = statsSection.offsetTop - 500;

    if (window.scrollY > sectionTop && !counterStarted) {

        startCounter();

        counterStarted = true;

    }

});

/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements = document.querySelectorAll(
    ".feature-card, .vehicle-card, .charge-card, .stat-box, .why-card"
);

function revealOnScroll() {

    revealElements.forEach(el => {

        const windowHeight = window.innerHeight;

        const revealTop = el.getBoundingClientRect().top;

        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* =====================================
   TESTIMONIAL AUTO SLIDER
===================================== */

const testimonials =
document.querySelectorAll(".testimonial");

let currentSlide = 0;

function showTestimonial(index) {

    testimonials.forEach(item => {
        item.style.display = "none";
    });

    if (testimonials[index]) {
        testimonials[index].style.display = "block";
    }

}

if (testimonials.length > 0) {

    showTestimonial(currentSlide);

    setInterval(() => {

        currentSlide++;

        if (currentSlide >= testimonials.length) {
            currentSlide = 0;
        }

        showTestimonial(currentSlide);

    }, 4000);

}

/* =====================================
   SMOOTH NAVIGATION
===================================== */

document.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

/* =====================================
   BACK TO TOP BUTTON
===================================== */

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";

backToTop.classList.add("back-to-top");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";

    } else {

        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

/* =====================================
   HERO BUTTON EFFECT
===================================== */

const buttons = document.querySelectorAll(
    ".primary-btn, .secondary-btn, .nav-btn"
);

buttons.forEach(btn => {

    btn.addEventListener("mouseenter", () => {

        btn.style.transform = "translateY(-5px)";

    });

    btn.addEventListener("mouseleave", () => {

        btn.style.transform = "translateY(0px)";

    });

});

/* =====================================
   FLOATING GLOW EFFECT
===================================== */

const heroImage = document.querySelector(".hero-image img");

if (heroImage) {

    window.addEventListener("mousemove", (e) => {

        const x =
        (window.innerWidth / 2 - e.pageX) / 50;

        const y =
        (window.innerHeight / 2 - e.pageY) / 50;

        heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

    });

}

const vehicle = document.querySelector(".hero-image img");

document.addEventListener("mousemove", (e) => {

    const x = (window.innerWidth / 2 - e.clientX) / 40;
    const y = (window.innerHeight / 2 - e.clientY) / 40;

    vehicle.style.transform =
    `translate(${-x}px, ${-y}px)`;

});

const cards =
document.querySelectorAll(".vehicle-card");

function revealCards(){

    cards.forEach(card => {

        const top =
        card.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            card.classList.add("show");

        }

    });

}

window.addEventListener(
    "scroll",
    revealCards
);

revealCards();


const swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "5",
    spaceBetween: 10,
    loop: true,

    allowTouchMove: true,
    simulateTouch: true,

    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },

    coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 1,
        scale: 0.8,
        slideShadows: false,
    }
});


