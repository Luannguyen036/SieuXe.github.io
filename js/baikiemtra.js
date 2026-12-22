function dich(vanBan, giaTri) {
    return window.apexTranslate ? window.apexTranslate(vanBan, giaTri) : vanBan;
}

var heroSlides = document.querySelectorAll(".anh-trinh-chieu");
var heroCounter = document.getElementById("so-thu-tu-banner");
var heroPrevButton = document.getElementById("nut-banner-truoc");
var heroNextButton = document.getElementById("nut-banner-tiep");
var heroBanner = document.querySelector(".banner-xe");
var heroCurrent = 0;
var heroTimer;

function showHeroSlide(index) {
    if (!heroSlides.length || !heroCounter) {
        return;
    }

    heroCurrent = (index + heroSlides.length) % heroSlides.length;

    for (var i = 0; i < heroSlides.length; i++) {
        heroSlides[i].classList.remove("dang-chon");
    }

    heroSlides[heroCurrent].classList.add("dang-chon");
    heroCounter.innerText = "0" + (heroCurrent + 1) + " / 0" + heroSlides.length;
}

function startHeroCarousel() {
    clearInterval(heroTimer);

    if (!heroSlides.length || !heroCounter) {
        return;
    }

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroTimer = setInterval(function () {
            showHeroSlide(heroCurrent + 1);
        }, 5000);
    }
}

if (heroPrevButton) {
    heroPrevButton.onclick = function () {
        showHeroSlide(heroCurrent - 1);
        startHeroCarousel();
    };
}

if (heroNextButton) {
    heroNextButton.onclick = function () {
        showHeroSlide(heroCurrent + 1);
        startHeroCarousel();
    };
}

if (heroBanner) {
    heroBanner.onfocusin = function () {
        clearInterval(heroTimer);
    };
    heroBanner.onfocusout = function (event) {
        if (!this.contains(event.relatedTarget)) {
            startHeroCarousel();
        }
    };
}

startHeroCarousel();

