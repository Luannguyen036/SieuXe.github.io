function dich(vanBan, giaTri) {
    return window.apexTranslate ? window.apexTranslate(vanBan, giaTri) : vanBan;
}

(function () {
    var container = document.getElementById("bang-chon-hang");
    var resultBox = document.getElementById("ket-qua-chon-hang");
    var buttons = container ? container.querySelectorAll(".nut-chon-hang[data-hang]") : [];
    var cards = document.querySelectorAll(".the-xe[data-car]");
    var activeBrand = "";

    if (typeof window.apexBrandFilter === "undefined") {
        window.apexBrandFilter = "";
    }

    function brandLabel(value) {
        for (var i = 0; i < buttons.length; i++) {
            if (buttons[i].getAttribute("data-hang") === value) {
                var name = buttons[i].querySelector(".ten-hang");
                return name ? name.textContent.trim() : value;
            }
        }
        return value;
    }

    function countFor(value) {
        var total = 0;
        cards.forEach(function (card) {
            if (!value || card.getAttribute("data-hang") === value) {
                total++;
            }
        });
        return total;
    }

    function renderResult() {
        if (!resultBox) {
            return;
        }
        var count = countFor(activeBrand);
        resultBox.textContent = activeBrand
            ? dich("{brand} · {count} mẫu xe", { brand: brandLabel(activeBrand), count: count })
            : dich("Tất cả hãng xe · {count} mẫu xe", { count: count });
    }

    function refreshCards() {
        window.apexBrandFilter = activeBrand;
        if (typeof window.applyPinnedFilter === "function") {
            window.applyPinnedFilter();
            return;
        }
        cards.forEach(function (card) {
            card.hidden = Boolean(activeBrand) && card.getAttribute("data-hang") !== activeBrand;
        });
    }

    function selectBrand(value) {
        activeBrand = value === "tat-ca" ? "" : value;
        buttons.forEach(function (button) {
            var isActive = button.getAttribute("data-hang") === (activeBrand || "tat-ca");
            button.classList.toggle("dang-chon", isActive);
            button.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        refreshCards();
        renderResult();
        // Đưa danh sách xe vừa lọc vào tầm nhìn.
        var danhSach = document.getElementById("tieu-de-danh-sach-xe");
        if (danhSach) danhSach.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    if (container) {
        container.addEventListener("click", function (event) {
            var target = event.target.closest ? event.target.closest(".nut-chon-hang[data-hang]") : null;
            if (!target) {
                return;
            }
            selectBrand(target.getAttribute("data-hang"));
        });
    }

    document.addEventListener("apexLanguageChanged", function () {
        renderResult();
    });

    renderResult();
})();
