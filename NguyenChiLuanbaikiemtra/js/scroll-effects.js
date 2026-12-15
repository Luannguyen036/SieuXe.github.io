(function () {
    if (
        !("IntersectionObserver" in window)
        || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    var revealElements = document.querySelectorAll(
        ".search-section, .about-section, .cars-heading, .car-card, .consultation-section, .page-info-card, .contact-next-step"
    );
    if (!revealElements.length) {
        return;
    }

    document.body.classList.add("scroll-effects-enabled");
    var cardIndex = 0;
    revealElements.forEach(function (element) {
        element.classList.add("scroll-reveal");
        if (element.matches(".car-card, .page-info-card")) {
            element.classList.add(cardIndex % 2 === 0 ? "scroll-reveal-from-left" : "scroll-reveal-from-right");
            element.style.setProperty("--scroll-delay", (cardIndex % 3) * 70 + "ms");
            cardIndex++;
        }
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle("is-revealed", entry.isIntersecting);
        });
    }, {
        threshold: 0.14,
        rootMargin: "0px 0px -36px 0px"
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
})();
