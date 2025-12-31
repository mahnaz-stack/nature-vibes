var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto",
    loop: true,

    coverflowEffect: {
        rotate: 45,
        stretch: 0,
        depth: 150,
        modifier: 1.2,
        slideShadows: true,
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    },

    speed: 800, 

    breakpoints: {
        480: {
          coverflowEffect: { rotate: 30, depth: 90},
        },
        768: {
          coverflowEffect: { rotate: 40, depth: 120}
        },
        1024: {
          coverflowEffect: { rotate: 45, depth: 150}
        },
    },
});