var spinViewer = document.getElementById("khung-xem-xe-777");
var spinFrames = [
    "../images/777-view-01.png",
    "../images/777-view-05.png",
    "../images/777-view-02.png",
    "../images/777-view-06.png",
    "../images/777-view-04.png",
    "../images/777-view-03.png",
    "../images/777-view-07.png"
];
if (spinViewer) {
    for (var frameIndex = 0; frameIndex < spinFrames.length; frameIndex++) {
        var preloadedFrame = new Image();
        preloadedFrame.src = spinFrames[frameIndex];
    }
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
var mclaren720sFrames = [
    "../images/mclaren-720s-1.jpg",
    "../images/mclaren-720s-2.jpg",
    "../images/mclaren-720s-3.jpg",
    "../images/mclaren-720s-4.jpg"
];
var apolloEvoFrames = [
    "../images/apollo-evo-1.jpg",
    "../images/apollo-evo-2.jpg",
    "../images/apollo-evo-3.jpg",
    "../images/apollo-evo-4.jpg"
];
var bmwM4Frames = [
    "../images/bmw-m4-1.jpg",
    "../images/bmw-m4-2.jpg",
    "../images/bmw-m4-3.jpg",
    "../images/bmw-m4-4.jpg"
];
var apolloIeFrames = [
    "../images/apollo-ie-1.jpg",
    "../images/apollo-ie-2.jpg",
    "../images/apollo-ie-3.jpg",
    "../images/apollo-ie-4.jpg"
];
var fxxkEvoFrames = [
    "../images/fxxk-evo-1.jpg",
    "../images/fxxk-evo-2.jpg",
    "../images/fxxk-evo-3.jpg",
    "../images/fxxk-evo-4.jpg"
];
var bugattiDivoFrames = [
    "../images/bugatti-divo-1.jpg",
    "../images/bugatti-divo-2.jpg",
    "../images/bugatti-divo-3.jpg",
    "../images/bugatti-divo-4.jpg"
];
var corvetteC8Zr1Frames = [
    "../images/corvette-c8-zr1-1.jpg",
    "../images/corvette-c8-zr1-2.jpg",
    "../images/corvette-c8-zr1-3.jpg",
    "../images/corvette-c8-zr1-4.jpg"
];
var mercedesAmgGtBlackSeriesFrames = [
    "../images/mercedes-amg-gt-black-series-1.jpg",
    "../images/mercedes-amg-gt-black-series-2.jpg",
    "../images/mercedes-amg-gt-black-series-3.jpg",
    "../images/mercedes-amg-gt-black-series-4.jpg"
];
var lamborghiniHuracanStoFrames = [
    "../images/lamborghini-revuelto-1.jpg",
    "../images/lamborghini-revuelto-2.jpg",
    "../images/lamborghini-revuelto-3.jpg",
    "../images/lamborghini-revuelto-4.jpg"
];
var mclaren720sWhiteFrames = [
    "../images/mclaren-720s-user-1.jpg",
    "../images/mclaren-720s-user-2.jpg",
    "../images/mclaren-720s-user-3.jpg",
    "../images/mclaren-720s-user-4.jpg"
];
var aventadorSvjBlackBlueFrames = [
    "../images/aventador-svj-user-1.jpg",
    "../images/aventador-svj-user-2.jpg",
    "../images/aventador-svj-user-3.jpg",
    "../images/aventador-svj-user-4.jpg"
];
var hycadeMustangFrames = [
    "../images/hycade-mustang-1.jpg",
    "../images/hycade-mustang-2.jpg",
    "../images/hycade-mustang-3.jpg",
    "../images/hycade-mustang-4.jpg"
];
var audiRs7RenderFrames = [
    "../images/audi-rs7-render-1.jpg",
    "../images/audi-rs7-render-2.jpg",
    "../images/audi-rs7-render-3.jpg",
    "../images/audi-rs7-render-4.jpg"
];
var lamborghiniV12VisionGtFrames = [
    "../images/lamborghini-v12-vision-gt-1.jpg",
    "../images/lamborghini-v12-vision-gt-2.jpg",
    "../images/lamborghini-v12-vision-gt-3.jpg",
    "../images/lamborghini-v12-vision-gt-4.jpg"
];
var turntableFramesByCar = {
    "777": spinFrames,
    "tourbillon": tourbillonFrames,
    "aventador": aventadorFrames,
    "veneno": venenoFrames,
    "bugatti-mistral": bugattiMistralFrames,
    "pagani-imola": paganiImolaFrames,
    "mclaren-720s": mclaren720sFrames,
    "apollo-evo": apolloEvoFrames,
    "bmw-m4": bmwM4Frames,
    "apollo-ie": apolloIeFrames,
    "fxxk-evo": fxxkEvoFrames,
    "bugatti-divo": bugattiDivoFrames,
    "corvette-c8-zr1": corvetteC8Zr1Frames,
    "mercedes-amg-gt-black-series": mercedesAmgGtBlackSeriesFrames,
    "lamborghini-huracan-sto": lamborghiniHuracanStoFrames,
    "mclaren-720s-white": mclaren720sWhiteFrames,
    "aventador-svj-black-blue": aventadorSvjBlackBlueFrames,
    "hycade-mustang": hycadeMustangFrames,
    "audi-rs7-render": audiRs7RenderFrames,
    "lamborghini-v12-vision-gt": lamborghiniV12VisionGtFrames
};
var turntableFrameIndexes = Object.create(null);
var carDetailsDialog = document.getElementById("hop-thoai-chi-tiet-xe");
var detailsHero = document.getElementById("anh-dau-chi-tiet");
var detailsImage = document.getElementById("anh-chi-tiet-xe");
var turntableCanvas = document.getElementById("khung-hinh-xoay-xe");
var turntableContext = turntableCanvas ? turntableCanvas.getContext("2d") : null;
var turntableAngle = document.getElementById("goc-xe-dang-xem");
var turntableAngleBadge = document.getElementById("nhan-goc-xe");
var turntableHint = document.getElementById("goi-y-chon-goc-xe");
var turntableControls = document.getElementById("cac-nut-chon-goc-xe");
var turntableStatus = document.getElementById("trang-thai-goc-xe");
var turntableImageCache = Object.create(null);
var activeTurntableCar = null;
var activeTurntableFrames = [];
var activeTurntableImages = [];
var turntableCurrentFrame = 0;
var carDetailsData = {
    "777": {
        brand: "777 MOTORS · TRACK-ONLY HYPERCAR",
        name: "777 Hypercar",
        tagline: "Hypercar dành riêng cho đường đua, kết hợp động cơ V8 hút khí tự nhiên và khí động học do Dallara phát triển.",
        story: "777 Hypercar được phát triển bởi 777 Motors cùng Dallara, Gibson Technology và nhà thiết kế Umberto Palermo. Mẫu xe hướng đến trải nghiệm đường đua riêng tư, sử dụng khung monocoque carbon, động cơ V8 hút khí tự nhiên 4,5 lít chạy nhiên liệu tổng hợp và khí động học tạo lực ép lớn. Chỉ bảy chiếc được sản xuất; xe được lưu giữ tại Monza để chủ nhân tham gia các sự kiện đường đua riêng.",
        sourceUrl: "https://www.777hypercar.com/777-hypercar",
        sourceLabel: "Nguồn chính thức: 777 Hypercar",
        speedLabel: "MỐC KHÍ ĐỘNG HỌC",
        price: "Khoảng €7 triệu theo giá công bố",
        priceEUR: 7000000,
        topSpeed: "370",
        speedNote: "LỰC ÉP 2.100 KG",
        speedValue: 370,
        power: "800 hp",
        acceleration: "Chưa công bố",
        specifications: [
            ["Động cơ", "V8 hút khí tự nhiên"],
            ["Dung tích", "4.5L"],
            ["Công suất", "800 hp tại 9.000 vòng/phút"],
            ["Trọng lượng", "Khoảng 900 kg"],
            ["Lực ép khí động học", "2.100 kg tại 370 km/h"],
            ["Gia tốc ngang", "Tối đa 4 g"],
            ["Số lượng", "Giới hạn 7 chiếc"],
            ["Sử dụng", "Chỉ dành cho đường đua"]
        ]
    },
    "tourbillon": {
        brand: "BUGATTI · V16 HYBRID",
        name: "Tourbillon",
        tagline: "Thiết kế Bugatti thế hệ mới, kết hợp động cơ V16 hút khí tự nhiên và hệ truyền động điện.",
        story: "Tourbillon là mẫu hypercar thay thế Chiron trong chương trình sản phẩm của Bugatti. Xe kết hợp động cơ V16 8,3 lít hoàn toàn mới không dùng turbo với ba mô-tơ điện, đồng thời tái thiết kế nội thất theo triết lý cơ khí đồng hồ. Mặt đồng hồ cơ của thân xe được chế tác như một món trang sức cơ khí, tạo nên trải nghiệm lái kết hợp công nghệ điện, chất liệu carbon và tiếng động cơ V16 đặc trưng.",
        sourceUrl: "https://www.bugatti.com/en/models/tourbillon",
        sourceLabel: "Nguồn chính thức: Bugatti Tourbillon",
        price: "Từ khoảng €3,8 triệu trước thuế",
        priceEUR: 3800000,
        topSpeed: "445",
        speedNote: "SPEED KEY",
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
        story: "W16 Mistral là roadster lấy cảm hứng từ gió mistral, mẫu xe mở mui cuối cùng sử dụng động cơ W16 huyền thoại của Bugatti. Xe được tái thiết kế phần monocoque thay vì đơn giản cắt mui, tạo khoang lái hai chỗ open-top vừa an toàn vừa bảo toàn khí động học. Mỗi chiếc Mistral được cá nhân hóa sâu theo từng chủ xe, với các khuôn màu, vật liệu và họa tiết độc quyền.",
        sourceUrl: "https://newsroom.bugatti.com/press-releases/bugatti-w16-mistral-the-ultimate-roadster",
        sourceLabel: "Nguồn chính thức: Bugatti Newsroom",
        price: "Liên hệ để nhận báo giá",
        priceSecondary: "Giá bản tùy biến này chưa được công bố",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "420",
        speedNote: "BẢN TIÊU CHUẨN",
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
        story: "Huayra Imola là phiên bản giới hạn được Pagani phát triển sau loạt thử nghiệm trên đường đua và đường công cộng. Xe dùng thân carbon-titanium, hệ thống khí động học chủ động và bộ phanh carbon-ceramic, đồng thời nâng công suất động cơ AMG V12 lên 838 CV. Chỉ năm chiếc được sản xuất, nên Imola vừa mang tính bản đặc biệt vừa là chuẩn mực hiệu năng cho dòng Huayra.",
        sourceUrl: "https://www.pagani.com/",
        sourceLabel: "Nguồn chính thức: Pagani Automobili",
        price: "Khoảng €5 triệu (giá công bố ban đầu)",
        priceSecondary: "Giá xe sưu tầm hiện tại tùy tình trạng và thị trường",
        priceEUR: 5000000,
        topSpeed: "370",
        speedNote: "THAM KHẢO",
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
        story: "Aventador SVJ nổi bật qua hệ thống khí động học chủ động ALA 2.0, tự thay đổi lực ép và lực cản tùy tốc độ cùng góc lái. Động cơ V12 hút khí tự nhiên, vô lăng và dẫn động sau chủ động cùng bộ treo magnetorheological giúp xe vừa nhanh trong đường thẳng vừa linh hoạt ở chỗ cua. Phiên bản SVJ 63 giới hạn 63 chiếc là cách Lamborghini làm nổi bật cấu trúc carbon của xe.",
        sourceUrl: "https://www.lamborghini.com/en-en/history/aventador-svj",
        sourceLabel: "Nguồn chính thức: Lamborghini",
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
        story: "Veneno Roadster được Lamborghini phát triển dựa trên kiến trúc Aventador để kỷ niệm 50 năm hãng. Thiết kế lấy cảm hứng từ máy bay chiến đấu và prototype đua, tạo nên tỷ lệ mũi nhọn, đường cánh sắc cạnh và khoang lái mang tính khí động học tối đa. Chỉ chín chiếc roadster được sản xuất, qua đó biến mẫu xe thành một trong những Lamborghini road-legal hiếm và được sưu tầm nhiều nhất.",
        sourceUrl: "https://www.lamborghini.com/en-en/history/few-off/veneno-roadster",
        sourceLabel: "Nguồn chính thức: Lamborghini",
        price: "Liên hệ để nhận báo giá",
        priceEUR: null,
        topSpeed: "355",
        speedNote: "THÔNG SỐ CÔNG BỐ",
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
    "mclaren-720s": {
        brand: "MCLAREN · V8 TWIN-TURBO",
        name: "720S",
        tagline: "Siêu xe động cơ V8 tăng áp kép 4.0 lít, 720 mã lực, khung liền khối bằng sợi carbon.",
        story: "McLaren 720S mở đầu thế hệ thứ hai của dòng Super Series với động cơ V8 4.0 lít tăng áp kép cho công suất 720 PS và mô-men xoắn 770 Nm. Xe dùng khung liền khối bằng sợi carbon Monocage II, hệ treo chủ động Proactive Chassis Control II và khí động học chủ động ở phía sau, giúp đạt tốc độ tối đa 341 km/h và tăng tốc 0–100 km/h trong khoảng 2,9 giây.",
        sourceUrl: "https://www.mclaren.com/cars/gl_en/legacy/720s",
        sourceLabel: "Nguồn chính thức: McLaren",
        price: "Giá ban đầu: từ khoảng £208.600 (chưa gồm thuế)",
        priceSecondary: "Giá công bố ban đầu tại Anh, chưa gồm thuế và phí",
        cardPrice: "Giá ban đầu: từ khoảng £208.600",
        priceEUR: null,
        topSpeed: "341",
        speedNote: "THÔNG SỐ CÔNG BỐ",
        speedValue: 341,
        power: "720 PS",
        acceleration: "2,9 giây",
        specifications: [
            ["Động cơ", "V8 4.0L tăng áp kép"],
            ["Dung tích", "3.994 cc"],
            ["Công suất", "720 PS tại 7.500 vòng/phút"],
            ["Mô-men xoắn", "770 Nm tại 5.500 vòng/phút"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "2,9 giây"],
            ["Tốc độ tối đa", "341 km/h"],
            ["Trọng lượng", "Khoảng 1.419 kg"],
            ["Khung xe", "Monocage II bằng sợi carbon"],
            ["Số lượng", "Theo đơn đặt hàng"]
        ]
    },
    "apollo-evo": {
        brand: "APOLLO · V12 TRACK-ONLY",
        name: "EVO",
        tagline: "Siêu xe đường đua dùng động cơ V12 hút khí tự nhiên 6.3 lít, 800 mã lực và khí động học chủ động.",
        story: "Apollo EVO là mẫu hypercar chỉ dành cho đường đua của Apollo Automobil, tiếp nối dòng Intensa Emozione. Xe dùng động cơ V12 hút khí tự nhiên 6.3 lít phát triển cùng HWA AG và Autotecnica Motori, sản sinh khoảng 800 mã lực, đi kèm hộp số tuần tự 6 cấp. Cánh gió sau chủ động vận hành bằng thủy lực, có thể tạo lực ép khí động học lên tới khoảng 1.350 kg; chỉ 10 chiếc được sản xuất theo yêu cầu riêng của từng khách hàng.",
        sourceUrl: "https://www.apollo-automobil.com/",
        sourceLabel: "Nguồn chính thức: Apollo Automobil",
        price: "Từ khoảng €3 triệu (chưa gồm thuế)",
        priceSecondary: "Giá công bố là mức khởi điểm, chưa gồm thuế và phí",
        cardPrice: "Từ khoảng €3 triệu · giới hạn 10 chiếc",
        priceEUR: 3000000,
        topSpeed: "335",
        speedNote: "THÔNG SỐ CÔNG BỐ",
        speedValue: 335,
        power: "800 PS",
        acceleration: "2,7 giây",
        specifications: [
            ["Động cơ", "V12 hút khí tự nhiên"],
            ["Dung tích", "6.3L"],
            ["Công suất", "Khoảng 800 PS tại 8.500 vòng/phút"],
            ["Mô-men xoắn", "765 Nm"],
            ["Hộp số", "Tuần tự 6 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "2,7 giây"],
            ["Tốc độ tối đa", "335 km/h"],
            ["Khối lượng khô", "Khoảng 1.300 kg"],
            ["Lực ép khí động học", "Tối đa khoảng 1.350 kg"],
            ["Số lượng", "Giới hạn 10 chiếc"],
            ["Sử dụng", "Chỉ dành cho đường đua"]
        ]
    },
    "bmw-m4": {
        brand: "BMW · M8 COMPETITION · BẢN DỰNG ĐỘ",
        name: "BMW M8 Competition · bản dựng độ",
        tagline: "Bản dựng độ mang diện mạo BMW M8 Competition; thông số kỹ thuật theo mẫu M8 Competition Coupé.",
        story: "Bản dựng độ BMW M8 Competition sử dụng thông số công bố của M8 Competition Coupé: động cơ V8 4.4L tăng áp kép, 625 PS, 750 Nm, tăng tốc 0–100 km/h trong 3,2 giây. Tốc độ tối đa tiêu chuẩn 250 km/h. Ảnh là bản dựng độ, không xác nhận cấu hình xe thực tế.",
        sourceUrl: "https://www.bmw-m.com/en/topics/magazine-article-pool/bmw-m8-coupe-f92.html",
        sourceLabel: "BMW M · thông số M8 Competition Coupé",
        price: "Chưa cập nhật giá",
        priceSecondary: "Bản dựng độ · giá chưa cập nhật",
        cardPrice: "Chưa cập nhật giá",
        priceEUR: null,
        topSpeed: "250",
        speedNote: "KM/H · BẢN TIÊU CHUẨN",
        speedValue: 250,
        power: "625 PS",
        acceleration: "3,2 giây",
        specifications: [
            ["Động cơ", "I6 3.0L tăng áp kép (S58)"],
            ["Dung tích", "2.993 cc"],
            ["Công suất", "510 PS tại 6.250 vòng/phút"],
            ["Mô-men xoắn", "650 Nm tại 2.750–5.500 vòng/phút"],
            ["Hộp số", "Tự động 8 cấp M Steptronic"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "3,9 giây"],
            ["Tốc độ tối đa", "250 km/h (290 km/h với gói M Driver's Package)"],
            ["Trọng lượng", "Khoảng 1.725 kg (DIN)"],
            ["Kích thước (D × R × C)", "4.794 × 1.887 × 1.393 mm"],
            ["Chiều dài cơ sở", "2.857 mm"],
            ["Số lượng", "Sản xuất hàng loạt"]
        ]
    },
    "apollo-ie": {
        brand: "APOLLO · V12 HÚT KHÍ TỰ NHIÊN",
        name: "Intensa Emozione",
        tagline: "Siêu xe V12 hút khí tự nhiên 6.3 lít, 780 mã lực, thân carbon và lực ép khí động học hơn 1.350 kg.",
        story: "Apollo Intensa Emozione (IE) ra mắt năm 2017 là siêu xe động cơ đặt giữa của Apollo Automobil, được hoàn thiện tại Đức bởi HWA AG và Manifattura Automobili Torino. Động cơ V12 hút khí tự nhiên 6.3 lít phát triển từ khối F140 của Ferrari, tinh chỉnh bởi Autotecnica Motori và HWA AG, sản sinh 780 PS tại 8.500 vòng/phút, 760 Nm tại 6.000 vòng/phút và vòng tua tối đa 9.000 vòng/phút. Xe dùng hộp số tuần tự Hewland 6 cấp với lẫy chuyển số điện - khí nén, khung liền khối carbon nặng khoảng 105 kg, trọng lượng khoảng 1.250 kg và tạo hơn 1.350 kg lực ép khí động học ở 300 km/h. Chỉ 10 chiếc được sản xuất.",
        sourceUrl: "https://www.apollo-automobil.com/",
        sourceLabel: "Nguồn chính thức: Apollo Automobil",
        price: "Từ khoảng €2,3 triệu (chưa gồm thuế)",
        priceSecondary: "Giá công bố khi ra mắt, chưa gồm thuế và phí",
        cardPrice: "Từ khoảng €2,3 triệu · giới hạn 10 chiếc",
        priceEUR: 2300000,
        topSpeed: "335",
        speedNote: "THÔNG SỐ CÔNG BỐ",
        speedValue: 335,
        power: "780 PS",
        acceleration: "2,7 giây",
        specifications: [
            ["Động cơ", "V12 hút khí tự nhiên"],
            ["Dung tích", "6.3L"],
            ["Công suất", "780 PS tại 8.500 vòng/phút"],
            ["Mô-men xoắn", "760 Nm tại 6.000 vòng/phút"],
            ["Hộp số", "Tuần tự 6 cấp Hewland"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "2,7 giây"],
            ["Tốc độ tối đa", "335 km/h"],
            ["Trọng lượng", "Khoảng 1.250 kg"],
            ["Khung xe", "Monocoque sợi carbon (khoảng 105 kg)"],
            ["Lực ép khí động học", "Hơn 1.350 kg ở 300 km/h"],
            ["Số lượng", "Giới hạn 10 chiếc"]
        ]
    },
    "fxxk-evo": {
        brand: "FERRARI · V12 HY-KERS",
        name: "FXX-K Evo",
        tagline: "Siêu xe đường đua V12 1.050 mã lực của chương trình XX, lực ép khí động học tăng 23% so với FXX-K.",
        story: "Ferrari FXX-K Evo ra mắt cuối năm 2017 trong chương trình XX của Ferrari Corse Clienti, dành cho những chủ xe tham gia các ngày chạy trên đường đua do Ferrari tổ chức. Xe phát triển từ FXX-K với động cơ V12 65 độ 6.262 cc kết hợp hệ hybrid HY-KERS, đạt 1.050 mã lực và mô-men xoắn 900 Nm theo công bố của Ferrari. Gói nâng cấp Evo bổ sung cánh gió sau cố định, bộ chia gió trước và sàn xe mới, giúp tăng 23% lực ép khí động học so với FXX-K và 75% so với LaFerrari, đạt 640 kg ở 200 km/h. Xe không được thiết kế để chạy trên đường công cộng.",
        sourceUrl: "https://www.ferrari.com/en-EN/corse-clienti/fxx-k-evo",
        sourceLabel: "Nguồn chính thức: Ferrari Corse Clienti",
        price: "Chưa công bố",
        priceSecondary: "Ferrari không công bố giá bán; xe chỉ dành cho chương trình XX của Corse Clienti",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "350+",
        speedNote: "THAM KHẢO",
        speedValue: 350,
        power: "1.050 CV",
        acceleration: "Chưa công bố chính thức",
        specifications: [
            ["Động cơ", "V12 65° + hybrid HY-KERS"],
            ["Dung tích", "6.262 cc"],
            ["Công suất", "1.050 CV"],
            ["Mô-men xoắn", "900 Nm"],
            ["Hộp số", "Ly hợp kép 7 cấp kiểu F1"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Lực ép khí động học", "640 kg ở 200 km/h (tăng 23% so với FXX-K)"],
            ["Chiều dài cơ sở", "2.665 mm"],
            ["Chiều cao", "1.116 mm"],
            ["Lốp", "285/650 R19 trước · 345/725 R20 sau"],
            ["Phanh", "Má phanh carbon-ceramic 398 × 223 × 36 mm trước · 380 × 253 × 34 mm sau"],
            ["Số lượng", "Khoảng 60 chiếc (FXX-K và FXX-K Evo)"],
            ["Sử dụng", "Chỉ dành cho đường đua (chương trình XX)"]
        ]
    },
    "bugatti-divo": {
        brand: "BUGATTI · W16 QUAD-TURBO",
        name: "Divo",
        tagline: "Phiên bản giới hạn 40 chiếc với động cơ W16 1.500 mã lực, khí động học và hệ thống treo tinh chỉnh cho đường đua.",
        story: "Bugatti Divo là mẫu xe thân thể rời (coach-built) đầu tiên của Bugatti trong thế kỷ 21, ra mắt tháng 8 năm 2018 tại Pebble Beach và mang tên phi công Albert Divo, người từng ba lần vô địch Targa Florio cùng Bugatti. Trên nền tảng Chiron, Divo giữ nguyên động cơ W16 8.0 lít bốn bộ tăng áp 1.500 PS và hộp số ly hợp kép 7 cấp, dẫn động bốn bánh toàn thời gian, nhưng được thiết kế lại khí động học với cánh gió sau cố định, bộ chia gió trước mới và hệ thống treo cứng hơn, giúp tăng 90 kg lực ép so với Chiron. Bugatti chỉ sản xuất 40 chiếc với giá công bố ban đầu khoảng 5 triệu euro (chưa gồm thuế), toàn bộ đã bán hết.",
        sourceUrl: "https://www.bugatti.com/en/models/divo",
        sourceLabel: "Nguồn chính thức: Bugatti Divo",
        price: "Khoảng €5 triệu (giá công bố ban đầu)",
        priceSecondary: "Giá công bố khi ra mắt, chưa gồm thuế và phí",
        cardPrice: "Khoảng €5 triệu (giá công bố ban đầu)",
        priceEUR: 5000000,
        topSpeed: "380",
        speedNote: "GIỚI HẠN ĐIỆN TỬ",
        speedValue: 380,
        power: "1.500 PS",
        acceleration: "2,4 giây",
        specifications: [
            ["Động cơ", "W16 8.0L, 4 bộ tăng áp"],
            ["Dung tích", "7.993 cc"],
            ["Công suất", "1.500 PS tại 6.700 vòng/phút"],
            ["Mô-men xoắn", "1.600 Nm tại 2.000–6.000 vòng/phút"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,4 giây"],
            ["Tốc độ tối đa", "380 km/h (giới hạn điện tử)"],
            ["Trọng lượng", "Khoảng 1.995 kg (DIN)"],
            ["Kích thước (D × R × C)", "4.641 × 2.018 × 1.212 mm"],
            ["Chiều dài cơ sở", "2.711 mm"],
            ["Lực ép khí động học", "456 kg (nhiều hơn 90 kg so với Chiron)"],
            ["Gia tốc ngang", "1,6 g (chế độ Handling)"],
            ["Phanh", "Đĩa 420 mm trước · 400 mm sau"],
            ["Lốp", "285/30 R20 trước · 355/25 R21 sau"],
            ["Số lượng", "Giới hạn 40 chiếc"]
        ]
    },
    "corvette-c8-zr1": {
        brand: "CHEVROLET · CORVETTE",
        name: "Corvette C8 ZR1 · Đen",
        tagline: "Corvette động cơ đặt giữa với kiểu dáng đường đua; tên phiên bản nhận diện sơ bộ từ ảnh người dùng gửi.",
        story: "Bộ ảnh được người dùng cung cấp và nhận diện sơ bộ là Chevrolet Corvette C8 ZR1. Các thông số dưới đây là thông số tham khảo của phiên bản ZR1; vui lòng xác nhận đúng phiên bản trước khi dùng như dữ liệu chính thức. Hình ảnh mang phong cách trò chơi đua xe.",
        sourceUrl: "https://www.chevrolet.com/performance/corvette",
        sourceLabel: "Chevrolet Corvette · cần xác nhận phiên bản",
        cardPrice: "Thông số và giá cần xác nhận phiên bản",
        priceEUR: null,
        topSpeed: "375",
        speedNote: "THAM KHẢO · ZR1",
        speedValue: 375,
        power: "1.064 hp",
        acceleration: "Khoảng 2,3 giây",
        specifications: [
            ["Động cơ", "V8 5.5L tăng áp kép (bản ZR1, tham khảo)"],
            ["Công suất", "1.064 hp (bản ZR1, tham khảo)"],
            ["Tăng tốc 0–100 km/h", "Khoảng 2,3 giây (tham khảo)"],
            ["Tốc độ tối đa", "Khoảng 375 km/h (tham khảo)"],
            ["Ghi chú", "Tên phiên bản nhận diện sơ bộ từ ảnh; cần xác nhận"]
        ]
    },
    // Giữ nguyên mã data-car cũ, chỉ thay nội dung xe theo yêu cầu.
    "mercedes-amg-gt-black-series": {
        brand: "MERCEDES-AMG · GT BLACK SERIES",
        name: "AMG GT Black Series · Đen trắng",
        tagline: "Mercedes-AMG GT Black Series, ảnh bộ xe được sắp theo các góc đuôi, đầu, chéo trước và hông.",
        story: "Thông số Mercedes-AMG công bố: động cơ V8 4.0L biturbo, công suất 730 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 3,2 giây và tốc độ tối đa 325 km/h. Ảnh do người dùng cung cấp.",
        sourceUrl: "https://media.mercedes-benz.com/en/article/f7f94488-52e6-46d6-93dd-d24e02a0ae60",
        sourceLabel: "Mercedes-Benz Media · thông số AMG GT Black Series",
        cardPrice: "Chưa cập nhật giá",
        price: "Chưa cập nhật giá",
        priceSecondary: "Giá chưa cập nhật",
        priceEUR: null,
        topSpeed: "325",
        speedNote: "KM/H · THÔNG SỐ HÃNG",
        speedValue: 325,
        power: "730 PS",
        acceleration: "3,2 giây",
        specifications: [
            ["Động cơ", "V8 4.0L biturbo"],
            ["Công suất", "730 PS"],
            ["Mô-men xoắn", "800 Nm"],
            ["Tăng tốc 0–100 km/h", "3,2 giây"],
            ["Tốc độ tối đa", "325 km/h"],
            ["Ghi chú", "Ảnh do người dùng cung cấp"]
        ]
    },
    "lamborghini-huracan-sto": {
        brand: "LAMBORGHINI · REVUELTO · V12 HYBRID",
        name: "Lamborghini Revuelto",
        tagline: "Siêu xe V12 plug-in hybrid với ba mô-tơ điện; ảnh được người dùng cung cấp.",
        story: "Lamborghini Revuelto kết hợp động cơ V12 6.5L với ba mô-tơ điện, tổng công suất 1.015 PS (CV), mô-men xoắn động cơ đốt trong 725 Nm, tăng tốc 0–100 km/h trong 2,5 giây và tốc độ tối đa trên 350 km/h.",
        sourceUrl: "https://www.lamborghini.com/en-en/models/revuelto-models/revuelto",
        sourceLabel: "Lamborghini · thông số chính thức Revuelto",
        cardPrice: "Chưa cập nhật giá",
        price: "Chưa cập nhật giá",
        priceSecondary: "Giá chưa cập nhật",
        priceEUR: null,
        topSpeed: "350+",
        speedNote: "KM/H · TỐC ĐỘ TỐI ĐA",
        speedValue: 351,
        power: "1.015 PS",
        acceleration: "2,5 giây",
        specifications: [
            ["Động cơ", "V12 6.5L + 3 mô-tơ điện"],
            ["Công suất kết hợp", "1.015 PS (CV)"],
            ["Mô-men xoắn động cơ V12", "725 Nm"],
            ["Tăng tốc 0–100 km/h", "2,5 giây"],
            ["Tốc độ tối đa", "Trên 350 km/h"],
            ["Ghi chú", "Thông số theo Lamborghini"]
        ]
    }
};

carDetailsData["mclaren-720s-white"] = {
    brand: "MCLAREN · 765LT · V8 TWIN-TURBO",
    name: "McLaren 765LT",
    tagline: "McLaren 765LT với động cơ V8 4.0L tăng áp kép, bộ ảnh xe do người dùng cung cấp.",
    story: "McLaren 765LT dùng động cơ V8 4.0L tăng áp kép, công suất 765 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 2,8 giây và tốc độ tối đa 330 km/h. Không sử dụng giá hoặc thông số của 720S.",
    sourceUrl: "https://cars.mclaren.com/us-en/super-series/765lt/specification",
    sourceLabel: "McLaren · thông số chính thức 765LT",
    cardPrice: "Chưa cập nhật giá",
    price: "Chưa cập nhật giá",
    priceSecondary: "Giá chưa cập nhật",
    priceEUR: null,
    topSpeed: "330",
    speedNote: "KM/H · THÔNG SỐ HÃNG",
    speedValue: 330,
    power: "765 PS",
    acceleration: "2,8 giây",
    specifications: [
        ["Động cơ", "V8 4.0L tăng áp kép"],
        ["Công suất", "765 PS"],
        ["Mô-men xoắn", "800 Nm"],
        ["Tăng tốc 0–100 km/h", "2,8 giây"],
        ["Tốc độ tối đa", "330 km/h"],
        ["Giá", "Chưa cập nhật giá"]
    ]
};
carDetailsData["aventador-svj-black-blue"] = Object.assign({}, carDetailsData["aventador"], {
    name: "Aventador SVJ · Đen xanh",
    tagline: "Lamborghini Aventador SVJ màu đen xanh trong bộ ảnh người dùng cung cấp.",
    story: "Mẫu xe này được thêm riêng theo yêu cầu, dù Lamborghini Aventador SVJ đã có một mục khác trong danh sách. Bộ ảnh đen xanh do người dùng cung cấp; thông số kỹ thuật dùng chung với Aventador SVJ tiêu chuẩn."
});

carDetailsData["hycade-mustang"] = {
    brand: "FORD · MUSTANG HYCade CONCEPT",
    name: "Mustang Shelby GT500 · HYCade render",
    tagline: "Bản dựng số hóa của HYCade lấy cảm hứng từ Mustang Shelby GT500; đây không phải xe thương mại.",
    story: "Đây là thiết kế render độc lập của HYCade, không phải mẫu xe Ford sản xuất hay thông số do Ford công bố. Vì vậy không gán thông số của Mustang GTD hoặc Shelby GT500 đời cũ cho bản render này.",
    sourceUrl: "https://www.carvibz.com/renderings/2024-ford-mustang-shelby-gt500-concept-by-hycade-is-a-fictional-widebody-monster/",
    sourceLabel: "Bài viết nhận diện render HYCade là concept hư cấu",
    cardPrice: "Render concept · không bán",
    price: "Không áp dụng · bản render",
    priceSecondary: "Không phải xe thương mại",
    priceEUR: null,
    topSpeed: "N/A",
    speedNote: "BẢN RENDER · KHÔNG CÓ SỐ LIỆU",
    speedValue: 0,
    power: "Không công bố",
    acceleration: "Không công bố",
    specifications: [
        ["Phân loại", "Render concept độc lập của HYCade"],
        ["Mẫu xe gợi cảm hứng", "Ford Mustang Shelby GT500 (nhận diện từ bài viết)"],
        ["Động cơ / công suất", "Không có thông số cho bản render"],
        ["Tăng tốc / tốc độ tối đa", "Không công bố"],
        ["Giá bán", "Không áp dụng · không phải xe thương mại"]
    ]
};
carDetailsData["audi-rs7-render"] = {
    brand: "AUDI · RS 7 SPORTBACK (THAM KHẢO)",
    name: "Audi RS 7 Sportback · bản render",
    tagline: "Ảnh xe độ/render nhận diện là Audi RS 7 Sportback; thông số dưới đây là bản RS 7 tiêu chuẩn, không đại diện cho cấu hình độ trong ảnh.",
    story: "Audi RS 7 Sportback 4.0 TFSI tiêu chuẩn có 600 PS, 800 Nm và tăng tốc 0–100 km/h trong 3,6 giây. Tốc độ giới hạn tiêu chuẩn là 250 km/h; gói RS dynamic plus có thể nâng lên 305 km/h. Các số liệu này không xác nhận cấu hình hay tốc độ của chiếc render trong ảnh.",
    sourceUrl: "https://www.audi-mediacenter.com/en/rs-7-sportback-38/technical-data?show=tfsi-441-kw",
    sourceLabel: "Audi MediaCenter · thông số kỹ thuật RS 7 Sportback",
    cardPrice: "Thông số bản RS 7 tiêu chuẩn",
    price: "Liên hệ đại lý · tùy thị trường/phiên bản",
    priceSecondary: "Giá xe trong ảnh không xác định",
    priceEUR: null,
    topSpeed: "250",
    speedNote: "KM/H · RS 7 TIÊU CHUẨN",
    speedValue: 250,
    power: "600 PS",
    acceleration: "3,6 giây",
    specifications: [
        ["Động cơ", "V8 4.0 TFSI biturbo, 3.996 cc"],
        ["Công suất / mô-men xoắn", "600 PS / 800 Nm"],
        ["Tăng tốc 0–100 km/h", "3,6 giây"],
        ["Tốc độ tối đa", "250 km/h; tối đa 305 km/h với RS dynamic plus"],
        ["Lưu ý", "Thông số RS 7 tiêu chuẩn; không xác nhận cấu hình render/độ trong ảnh"]
    ]
};
carDetailsData["lamborghini-v12-vision-gt"] = {
    brand: "LAMBORGHINI · V12 VISION GRAN TURISMO",
    name: "Lamborghini V12 Vision Gran Turismo · concept",
    tagline: "Concept một chỗ ngồi được thiết kế cho trò chơi Gran Turismo; không phải xe thương mại.",
    story: "Lamborghini mô tả Vision Gran Turismo là concept ảo, dùng hệ truyền động lấy từ Sián FKP 37 trong trò chơi. Công suất 819 CV thuộc về hệ truyền động Sián được tham chiếu; hãng không công bố tốc độ tối đa hay thời gian tăng tốc thực tế cho Vision GT. Không nên xem các số liệu Sián là hiệu năng đã kiểm chứng của xe concept.",
    sourceUrl: "https://www.lamborghini.com/en-en/news/lambo-v12-vision-gran-turismo-you-can-drive-it-too",
    sourceLabel: "Lamborghini · thông tin chính thức về concept V12 Vision Gran Turismo",
    cardPrice: "Concept ảo · không bán",
    price: "Không áp dụng · concept ảo",
    priceSecondary: "Không phải xe thương mại",
    priceEUR: null,
    topSpeed: "N/A",
    speedNote: "CONCEPT ẢO · KHÔNG CÔNG BỐ",
    speedValue: 0,
    power: "Hệ truyền động tham chiếu Sián: 819 CV",
    acceleration: "Không công bố cho Vision GT",
    specifications: [
        ["Phân loại", "Concept ảo một chỗ ngồi cho Gran Turismo"],
        ["Hệ truyền động", "Lấy cảm hứng từ Sián FKP 37 (theo Lamborghini)"],
        ["Công suất tham chiếu", "819 CV là thông số của Sián, không phải số đo riêng Vision GT"],
        ["Tăng tốc / tốc độ tối đa", "Không công bố cho Vision GT"],
        ["Giá bán", "Không áp dụng · concept ảo"]
    ]
};

var EUR_TO_USD_RATE = 1.08;
var USD_TO_VND_RATE = 26000;
var ngonNguDinhDang = {
    vi: "vi-VN",
    en: "en-US",
    ja: "ja-JP",
    zh: "zh-CN",
    ko: "ko-KR",
    fr: "fr-FR",
    es: "es-ES"
};
var usdFormatter;
var vndFormatter;
var pinnedStorageKey = "apexMotorsPinnedCars";
var pinnedCars = Object.create(null);
var pinnedCountElement = document.getElementById("so-xe-da-ghim");
var pinnedLink = document.getElementById("lien-ket-xe-da-ghim");
var pinnedEmptyMessage = document.getElementById("thong-bao-chua-co-xe-ghim");
var showPinnedOnly = new URLSearchParams(window.location.search).get("favorites") === "1";

function updateCurrencyFormatters() {
    var locale = ngonNguDinhDang[window.apexGetLanguage ? window.apexGetLanguage() : "vi"] || "vi-VN";
    usdFormatter = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0
    });
    vndFormatter = new Intl.NumberFormat(locale, {
        style: "currency",
        currency: "VND",
        maximumFractionDigits: 0
    });
}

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
    return usdFormatter.format(amount);
}

function formatVND(amount) {
    return vndFormatter.format(Math.round(amount));
}

function updatePinnedCount() {
    if (!pinnedCountElement || !pinnedLink) {
        return;
    }

    var count = Object.keys(pinnedCars).length;
    pinnedCountElement.textContent = String(count);
    pinnedLink.setAttribute("aria-label", dich("Xe đã ghim, {count} xe", { count: count }));
}

function applyPinnedFilter() {
    var activeBrand = window.apexBrandFilter || "";
    var visibleCount = 0;
    var pinnedVisibleCount = 0;
    document.querySelectorAll(".the-xe[data-car]").forEach(function (card) {
        var passesPinned = !showPinnedOnly || Boolean(pinnedCars[card.getAttribute("data-car")]);
        var passesBrand = !activeBrand || card.getAttribute("data-hang") === activeBrand;
        var isVisible = passesPinned && passesBrand;
        card.hidden = !isVisible;
        if (passesPinned) {
            pinnedVisibleCount++;
        }
        if (isVisible) {
            visibleCount++;
        }
    });

    if (pinnedEmptyMessage) {
        pinnedEmptyMessage.hidden = !showPinnedOnly || pinnedVisibleCount > 0;
    }

    var carsTitle = document.getElementById("tieu-de-bo-suu-tap");
    if (carsTitle) {
        carsTitle.textContent = dich(showPinnedOnly ? "Những xe bạn đã ghim" : "Những mẫu xe nổi bật");
    }

    if (pinnedLink) {
        var pinnedLabel = pinnedLink.querySelector(".chu-lien-ket-xe-ghim");
        if (pinnedLabel) {
            pinnedLabel.textContent = dich(showPinnedOnly ? "Tất cả xe" : "Xe đã ghim");
        }
        pinnedLink.setAttribute(
            "aria-label",
            showPinnedOnly
                ? dich("Hiển thị tất cả xe")
                : dich("Xe đã ghim, {count} xe", { count: Object.keys(pinnedCars).length })
        );
        pinnedLink.href = showPinnedOnly
            ? "index.html#bo-suu-tap"
            : "index.html?favorites=1#bo-suu-tap";
    }
}

function updatePinButton(pinButton, carId) {
    var carData = carDetailsData[carId];
    var isPinned = Boolean(pinnedCars[carId]);
    pinButton.classList.toggle("da-ghim", isPinned);
    pinButton.textContent = isPinned ? "♥ " + dich("ĐÃ GHIM") : "♡ " + dich("GHIM XE");
    pinButton.setAttribute("aria-pressed", String(isPinned));
    pinButton.setAttribute(
        "aria-label",
        dich(isPinned ? "Bỏ ghim {name}" : "Ghim {name}", { name: carData.name })
    );
}

function updateSalesCards() {
    document.querySelectorAll(".the-xe[data-car]").forEach(function (card) {
        var carId = card.getAttribute("data-car");
        var carData = carDetailsData[carId];
        var caption = card.querySelector(".thong-tin-xe");
        var detailsButton = caption.querySelector(".nut-xem-chi-tiet-xe");
        var salesPrice = getCarSalesPrice(carData);
        var priceElement = caption.querySelector(".gia-xe");
        if (!priceElement) {
            priceElement = document.createElement("div");
            priceElement.className = "gia-xe";
            caption.insertBefore(priceElement, detailsButton);
        }

        priceElement.replaceChildren();
        if (salesPrice) {
            var priceVnd = document.createElement("span");
            var priceUsd = document.createElement("span");
            priceVnd.textContent = "≈ " + formatVND(salesPrice.vnd);
            priceUsd.textContent = "≈ " + formatUSD(salesPrice.usd);
            priceElement.appendChild(priceVnd);
            priceElement.appendChild(priceUsd);
        } else {
            priceElement.textContent = dich(carData.cardPrice || "Giá: Liên hệ báo giá");
        }
        priceElement.classList.toggle("gia-can-lien-he", !salesPrice);

        var pinButton = caption.querySelector(".nut-ghim-xe");
        if (!pinButton) {
            pinButton = document.createElement("button");
            pinButton.className = "nut-ghim-xe";
            pinButton.type = "button";
            pinButton.onclick = function () {
                if (pinnedCars[carId]) {
                    delete pinnedCars[carId];
                } else {
                    pinnedCars[carId] = true;
                }
                savePinnedCars();
                updatePinnedCount();
                applyPinnedFilter();
                updateSalesCards();
            };
            caption.insertBefore(pinButton, detailsButton);
        }
        updatePinButton(pinButton, carId);
    });
}

function renderSalesCards() {
    updateSalesCards();
}

updateCurrencyFormatters();
loadPinnedCars();
renderSalesCards();
updatePinnedCount();
applyPinnedFilter();

var detailsOpener = null;
var currentCarDetailsId = null;
var turntableAngleButtons = turntableControls ? turntableControls.querySelectorAll("button[data-angle]") : [];

function resizeTurntableCanvas() {
    if (!turntableCanvas || !turntableContext) {
        return;
    }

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
        button.classList.toggle("dang-chon", selected);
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
                turntableStatus.textContent = dich("Không tải được ảnh góc xe: {source}", { source: source });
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
    var standardViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG TRÁI"),
        dich("ĐUÔI XE"),
        dich("HÔNG PHẢI")
    ];
    var mistralViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG XE"),
        dich("ĐUÔI XE"),
        dich("KHOANG LÁI")
    ];
    var imolaViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG XE"),
        dich("ĐUÔI XE"),
        dich("GÓC CỬA MỞ")
    ];
    var mclarenViewLabels = [
        dich("ĐẦU XE"),
        dich("GÓC TRƯỚC"),
        dich("ĐUÔI XE"),
        dich("KHOANG LÁI")
    ];
    var apolloViewLabels = [
        dich("GÓC TRƯỚC"),
        dich("ĐUÔI XE"),
        dich("GÓC SAU"),
        dich("CẬN ĐUÔI")
    ];
    var bmwViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG XE"),
        dich("GÓC SAU"),
        dich("CẬN ĐUÔI")
    ];
    var apolloIeViewLabels = [
        dich("GÓC TRƯỚC"),
        dich("GÓC TRÊN"),
        dich("ĐUÔI XE"),
        dich("GÓC SAU")
    ];
    var fxxkEvoViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG XE"),
        dich("ĐUÔI XE"),
        dich("GÓC SAU")
    ];
    var amgBlackSeriesViewLabels = [dich("ĐUÔI XE"), dich("ĐẦU XE"), dich("CHÉO TRƯỚC"), dich("HÔNG XE")];
    var revueltoViewLabels = [dich("CHÉO SAU"), dich("CHÉO TRƯỚC"), dich("ĐUÔI XE"), dich("ĐẦU XE")];
    var divoViewLabels = [
        dich("ĐẦU XE"),
        dich("HÔNG XE"),
        dich("GÓC TRƯỚC"),
        dich("ĐUÔI XE")
    ];
    turntableAngleButtons.forEach(function (button, index) {
        button.textContent = carId === "bugatti-mistral"
            ? mistralViewLabels[index]
            : carId === "pagani-imola"
                ? imolaViewLabels[index]
                : carId === "mclaren-720s" || carId === "mclaren-720s-white"
                    ? mclarenViewLabels[index]
                    : carId === "apollo-evo"
                        ? apolloViewLabels[index]
                        : carId === "bmw-m4"
                            ? bmwViewLabels[index]
                            : carId === "apollo-ie"
                                ? apolloIeViewLabels[index]
                                : carId === "fxxk-evo"
                                    ? fxxkEvoViewLabels[index]
                                    : carId === "bugatti-divo"
                                        ? divoViewLabels[index]
                                        : standardViewLabels[index];
    });
    activeTurntableImages = activeTurntableFrames.map(getTurntableImage);
    detailsImage.hidden = true;
    turntableCanvas.hidden = false;
    turntableAngleBadge.hidden = false;
    turntableHint.hidden = false;
    turntableControls.hidden = false;
    turntableStatus.hidden = true;
    detailsHero.classList.add("dang-xoay");
    detailsHero.setAttribute(
        "aria-label",
        dich("Chọn góc nhìn của {name}", { name: carDetailsData[carId].name })
    );
    turntableCanvas.setAttribute(
        "aria-label",
        dich("Hình ảnh xe. Chọn một trong bốn nút góc nhìn bên dưới.")
    );
    resizeTurntableCanvas();
    updateTurntableHud();
}

