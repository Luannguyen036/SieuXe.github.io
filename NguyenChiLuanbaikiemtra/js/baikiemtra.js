function goiYHangXe() {
    var hangXe = document.getElementById("brandSelect").value;
    var giaTu = parseFloat(document.getElementById("minPrice").value);
    var giaDen = parseFloat(document.getElementById("maxPrice").value);
    var ketQua = document.getElementById("recommendation");

    if (isNaN(giaTu) || isNaN(giaDen) || giaTu < 0 || giaDen < 0) {
        alert("Vui lòng nhập giá từ và giá đến hợp lệ!");
        return;
    }

    if (giaTu > giaDen) {
        alert("Giá từ không được lớn hơn giá đến!");
        return;
    }

    var goiY = "";

    if ((hangXe === "Tất cả" || hangXe === "McLaren") && giaDen > 80) {
        goiY += "<p><strong>McLaren</strong> — Solus GT có giá công bố ban đầu trên £2,5 triệu, tương đương trên 80 tỷ đồng theo tỷ giá tham khảo.</p>";
    }
    if ((hangXe === "Tất cả" || hangXe === "Bugatti") && giaDen >= 106.7 && giaTu <= 106.7) {
        goiY += "<p><strong>Bugatti</strong> — Tourbillon có giá khởi điểm khoảng 106,7 tỷ đồng trước thuế theo tỷ giá tham khảo.</p>";
    }
    if ((hangXe === "Tất cả" || hangXe === "Pagani") && giaDen >= 140 && giaTu <= 180) {
        goiY += "<p><strong>Pagani</strong> — Huayra Imola có giá công bố ban đầu khoảng 140,4 tỷ đồng, chưa tính thuế.</p>";
    }
    if (hangXe === "Lamborghini") {
        goiY += "<p><strong>Lamborghini</strong> — có Aventador SVJ và Veneno Roadster trong bộ sưu tập, nhưng trang chưa có giá công khai để đối chiếu ngân sách.</p>";
    } else if (hangXe === "Tất cả") {
        goiY += "<p>Lamborghini có trong bộ sưu tập, nhưng các mẫu đang hiển thị ghi giá liên hệ nên chưa thể so khớp ngân sách.</p>";
    }

    if (goiY === "") {
        ketQua.innerHTML = "Chưa tìm thấy hãng phù hợp với lựa chọn này. Bạn hãy thử khoảng giá khác.";
    } else {
        ketQua.innerHTML = "<strong>Gợi ý cho bạn:</strong>" + goiY;
    }
}

document.getElementById("brandForm").onsubmit = function (event) {
    event.preventDefault();
    goiYHangXe();
};

document.querySelectorAll(".brand-card").forEach(function (theButton) {
    theButton.onclick = function () {
        document.getElementById("brandSelect").value = theButton.getAttribute("data-brand");
        document.getElementById("brandSelect").focus();
    };
});

var heroSlides = document.querySelectorAll(".hero-slide");
var heroCounter = document.getElementById("heroCounter");
var heroCurrent = 0;
var heroTimer;

function showHeroSlide(index) {
    heroCurrent = (index + heroSlides.length) % heroSlides.length;

    for (var i = 0; i < heroSlides.length; i++) {
        heroSlides[i].classList.remove("active");
    }

    heroSlides[heroCurrent].classList.add("active");
    heroCounter.innerText = "0" + (heroCurrent + 1) + " / 0" + heroSlides.length;
}

function startHeroCarousel() {
    clearInterval(heroTimer);

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroTimer = setInterval(function () {
            showHeroSlide(heroCurrent + 1);
        }, 5000);
    }
}

document.getElementById("heroPrevious").onclick = function () {
    showHeroSlide(heroCurrent - 1);
    startHeroCarousel();
};

document.getElementById("heroNext").onclick = function () {
    showHeroSlide(heroCurrent + 1);
    startHeroCarousel();
};

var heroBanner = document.querySelector(".hero-banner");

heroBanner.onfocusin = function () {
    clearInterval(heroTimer);
};
heroBanner.onfocusout = function (event) {
    if (!this.contains(event.relatedTarget)) {
        startHeroCarousel();
    }
};

startHeroCarousel();

