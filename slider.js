document.addEventListener("DOMContentLoaded", () => {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    const image = hero.querySelector(".hero-image img");
    const info = hero.querySelector(".hero-info");
    const label = hero.querySelector(".hero-label");
    const title = hero.querySelector(".hero-info h1");
    const author = hero.querySelector(".hero-author");
    const link = hero.querySelector(".hero-button");
    const prevButton = hero.querySelector(".arrow[aria-label='Предыдущая выставка']");
    const nextButton = hero.querySelector(".arrow[aria-label='Следующая выставка']");
    const dotsContainer = hero.querySelector(".hero-dots");

    if (!image || !info || !label || !title || !author || !link ||
        !prevButton || !nextButton || !dotsContainer) return;

    const slides = [
        {
            image: "images/hero.jpg",
            alt: "Современная художественная выставка",
            label: "ВЫСТАВКИ НЕДЕЛИ",
            title: "Хрустальные сапоги",
            author: "Иван Горшков",
            url: "#"
        },
        {
            image: "images/exhibition-1.png",
            alt: "Световая инсталляция в галерее",
            label: "ВЫСТАВКИ НЕДЕЛИ",
            title: "«Свет между нами»",
            author: "Эрарта",
            url: "#"
        },
        {
            image: "images/exhibition-2.png",
            alt: "Современная скульптура",
            label: "ВЫСТАВКИ НЕДЕЛИ",
            title: "«Форма присутствия»",
            author: "Манеж",
            url: "#"
        },
        {
            image: "images/exhibition-3.png",
            alt: "Инсталляция с тканью",
            label: "ВЫСТАВКИ НЕДЕЛИ",
            title: "«Тихая архитектура»",
            author: "Севкабель Порт",
            url: "#"
        },
        {
            image: "images/exhibition-4.png",
            alt: "Выставка цифрового искусства",
            label: "ВЫСТАВКИ НЕДЕЛИ",
            title: "«Город в отражениях»",
            author: "Новая Голландия",
            url: "#"
        }
    ];

    let currentSlide = 0;

    const dots = slides.map((slide, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "hero-dot";
        dot.setAttribute("aria-label", `Перейти к слайду ${index + 1}`);
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);
        return dot;
    });

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        const slide = slides[currentSlide];

        image.classList.add("is-changing");
        info.classList.add("is-changing");

        window.setTimeout(() => {
            image.src = slide.image;
            image.alt = slide.alt;
            label.textContent = slide.label;
            title.textContent = slide.title;
            author.textContent = slide.author;
            link.href = slide.url;

            dots.forEach((dot, dotIndex) => {
                const isActive = dotIndex === currentSlide;
                dot.classList.toggle("active", isActive);
                dot.setAttribute("aria-current", isActive ? "true" : "false");
            });

            image.classList.remove("is-changing");
            info.classList.remove("is-changing");
        }, 120);
    }

    prevButton.addEventListener("click", () => showSlide(currentSlide - 1));
    nextButton.addEventListener("click", () => showSlide(currentSlide + 1));

    hero.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") showSlide(currentSlide - 1);
        if (event.key === "ArrowRight") showSlide(currentSlide + 1);
    });

    showSlide(0);
});