function showCarDetails(carId) {
    var carData = carDetailsData[carId];
    var carCard = document.querySelector('.the-xe[data-car="' + carId + '"]');
    var heroSlide = document.querySelector('.anh-trinh-chieu[data-car="' + carId + '"]');
    var galleryImage = document.querySelector('.the-xe a[href*="?xe=' + carId + '"] img');
    var frameSet = turntableFramesByCar[carId];
    if (!carData || !carDetailsDialog || (!carCard && !heroSlide && !galleryImage && !(frameSet && frameSet.length))) {
        return;
    }

    currentCarDetailsId = carId;
    var carImage = carCard
        ? carCard.querySelector(".khung-xem-xe-xoay img, .anh-xe img")
        : heroSlide
            ? heroSlide.querySelector("img")
            : galleryImage || null;
    activeTurntableCar = null;
    activeTurntableFrames = [];
    activeTurntableImages = [];
    turntableCanvas.hidden = true;
    turntableAngleBadge.hidden = true;
    turntableHint.hidden = true;
    turntableControls.hidden = true;
    turntableStatus.hidden = true;
    detailsImage.hidden = false;
    detailsHero.classList.remove("dang-xoay");
    detailsHero.removeAttribute("aria-label");
    detailsImage.src = carImage ? carImage.src : frameSet && frameSet.length ? frameSet[0] : "";
    detailsImage.alt = dich(carData.name);
    document.getElementById("hang-xe-chi-tiet").textContent = dich(carData.brand);
    document.getElementById("ten-xe-chi-tiet").textContent = carData.name;
    document.getElementById("mo-ta-xe-chi-tiet").textContent = dich(carData.tagline);
    var salesPrice = getCarSalesPrice(carData);
    document.getElementById("gia-chi-tiet").textContent = salesPrice
        ? "≈ " + formatVND(salesPrice.vnd)
        : dich(carData.price);
    document.getElementById("gia-chi-tiet-usd").textContent = salesPrice
        ? "≈ " + formatUSD(salesPrice.usd)
        : dich(carData.priceSecondary || "Liên hệ để nhận báo giá");
    document.getElementById("toc-do-toi-da-chi-tiet").textContent = dich(carData.topSpeed);
    document.getElementById("nhan-toc-do").textContent = dich(carData.speedLabel || "TỐC ĐỘ TỐI ĐA");
    document.getElementById("ghi-chu-toc-do").textContent = dich(carData.speedNote);
    document.getElementById("cong-suat-chi-tiet").textContent = dich(carData.power);
    document.getElementById("gia-toc-chi-tiet").textContent = dich(carData.acceleration);
    document.getElementById("gioi-thieu-xe-chi-tiet").textContent = dich(carData.story);
    var detailsSource = document.getElementById("nguon-xe-chi-tiet");
    detailsSource.href = carData.sourceUrl;
    detailsSource.setAttribute("aria-label", dich(carData.sourceLabel));
    detailsSource.title = dich(carData.sourceLabel);
    document.getElementById("dong-ho-toc-do").style.setProperty(
        "--speed-progress",
        Math.min(carData.speedValue / 500, 1) * 100 + "%"
    );

    var specifications = document.getElementById("thong-so-xe-chi-tiet");
    specifications.replaceChildren();
    carData.specifications.forEach(function (specification) {
        var row = document.createElement("div");
        var label = document.createElement("dt");
        var value = document.createElement("dd");
        label.textContent = dich(specification[0]);
        value.textContent = dich(specification[1]);
        row.appendChild(label);
        row.appendChild(value);
        specifications.appendChild(row);
    });

    detailsOpener = document.activeElement;
    carDetailsDialog.showModal();
    carDetailsDialog.scrollTop = 0;
    if (frameSet && frameSet.length) {
        activateTurntable(carId);
    }
    var closeButton = document.getElementById("nut-dong-chi-tiet-xe");
    if (closeButton) {
        closeButton.focus();
    }
}