var spinViewer = document.getElementById("carSpinViewer");
var spinFrames = [
    "../images/777-view-01.png",
    "../images/777-view-05.png",
    "../images/777-view-02.png",
    "../images/777-view-06.png",
    "../images/777-view-04.png",
    "../images/777-view-03.png",
    "../images/777-view-07.png"
];
for (var frameIndex = 0; frameIndex < spinFrames.length; frameIndex++) {
    var preloadedFrame = new Image();
    preloadedFrame.src = spinFrames[frameIndex];
}
var tourbillonFrames = [];
for (var tourbillonAngle = 1; tourbillonAngle <= 20; tourbillonAngle++) {
    tourbillonFrames.push("../images/tourbillon-frame-" + ("0" + tourbillonAngle).slice(-2) + ".jpg");
}
var aventadorFrames = [
    "../images/aventador-svj-1.jpg",
    "../images/aventador-svj-2.jpg",
    "../images/aventador-svj-3.jpg",
    "../images/aventador-svj-4.jpg"
];
var venenoFrames = [
    "../images/veneno-roadster-1.jpg",
    "../images/veneno-roadster-2.jpg",
    "../images/veneno-roadster-3.jpg",
    "../images/veneno-roadster-4.jpg"
];
var mclarenSolusFrames = [
    "../images/mclaren-solus-1.jpg",
    "../images/mclaren-solus-2.jpg",
    "../images/mclaren-solus-3.jpg",
    "../images/mclaren-solus-4.jpg"
];
var bugattiMistralFrames = [
    "../images/bugatti-mistral-front.jpg",
    "../images/bugatti-mistral-side.jpg",
    "../images/bugatti-mistral-rear.jpg",
    "../images/bugatti-mistral-interior.jpg"
];
var paganiImolaFrames = [
    "../images/pagani-imola-1.jpg",
    "../images/pagani-imola-2.jpg",
    "../images/pagani-imola-3.jpg",
    "../images/pagani-imola-4.jpg"
];
var turntableFramesByCar = {
    "777": spinFrames,
    "tourbillon": tourbillonFrames,
    "aventador": aventadorFrames,
    "veneno": venenoFrames,
    "mclaren-solus": mclarenSolusFrames,
    "bugatti-mistral": bugattiMistralFrames,
    "pagani-imola": paganiImolaFrames
};
var turntableFrameIndexes = Object.create(null);
var carDetailsDialog = document.getElementById("carDetails");
var detailsHero = document.getElementById("detailsHero");
var detailsImage = document.getElementById("detailsImage");
var turntableCanvas = document.getElementById("turntableCanvas");
var turntableContext = turntableCanvas.getContext("2d");
var turntableAngle = document.getElementById("turntableAngle");
var turntableAngleBadge = document.getElementById("turntableAngleBadge");
var turntableHint = document.getElementById("turntableHint");
var turntableControls = document.getElementById("turntableControls");
var turntableStatus = document.getElementById("turntableStatus");
var turntableImageCache = Object.create(null);
var activeTurntableCar = null;
var activeTurntableFrames = [];
var activeTurntableImages = [];
var turntableCurrentFrame = 0;
var carDetailsData = {
    "777": {
        brand: "777 MOTORS · TRACK-ONLY HYPERCAR",
        name: "777 Hypercar",
        tagline: "Siêu xe đường đua giới hạn, tập trung tối đa vào cảm giác lái và khí động học.",
        price: "Giá theo cấu hình · liên hệ",
        priceEUR: null,
        topSpeed: "370",
        speedNote: "THÔNG SỐ CÔNG BỐ",
        speedValue: 370,
        power: "730 CV",
        acceleration: "2,8 giây",
        specifications: [
            ["Động cơ", "V8 hút khí tự nhiên"],
            ["Dung tích", "4.0L"],
            ["Mô-men xoắn", "790 Nm"],
            ["Hộp số", "Tuần tự 6 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Trọng lượng khô", "Khoảng 900 kg"],
            ["Số lượng", "Giới hạn 7 chiếc"],
            ["Sử dụng", "Chỉ dành cho đường đua"]
        ]
    },
    "tourbillon": {
        brand: "BUGATTI · V16 HYBRID",
        name: "Tourbillon",
        tagline: "Thiết kế Bugatti thế hệ mới, kết hợp động cơ V16 hút khí tự nhiên và hệ truyền động điện.",
        price: "Từ khoảng €3,8 triệu trước thuế",
        priceEUR: 3800000,
        topSpeed: "445",
        speedNote: "KHI DÙNG SPEED KEY",
        speedValue: 445,
        power: "1.800 PS",
        acceleration: "Dưới 2 giây",
        specifications: [
            ["Động cơ", "V16 hút khí tự nhiên"],
            ["Dung tích", "8.3L"],
            ["Hệ thống hybrid", "3 mô-tơ điện"],
            ["Công suất kết hợp", "1.800 PS"],
            ["Hộp số", "Ly hợp kép 8 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Số lượng", "250 chiếc"],
            ["Tăng tốc", "0–100 km/h dưới 2 giây"]
        ]
    },
    "bugatti-mistral": {
        brand: "BUGATTI · W16 ROADSTER · SUR MESURE",
        name: "W16 Mistral",
        tagline: "Bugatti W16 Mistral với phối màu cá nhân hóa Sur Mesure; giá riêng của chiếc xe trong ảnh chưa được công bố.",
        price: "Liên hệ để nhận báo giá",
        priceSecondary: "Giá bản tùy biến này chưa được công bố",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "420",
        speedNote: "KM/H · THÔNG SỐ BẢN TIÊU CHUẨN",
        speedValue: 420,
        power: "1.600 PS",
        acceleration: "2,4 giây",
        specifications: [
            ["Động cơ", "W16 8.0L, 4 bộ tăng áp"],
            ["Công suất", "1.600 PS"],
            ["Mô-men xoắn", "1.600 Nm"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "Khoảng 2,4 giây"],
            ["Tốc độ tối đa", "420 km/h"],
            ["Số lượng W16 Mistral", "Giới hạn 99 chiếc"],
            ["Lưu ý", "Thông số bản tiêu chuẩn; cấu hình Sur Mesure có thể khác"]
        ]
    },
    "pagani-imola": {
        brand: "PAGANI · V12 TWIN-TURBO",
        name: "Huayra Imola",
        tagline: "Phiên bản hiệu năng cao của Huayra, mang động cơ V12 tăng áp kép và thiết kế khí động học chuyên biệt.",
        price: "Khoảng €5 triệu (giá công bố ban đầu)",
        priceSecondary: "Giá xe sưu tầm hiện tại tùy tình trạng và thị trường",
        priceEUR: 5000000,
        topSpeed: "370",
        speedNote: "KM/H · THAM KHẢO",
        speedValue: 370,
        power: "838 CV",
        acceleration: "Khoảng 2,7 giây",
        specifications: [
            ["Động cơ", "V12 6.0L tăng áp kép"],
            ["Công suất", "838 CV"],
            ["Mô-men xoắn", "1.100 Nm"],
            ["Hộp số", "Tuần tự 7 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "Khoảng 2,7 giây"],
            ["Tốc độ tối đa", "Khoảng 370 km/h"],
            ["Số lượng", "Giới hạn 5 chiếc"],
            ["Giá tham khảo", "Khoảng €5 triệu tại thời điểm ra mắt"]
        ]
    },
    "aventador": {
        brand: "LAMBORGHINI · V12 TỰ NHIÊN HÚT KHÍ",
        name: "Aventador SVJ (LP770-4)",
        tagline: "Siêu xe V12 tập trung vào hiệu năng đường đua với hệ dẫn động bốn bánh.",
        price: "Liên hệ để nhận báo giá",
        priceEUR: null,
        topSpeed: "350+",
        speedNote: "TỐC ĐỘ TỐI ĐA",
        speedValue: 350,
        power: "770 CV",
        acceleration: "2,8 giây",
        specifications: [
            ["Động cơ", "V12 hút khí tự nhiên"],
            ["Dung tích", "6.5L"],
            ["Công suất", "770 CV tại 8.500 vòng/phút"],
            ["Mô-men xoắn", "720 Nm tại 6.750 vòng/phút"],
            ["Hộp số", "ISR 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,8 giây"],
            ["Tốc độ tối đa", "Trên 350 km/h"]
        ]
    },
    "veneno": {
        brand: "LAMBORGHINI · V12 ROADSTER",
        name: "Veneno Roadster",
        tagline: "Roadster giới hạn với động cơ V12 hút khí tự nhiên và thiết kế khí động học cực đoan.",
        price: "Liên hệ để nhận báo giá",
        priceEUR: null,
        topSpeed: "355",
        speedNote: "TỐC ĐỘ TỐI ĐA CÔNG BỐ",
        speedValue: 355,
        power: "750 CV",
        acceleration: "2,9 giây",
        specifications: [
            ["Động cơ", "V12 hút khí tự nhiên"],
            ["Dung tích", "6.5L"],
            ["Công suất", "750 CV"],
            ["Mô-men xoắn", "690 Nm"],
            ["Hộp số", "ISR 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,9 giây"],
            ["Tốc độ tối đa", "355 km/h"]
        ]
    },
    "mclaren-solus": {
        brand: "MCLAREN · V10 TRACK-ONLY",
        name: "Solus GT",
        tagline: "Hypercar một chỗ ngồi chỉ dành cho đường đua, phát triển từ concept Vision GT.",
        price: "Từ hơn £2,5 triệu (giá công bố ban đầu)",
        priceSecondary: "25 xe đã bán hết; giá mua lại cần xác nhận",
        cardPrice: "Giá ban đầu: > £2,5 triệu",
        priceEUR: null,
        topSpeed: "322+",
        speedNote: "KM/H · THAM KHẢO",
        speedValue: 322,
        power: "840 PS",
        acceleration: "2,5 giây",
        specifications: [
            ["Động cơ", "V10 hút khí tự nhiên"],
            ["Dung tích", "5.2L"],
            ["Công suất", "840 PS (khoảng 829 bhp)"],
            ["Mô-men xoắn", "650 Nm"],
            ["Hộp số", "Tuần tự 7 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "Khoảng 2,5 giây"],
            ["Tốc độ tối đa", "Trên 322 km/h"],
            ["Khối lượng khô", "Khoảng 935 kg"],
            ["Lực ép khí động học", "Tối đa khoảng 1.200 kg ở 150 mph"],
            ["Số lượng", "25 chiếc · đã bán hết"],
            ["Sử dụng", "Chỉ dành cho đường đua"]
        ]
    }
};

var EUR_TO_USD_RATE = 1.08;
var USD_TO_VND_RATE = 26000;
var usdFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
});
var vndFormatter = new Intl.NumberFormat("vi-VN", {
    maximumFractionDigits: 0
});
var pinnedStorageKey = "apexMotorsPinnedCars";
var pinnedCars = Object.create(null);
var pinnedCountElement = document.getElementById("pinnedCount");
var pinnedLink = document.getElementById("pinnedLink");
var pinnedEmptyMessage = document.getElementById("pinnedEmpty");
var showPinnedOnly = new URLSearchParams(window.location.search).get("favorites") === "1";

