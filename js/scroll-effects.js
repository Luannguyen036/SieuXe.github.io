(function () {
    if (
        !("IntersectionObserver" in window)
        || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
        return;
    }

    var revealElements = document.querySelectorAll(
        ".muc-tim-kiem, .muc-gioi-thieu, .tieu-de-bo-suu-tap, .the-xe, .the-thong-tin-trang, .buoc-tiep-theo-lien-he"
    );
    if (!revealElements.length) {
        return;
    }

    document.body.classList.add("bat-hieu-ung-cuon");
    var cardIndex = 0;
    revealElements.forEach(function (element) {
        element.classList.add("hien-khi-cuon");
        if (element.matches(".the-xe, .the-thong-tin-trang")) {
            element.classList.add(cardIndex % 2 === 0 ? "hien-tu-ben-trai" : "hien-tu-ben-phai");
            element.style.setProperty("--scroll-delay", (cardIndex % 3) * 70 + "ms");
            cardIndex++;
        }
    });

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            entry.target.classList.toggle("da-hien", entry.isIntersecting);
        });
    }, {
        threshold: 0.14,
        rootMargin: "0px 0px -36px 0px"
    });

    revealElements.forEach(function (element) {
        observer.observe(element);
    });
})();
