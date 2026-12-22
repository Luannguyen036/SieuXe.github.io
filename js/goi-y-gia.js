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


(function () {
    var grid = document.querySelector(".trang-san-pham-noi-bat .luoi-xe");
    if (!grid) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll(".the-xe[data-car]"));
    var search = document.getElementById("tim-xe");
    var sort = document.getElementById("sap-xep-xe");
    var count = document.getElementById("ket-qua-tim-xe");
    var originalOrder = cards.slice();
    var detail = window.carDetailsData || {};
    function price(card) { var d = detail[card.getAttribute("data-car")]; return d && Number(d.priceEUR) > 0 ? Number(d.priceEUR) : null; }
    function power(card) { var d = detail[card.getAttribute("data-car")]; if (!d) return null; var n = String(d.power || "").match(/[\d,.]+/); if (!n) return null; var value = Number(n[0].replace(/,/g, "")); return /\bhp\b/i.test(d.power) ? value / 1.014 : value; }
    function apply() {
        var q = (search.value || "").trim().toLocaleLowerCase();
        cards.forEach(function (card) { var hay = (card.innerText + " " + (card.getAttribute("data-hang") || "")).toLocaleLowerCase(); var brand = window.apexBrandFilter || ""; card.hidden = (!!q && hay.indexOf(q) < 0) || (!!brand && card.getAttribute("data-hang") !== brand); });
        var mode = sort.value;
        cards.sort(function (a,b) {
            if (mode === "default") return originalOrder.indexOf(a)-originalOrder.indexOf(b);
            var av = mode === "price" ? price(a) : power(a), bv = mode === "price" ? price(b) : power(b);
            if (mode === "price") { if (av === null) return bv === null ? 0 : 1; if (bv === null) return -1; return av-bv; }
            if (av === null) return bv === null ? 0 : 1; if (bv === null) return -1; return bv-av;
        });
        cards.forEach(function (card) { grid.appendChild(card); });
        count.textContent = cards.filter(function(c){return !c.hidden;}).length + " xe phù hợp";
    }
    if(search) search.addEventListener("input",apply); if(sort) sort.addEventListener("change",apply);
    var selectors = Array.prototype.slice.call(document.querySelectorAll(".chon-xe-so-sanh-mau"));
    var table = document.querySelector(".bang-so-sanh");
    if (selectors.length && table) {
        var entries = cards.map(function(card){return {id:card.getAttribute("data-car"), name:card.querySelector("h3") ? card.querySelector("h3").textContent.trim() : card.getAttribute("data-car"), brand:card.getAttribute("data-hang") || "", price:price(card), power:power(card), priceText:(card.querySelector(".gia-xe")||{}).textContent || "—", powerText:(detail[card.getAttribute("data-car")]||{}).power || "—"};});
        selectors.forEach(function(sel,i){ entries.forEach(function(car){var o=document.createElement("option");o.value=car.id;o.textContent=car.name;sel.appendChild(o);}); sel.value=(entries[i]||entries[0]||{}).id || ""; });
        function drawComparison(){ var chosen=selectors.map(function(sel){return entries.find(function(c){return c.id===sel.value;})||entries[0];}); var head=table.querySelector("thead"); var body=table.querySelector("tbody");
            head.innerHTML="<tr><th scope=\"col\">Thông số</th>"+chosen.map(function(c){return "<th scope=\"col\">"+(c?c.name:"—")+"</th>";}).join("")+"</tr>";
            var rows=[["Hãng",function(c){return c.brand;}],["Giá tham khảo",function(c){return c.priceText;}],["Công suất (PS)",function(c){return c.power===null?"—":Math.round(c.power)+" PS";}]];
            body.innerHTML=rows.map(function(row){return "<tr><th scope=\"row\">"+row[0]+"</th>"+chosen.map(function(c){return "<td>"+(c?row[1](c):"—")+"</td>";}).join("")+"</tr>";}).join("");
        }
        selectors.forEach(function(sel){sel.addEventListener("change",drawComparison);}); drawComparison();
    }
})();