function loadPinnedCars() {
    try {
        var savedCars = JSON.parse(localStorage.getItem(pinnedStorageKey) || "[]");
        if (!Array.isArray(savedCars)) {
            throw new TypeError("Saved pinned cars must be an array.");
        }

        savedCars.forEach(function (carId) {
            if (carDetailsData[carId]) {
                pinnedCars[carId] = true;
            }
        });
    } catch (error) {
        console.error("Could not load pinned cars from local storage.", error);
    }
}

function savePinnedCars() {
    try {
        localStorage.setItem(pinnedStorageKey, JSON.stringify(Object.keys(pinnedCars)));
    } catch (error) {
        console.error("Could not save pinned cars to local storage.", error);
    }
}

function getCarSalesPrice(carData) {
    if (typeof carData.priceEUR !== "number" || !isFinite(carData.priceEUR)) {
        return null;
    }

    var usd = Math.round(carData.priceEUR * EUR_TO_USD_RATE);
    return {
        usd: usd,
        vnd: Math.round(usd * USD_TO_VND_RATE)
    };
}

function formatUSD(amount) {
    return usdFormatter.format(amount) + " USD";
}

function formatVND(amount) {
    return vndFormatter.format(Math.round(amount)) + " ₫";
}

function updatePinnedCount() {
    var count = Object.keys(pinnedCars).length;
    pinnedCountElement.textContent = String(count);
    pinnedLink.setAttribute("aria-label", "Xe đã ghim, " + count + " xe");
}