document.querySelectorAll(".nut-xem-chi-tiet-xe, .anh-xe, .nut-lien-ket-gioi-thieu[data-car]").forEach(function (trigger) {
    trigger.onclick = function (event) {
        var carId = trigger.getAttribute("data-car");
        if (!carId || !carDetailsDialog) {
            return;
        }
        if (event && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
            return;
        }
        event.preventDefault();
        showCarDetails(carId);
    };
});

document.querySelectorAll(".anh-trinh-chieu[data-car]").forEach(function (slide) {
    slide.onclick = function (event) {
        event.preventDefault();
        showCarDetails(slide.getAttribute("data-car"));
    };
});

if (spinViewer) {
    spinViewer.onclick = function () {
        showCarDetails("777");
    };

    spinViewer.onkeydown = function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            showCarDetails("777");
        }
    };
}

var detailsCloseButton = document.getElementById("nut-dong-chi-tiet-xe");

if (detailsCloseButton && carDetailsDialog) {
    detailsCloseButton.onclick = function () {
        carDetailsDialog.close();
    };
}

var consultationWidget = document.getElementById("khung-tu-van");
var consultationMenu = document.getElementById("thuc-don-tu-van");
var consultationToggle = document.getElementById("nut-mo-tu-van");
var consultationClose = document.getElementById("nut-dong-tu-van");
var consultationRegister = document.getElementById("nut-dang-ky-tu-van");