function applyPinnedFilter() {
    var visibleCount = 0;
    document.querySelectorAll(".car-card[data-car]").forEach(function (card) {
        var isVisible = !showPinnedOnly || Boolean(pinnedCars[card.getAttribute("data-car")]);
        card.hidden = !isVisible;
        if (isVisible) {
            visibleCount++;
        }
    });

    if (pinnedEmptyMessage) {
        pinnedEmptyMessage.hidden = !showPinnedOnly || visibleCount > 0;
    }

    var carsTitle = document.getElementById("carsTitle");
    if (carsTitle) {
        carsTitle.textContent = showPinnedOnly ? "Những xe bạn đã ghim" : "Những mẫu xe nổi bật";
    }

    var pinnedLabel = pinnedLink.querySelector(".pinned-link-label");
    pinnedLabel.textContent = showPinnedOnly ? "Tất cả xe" : "Xe đã ghim";
    pinnedLink.setAttribute(
        "aria-label",
        showPinnedOnly ? "Hiển thị tất cả xe" : "Xe đã ghim, " + Object.keys(pinnedCars).length + " xe"
    );
    pinnedLink.href = showPinnedOnly
        ? "index.html#bo-suu-tap"
        : "index.html?favorites=1#bo-suu-tap";
}

function renderSalesCards() {
    document.querySelectorAll(".car-card[data-car]").forEach(function (card) {
        var carId = card.getAttribute("data-car");
        var carData = carDetailsData[carId];
        var caption = card.querySelector(".car-caption");
        var detailsButton = caption.querySelector(".car-details-trigger");
        var salesPrice = getCarSalesPrice(carData);
        var priceElement = document.createElement("div");
        priceElement.className = "car-card-price";

        if (salesPrice) {
            var priceVnd = document.createElement("span");
            var priceUsd = document.createElement("span");
            priceVnd.textContent = "≈ " + formatVND(salesPrice.vnd);
            priceUsd.textContent = "≈ " + formatUSD(salesPrice.usd);
            priceElement.appendChild(priceVnd);
            priceElement.appendChild(priceUsd);
        } else {
            priceElement.textContent = carData.cardPrice || "Giá: Liên hệ báo giá";
            priceElement.classList.add("is-contact-price");
        }

        var pinButton = document.createElement("button");
        pinButton.className = "car-pin-button";
        pinButton.type = "button";
        var isPinned = Boolean(pinnedCars[carId]);
        pinButton.classList.toggle("is-pinned", isPinned);
        pinButton.textContent = isPinned ? "♥ ĐÃ GHIM" : "♡ GHIM XE";
        pinButton.setAttribute("aria-pressed", String(isPinned));
        pinButton.setAttribute("aria-label", (isPinned ? "Bỏ ghim " : "Ghim ") + carData.name);
        pinButton.onclick = function () {
            var isPinnedNow = !pinnedCars[carId];
            if (isPinnedNow) {
                pinnedCars[carId] = true;
            } else {
                delete pinnedCars[carId];
            }

            pinButton.classList.toggle("is-pinned", isPinnedNow);
            pinButton.textContent = isPinnedNow ? "♥ ĐÃ GHIM" : "♡ GHIM XE";
            pinButton.setAttribute("aria-pressed", String(isPinnedNow));
            pinButton.setAttribute(
                "aria-label",
                (isPinnedNow ? "Bỏ ghim " : "Ghim ") + carData.name
            );
            savePinnedCars();
            updatePinnedCount();
            applyPinnedFilter();
        };

        caption.insertBefore(priceElement, detailsButton);
        caption.insertBefore(pinButton, detailsButton);
    });
}

loadPinnedCars();
renderSalesCards();
updatePinnedCount();
applyPinnedFilter();

var detailsOpener = null;
var turntableAngleButtons = turntableControls.querySelectorAll("button[data-angle]");

function resizeTurntableCanvas() {
    var bounds = turntableCanvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) {
        return;
    }

    var pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    turntableCanvas.width = Math.round(bounds.width * pixelRatio);
    turntableCanvas.height = Math.round(bounds.height * pixelRatio);
    turntableContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    drawTurntableFrame();
}

function drawTurntableFrame() {
    if (!activeTurntableFrames.length || turntableCanvas.hidden) {
        return;
    }

    var width = turntableCanvas.clientWidth;
    var height = turntableCanvas.clientHeight;
    if (!width || !height) {
        return;
    }

    turntableContext.clearRect(0, 0, width, height);
    var backdrop = turntableContext.createRadialGradient(
        width * 0.5,
        height * 0.48,
        0,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.8
    );
    backdrop.addColorStop(0, "#20232b");
    backdrop.addColorStop(0.55, "#0b0d12");
    backdrop.addColorStop(1, "#030405");
    turntableContext.fillStyle = backdrop;
    turntableContext.fillRect(0, 0, width, height);

    var floorGlow = turntableContext.createRadialGradient(
        width * 0.5,
        height * 0.78,
        0,
        width * 0.5,
        height * 0.78,
        width * 0.46
    );
    floorGlow.addColorStop(0, "rgba(120, 132, 155, 0.18)");
    floorGlow.addColorStop(1, "rgba(8, 10, 14, 0)");
    turntableContext.fillStyle = floorGlow;
    turntableContext.fillRect(0, height * 0.5, width, height * 0.5);

    turntableContext.save();
    turntableContext.strokeStyle = "rgba(255, 255, 255, 0.12)";
    turntableContext.lineWidth = 1;
    turntableContext.beginPath();
    turntableContext.ellipse(width * 0.5, height * 0.79, width * 0.36, height * 0.075, 0, 0, Math.PI * 2);
    turntableContext.stroke();
    turntableContext.strokeStyle = "rgba(255, 110, 75, 0.2)";
    turntableContext.beginPath();
    turntableContext.ellipse(width * 0.5, height * 0.79, width * 0.29, height * 0.055, 0, 0, Math.PI * 2);
    turntableContext.stroke();
    turntableContext.restore();

    var image = activeTurntableImages[turntableCurrentFrame];
    if (!image || !image.complete || !image.naturalWidth) {
        return;
    }

    var scale = Math.min(
        width * 0.94 / image.naturalWidth,
        height * 0.82 / image.naturalHeight
    );
    var imageWidth = image.naturalWidth * scale;
    var imageHeight = image.naturalHeight * scale;
    turntableContext.drawImage(
        image,
        (width - imageWidth) / 2,
        (height - imageHeight) / 2 + height * 0.015,
        imageWidth,
        imageHeight
    );
}