if (consultationWidget && consultationMenu && consultationToggle && consultationClose && consultationRegister) {
    function setConsultationMenuOpen(isOpen) {
        consultationMenu.hidden = !isOpen;
        consultationWidget.classList.toggle("dang-mo", isOpen);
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
}

if (turntableControls) {
    turntableControls.addEventListener("click", function (event) {
        var angleButton = event.target.closest("button[data-angle]");
        if (!angleButton || !activeTurntableFrames.length) {
            return;
        }

        var targetFrame = Math.round(Number(angleButton.dataset.angle) / 360 * activeTurntableFrames.length);
        showTurntableFrame(targetFrame);
    });
}

window.addEventListener("resize", resizeTurntableCanvas);

function clearRequestedCarFromUrl() {
    if (!window.history || typeof window.history.replaceState !== "function") {
        return;
    }

    var currentUrl = new URL(window.location.href);
    if (!currentUrl.searchParams.has("xe")) {
        return;
    }

    currentUrl.searchParams.delete("xe");
    window.history.replaceState(
        null,
        "",
        currentUrl.pathname.slice(currentUrl.pathname.lastIndexOf("/") + 1) + currentUrl.search + currentUrl.hash
    );
}

if (carDetailsDialog) {
    carDetailsDialog.onclick = function (event) {
        if (event.target === carDetailsDialog) {
            carDetailsDialog.close();
        }
    };

    carDetailsDialog.onclose = function () {
        if (carDetailsDialog.open) {
            return;
        }

        activeTurntableCar = null;
        activeTurntableFrames = [];
        activeTurntableImages = [];
        turntableCanvas.hidden = true;
        turntableAngleBadge.hidden = true;
        turntableHint.hidden = true;
        turntableControls.hidden = true;
        turntableStatus.hidden = true;
        detailsHero.classList.remove("dang-xoay");
        clearRequestedCarFromUrl();
        if (detailsOpener && detailsOpener.isConnected) {
            detailsOpener.focus();
        }
    };
}

var welcomeGate = document.getElementById("man-chao");
var welcomeEnter = document.getElementById("nut-vao-trang");
var welcomeSkip = document.getElementById("nut-bo-qua-man-chao");
var welcomeMute = document.getElementById("nut-tat-bat-am-thanh");
var welcomeEnterLabel = document.getElementById("nhan-nut-vao-trang");
var welcomeEngineSound = document.getElementById("am-thanh-dong-co");
var welcomeSessionKey = "apexMotorsWelcomeVisited";
var requestedCarId = new URLSearchParams(window.location.search).get("xe");
var welcomeReady = Boolean(
    welcomeGate && welcomeEnter && welcomeSkip && welcomeMute && welcomeEnterLabel && welcomeEngineSound
);

function playWelcomeEngineSound() {
    if (!welcomeEngineSound) {
        console.error("The welcome engine sound element is missing.");
        return;
    }

    try {
        welcomeEngineSound.currentTime = 0;
        welcomeEngineSound.volume = 0.4;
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

if (welcomeReady) {
    welcomeMute.addEventListener("click", function () {
        welcomeEngineSound.muted = !welcomeEngineSound.muted;
        welcomeMute.setAttribute("aria-pressed", String(welcomeEngineSound.muted));
        welcomeMute.textContent = dich(welcomeEngineSound.muted ? "BẬT ÂM THANH" : "TẮT ÂM THANH");
    });

    welcomeSkip.addEventListener("click", function () {
        welcomeEngineSound.pause();
        welcomeGate.close();
        document.body.classList.remove("man-chao-dang-mo");
        sessionStorage.setItem(welcomeSessionKey, "true");
    });

    if (requestedCarId) {
        sessionStorage.setItem(welcomeSessionKey, "true");
    }

    if (!sessionStorage.getItem(welcomeSessionKey)) {
        welcomeGate.showModal();
        document.body.classList.add("man-chao-dang-mo");
        welcomeEnter.focus();

        welcomeGate.addEventListener("cancel", function (event) {
            event.preventDefault();
        });

        welcomeEnter.addEventListener("click", function () {
            welcomeEnter.disabled = true;
            welcomeEnterLabel.textContent = "XE ĐANG LƯỚT QUA";
            playWelcomeEngineSound();
            welcomeGate.classList.add("dang-luot-qua");

            var exitDelay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2200;
            window.setTimeout(function () {
                welcomeGate.close();
                document.body.classList.remove("man-chao-dang-mo");
                sessionStorage.setItem(welcomeSessionKey, "true");
            }, exitDelay);
        });
    }
}

if (requestedCarId && carDetailsData[requestedCarId]) {
    if (welcomeGate) {
        // Old links such as index.html?xe=... open the model on the models page,
        // so closing the details dialog leaves the visitor there instead of the homepage.
        window.location.replace("sanpham.html" + window.location.search + window.location.hash);
    } else if (carDetailsDialog) {
        showCarDetails(requestedCarId);
    }
}

document.addEventListener("apexLanguageChanged", function () {
    updateCurrencyFormatters();
    updateSalesCards();
    updatePinnedCount();
    applyPinnedFilter();

    if (welcomeReady) {
        welcomeMute.textContent = dich(welcomeEngineSound.muted ? "BẬT ÂM THANH" : "TẮT ÂM THANH");
        if (welcomeEnter.disabled) {
            welcomeEnterLabel.textContent = dich("XE ĐANG LƯỚT QUA");
        } else {
            welcomeEnterLabel.textContent = dich("VÀO APEX MOTORS");
        }
    }

    if (carDetailsDialog && carDetailsDialog.open && currentCarDetailsId) {
        var openCarId = currentCarDetailsId;
        carDetailsDialog.close();
        showCarDetails(openCarId);
    }
});