function updateTurntableHud() {
    if (!activeTurntableFrames.length) {
        return;
    }

    var selectedAngle = "";
    turntableAngleButtons.forEach(function (button) {
        var targetFrame = Math.round(
            Number(button.dataset.angle) / 360 * activeTurntableFrames.length
        ) % activeTurntableFrames.length;
        var selected = targetFrame === turntableCurrentFrame;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-pressed", selected ? "true" : "false");
        if (selected) {
            selectedAngle = button.textContent.trim();
        }
    });
    turntableAngle.textContent = selectedAngle;
}

function getTurntableImage(source) {
    if (!turntableImageCache[source]) {
        var image = new Image();
        image.onload = function () {
            if (activeTurntableFrames.indexOf(source) !== -1) {
                drawTurntableFrame();
            }
        };
        image.onerror = function () {
            if (activeTurntableFrames.indexOf(source) !== -1) {
                turntableStatus.textContent = "Không tải được ảnh góc xe: " + source;
                turntableStatus.hidden = false;
            }
        };
        image.src = source;
        turntableImageCache[source] = image;
    }
    return turntableImageCache[source];
}

function showTurntableFrame(index) {
    if (!activeTurntableFrames.length) {
        return;
    }

    turntableCurrentFrame = (index + activeTurntableFrames.length) % activeTurntableFrames.length;
    turntableFrameIndexes[activeTurntableCar] = turntableCurrentFrame;
    drawTurntableFrame();
    updateTurntableHud();
}

function activateTurntable(carId) {
    activeTurntableCar = carId;
    activeTurntableFrames = turntableFramesByCar[carId] || [];
    turntableCurrentFrame = turntableFrameIndexes[carId] || 0;
    var standardViewLabels = ["ĐẦU XE", "HÔNG TRÁI", "ĐUÔI XE", "HÔNG PHẢI"];
    var mistralViewLabels = ["ĐẦU XE", "HÔNG XE", "ĐUÔI XE", "KHOANG LÁI"];
    var imolaViewLabels = ["ĐẦU XE", "HÔNG XE", "ĐUÔI XE", "GÓC CỬA MỞ"];
    turntableAngleButtons.forEach(function (button, index) {
        button.textContent = carId === "bugatti-mistral"
            ? mistralViewLabels[index]
            : carId === "pagani-imola"
                ? imolaViewLabels[index]
                : standardViewLabels[index];
    });
    activeTurntableImages = activeTurntableFrames.map(getTurntableImage);
    detailsImage.hidden = true;
    turntableCanvas.hidden = false;
    turntableAngleBadge.hidden = false;
    turntableHint.hidden = false;
    turntableControls.hidden = false;
    turntableStatus.hidden = true;
    detailsHero.classList.add("is-turntable");
    detailsHero.setAttribute("aria-label", "Chọn góc nhìn của " + carDetailsData[carId].name);
    turntableCanvas.setAttribute(
        "aria-label",
        "Hình ảnh xe. Chọn một trong bốn nút góc nhìn bên dưới."
    );
    resizeTurntableCanvas();
    updateTurntableHud();
}

function showCarDetails(carId) {
    var carData = carDetailsData[carId];
    var carCard = document.querySelector('.car-card[data-car="' + carId + '"]');
    if (!carData || !carCard) {
        return;
    }

    var carImage = carCard.querySelector(".spin-viewer img, .car-photo img");
    activeTurntableCar = null;
    activeTurntableFrames = [];
    activeTurntableImages = [];
    turntableCanvas.hidden = true;
    turntableAngleBadge.hidden = true;
    turntableHint.hidden = true;
    turntableControls.hidden = true;
    turntableStatus.hidden = true;
    detailsImage.hidden = false;
    detailsHero.classList.remove("is-turntable");
    detailsHero.removeAttribute("aria-label");
    detailsImage.src = carImage ? carImage.src : "";
    detailsImage.alt = carData.name;
    document.getElementById("detailsBrand").textContent = carData.brand;
    document.getElementById("detailsName").textContent = carData.name;
    document.getElementById("detailsTagline").textContent = carData.tagline;
    var salesPrice = getCarSalesPrice(carData);
    document.getElementById("detailsPrice").textContent = salesPrice
        ? "≈ " + formatVND(salesPrice.vnd)
        : carData.price;
    document.getElementById("detailsPriceUsd").textContent = salesPrice
        ? "≈ " + formatUSD(salesPrice.usd)
        : carData.priceSecondary || "Liên hệ để nhận báo giá";
    document.getElementById("detailsTopSpeed").textContent = carData.topSpeed;
    document.getElementById("detailsSpeedNote").textContent = carData.speedNote;
    document.getElementById("detailsPower").textContent = carData.power;
    document.getElementById("detailsAcceleration").textContent = carData.acceleration;
    document.getElementById("speedometer").style.setProperty(
        "--speed-progress",
        Math.min(carData.speedValue / 500, 1) * 100 + "%"
    );

    var specifications = document.getElementById("detailsSpecifications");
    specifications.replaceChildren();
    carData.specifications.forEach(function (specification) {
        var row = document.createElement("div");
        var label = document.createElement("dt");
        var value = document.createElement("dd");
        label.textContent = specification[0];
        value.textContent = specification[1];
        row.appendChild(label);
        row.appendChild(value);
        specifications.appendChild(row);
    });

    detailsOpener = document.activeElement;
    carDetailsDialog.showModal();
    carDetailsDialog.scrollTop = 0;
    if (
        carId === "777"
        || carId === "tourbillon"
        || carId === "aventador"
        || carId === "veneno"
        || carId === "bugatti-mistral"
        || carId === "pagani-imola"
        || carId === "mclaren-solus"
    ) {
        activateTurntable(carId);
    }
    document.getElementById("detailsClose").focus();
}

document.querySelectorAll(".car-details-trigger, .car-photo").forEach(function (trigger) {
    trigger.onclick = function () {
        showCarDetails(trigger.getAttribute("data-car"));
    };
});

document.querySelectorAll(".hero-slide[data-car]").forEach(function (slide) {
    slide.onclick = function (event) {
        event.preventDefault();
        showCarDetails(slide.getAttribute("data-car"));
    };
});

spinViewer.onclick = function () {
    showCarDetails("777");
};

spinViewer.onkeydown = function (event) {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showCarDetails("777");
    }
};

document.getElementById("detailsClose").onclick = function () {
    carDetailsDialog.close();
};

var consultationLine = document.getElementById("consultationLine");
var consultationProduct = document.getElementById("consultationProduct");
var consultationStatus = document.getElementById("consultationStatus");
var consultationProducts = Array.prototype.slice.call(consultationProduct.options);

function updateConsultationProducts() {
    var selectedLine = consultationLine.value;
    var compatibleBrands = [selectedLine, "Chưa xác định"];
    if (selectedLine === "Hypercar đường đua") {
        compatibleBrands.push("McLaren");
    }

    consultationProducts.forEach(function (option) {
        if (!option.value) {
            return;
        }

        option.disabled = selectedLine !== "Chưa xác định"
            && compatibleBrands.indexOf(option.getAttribute("data-brand")) === -1;
    });

    var selectedProduct = consultationProduct.options[consultationProduct.selectedIndex];
    if (selectedProduct && selectedProduct.disabled) {
        consultationProduct.value = "";
    }
}

consultationLine.addEventListener("change", updateConsultationProducts);
updateConsultationProducts();

document.getElementById("consultationForm").addEventListener("submit", function (event) {
    event.preventDefault();

    var selectedProduct = consultationProduct.options[consultationProduct.selectedIndex];
    if (
        selectedProduct
        && selectedProduct.value
        && consultationLine.value !== "Chưa xác định"
        && selectedProduct.getAttribute("data-brand") !== consultationLine.value
        && !(consultationLine.value === "Hypercar đường đua" && selectedProduct.getAttribute("data-brand") === "McLaren")
        && selectedProduct.value !== "Chưa xác định"
    ) {
        consultationStatus.textContent = "Hãy chọn mẫu xe cùng hãng với dòng xe bạn quan tâm.";
        consultationProduct.focus();
        return;
    }

    consultationStatus.textContent =
        "Bản demo đã kiểm tra thông tin, nhưng chưa lưu hoặc gửi đăng ký đến cửa hàng.";
});

var consultationWidget = document.getElementById("consultationWidget");
var consultationMenu = document.getElementById("consultationMenu");
var consultationToggle = document.getElementById("consultationToggle");
var consultationClose = document.getElementById("consultationClose");
var consultationRegister = document.getElementById("consultationRegister");

function setConsultationMenuOpen(isOpen) {
    consultationMenu.hidden = !isOpen;
    consultationWidget.classList.toggle("is-open", isOpen);
    consultationToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
}

consultationToggle.addEventListener("click", function () {
    setConsultationMenuOpen(true);
});

consultationClose.addEventListener("click", function () {
    setConsultationMenuOpen(false);
    consultationToggle.focus();
});

consultationRegister.addEventListener("click", function () {
    setConsultationMenuOpen(false);
});

document.addEventListener("click", function (event) {
    if (!consultationMenu.hidden && !consultationWidget.contains(event.target)) {
        setConsultationMenuOpen(false);
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !consultationMenu.hidden) {
        setConsultationMenuOpen(false);
        consultationToggle.focus();
    }
});

turntableControls.addEventListener("click", function (event) {
    var angleButton = event.target.closest("button[data-angle]");
    if (!angleButton || !activeTurntableFrames.length) {
        return;
    }

    var targetFrame = Math.round(Number(angleButton.dataset.angle) / 360 * activeTurntableFrames.length);
    showTurntableFrame(targetFrame);
});

window.addEventListener("resize", resizeTurntableCanvas);

carDetailsDialog.onclick = function (event) {
    if (event.target === carDetailsDialog) {
        carDetailsDialog.close();
    }
};

carDetailsDialog.onclose = function () {
    activeTurntableCar = null;
    activeTurntableFrames = [];
    activeTurntableImages = [];
    turntableCanvas.hidden = true;
    turntableAngleBadge.hidden = true;
    turntableHint.hidden = true;
    turntableControls.hidden = true;
    turntableStatus.hidden = true;
    detailsHero.classList.remove("is-turntable");
    if (detailsOpener && detailsOpener.isConnected) {
        detailsOpener.focus();
    }
};

var welcomeGate = document.getElementById("welcomeGate");
var welcomeEnter = document.getElementById("welcomeEnter");
var welcomeEnterLabel = document.getElementById("welcomeEnterLabel");
var welcomeEngineSound = document.getElementById("welcomeEngineSound");
var welcomeSessionKey = "apexMotorsWelcomeVisited";

function playWelcomeEngineSound() {
    if (!welcomeEngineSound) {
        console.error("The welcome engine sound element is missing.");
        return;
    }

    try {
        welcomeEngineSound.currentTime = 0;
        welcomeEngineSound.volume = 1;
        var playback = welcomeEngineSound.play();
        if (playback && typeof playback.catch === "function") {
            playback.catch(function (error) {
                console.error("Could not play the Lamborghini welcome sound.", error);
            });
        }
    } catch (error) {
        console.error("Could not start the Lamborghini welcome sound.", error);
    }
}

if (!sessionStorage.getItem(welcomeSessionKey)) {
    welcomeGate.showModal();
    document.body.classList.add("welcome-active");
    welcomeEnter.focus();

    welcomeGate.addEventListener("cancel", function (event) {
        event.preventDefault();
    });

    welcomeEnter.addEventListener("click", function () {
        welcomeEnter.disabled = true;
        welcomeEnterLabel.textContent = "XE ĐANG LƯỚT QUA";
        playWelcomeEngineSound();
        welcomeGate.classList.add("is-departing");

        var exitDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2200;
        window.setTimeout(function () {
            welcomeGate.close();
            document.body.classList.remove("welcome-active");
            sessionStorage.setItem(welcomeSessionKey, "true");
        }, exitDelay);
    });
}
