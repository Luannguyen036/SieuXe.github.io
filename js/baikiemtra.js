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
    "bugatti-divo": bugattiDivoFrames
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
        speedLabel: "MỐC TỐC ĐỘ KHÍ ĐỘNG HỌC",
        price: "Khoảng €7 triệu theo giá công bố",
        priceEUR: 7000000,
        topSpeed: "370",
        speedNote: "2.100 KG LỰC ÉP TẠI TỐC ĐỘ NÀY",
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
        story: "W16 Mistral là roadster lấy cảm hứng từ gió mistral, mẫu xe mở mui cuối cùng sử dụng động cơ W16 huyền thoại của Bugatti. Xe được tái thiết kế phần monocoque thay vì đơn giản cắt mui, tạo khoang lái hai chỗ open-top vừa an toàn vừa bảo toàn khí động học. Mỗi chiếc Mistral được cá nhân hóa sâu theo từng chủ xe, với các khuôn màu, vật liệu và họa tiết độc quyền.",
        sourceUrl: "https://newsroom.bugatti.com/press-releases/bugatti-w16-mistral-the-ultimate-roadster",
        sourceLabel: "Nguồn chính thức: Bugatti Newsroom",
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
        story: "Huayra Imola là phiên bản giới hạn được Pagani phát triển sau loạt thử nghiệm trên đường đua và đường công cộng. Xe dùng thân carbon-titanium, hệ thống khí động học chủ động và bộ phanh carbon-ceramic, đồng thời nâng công suất động cơ AMG V12 lên 838 CV. Chỉ năm chiếc được sản xuất, nên Imola vừa mang tính bản đặc biệt vừa là chuẩn mực hiệu năng cho dòng Huayra.",
        sourceUrl: "https://www.pagani.com/",
        sourceLabel: "Nguồn chính thức: Pagani Automobili",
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
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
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
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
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
        brand: "BMW · I6 TWIN-TURBO",
        name: "M4 Competition",
        tagline: "Coupé hiệu năng cao với động cơ 6 xy-lanh thẳng hàng tăng áp kép 3.0 lít, 510 mã lực.",
        story: "BMW M4 Competition (G82) dùng động cơ S58 3.0 lít 6 xy-lanh thẳng hàng tăng áp kép, công suất 510 PS tại 6.250 vòng/phút và mô-men xoắn 650 Nm từ 2.750 đến 5.500 vòng/phút. Xe kết hợp hộp số tự động 8 cấp M Steptronic với Drivelogic, dẫn động cầu sau và vi sai chủ động M, tăng tốc 0–100 km/h trong 3,9 giây; tốc độ tối đa được giới hạn ở 250 km/h, hoặc 290 km/h khi trang bị gói M Driver's Package. Mui xe bằng sợi carbon là trang bị chuẩn, trọng lượng DIN khoảng 1.725 kg.",
        sourceUrl: "https://www.bmw-m.com/en/all-models/overview-m-and-m-performance/bmw-m4-coupe/2024/bmw-m4-coupe-and-m4-competition-coupe.html",
        sourceLabel: "Nguồn chính thức: BMW M",
        price: "Từ khoảng €104.700 tại Đức (đã gồm VAT 19%)",
        priceSecondary: "Giá niêm yết tại Đức, đã gồm VAT 19%, chưa gồm phí trước bạ và lăn bánh",
        cardPrice: "Từ khoảng €104.700 tại Đức",
        priceEUR: 104700,
        topSpeed: "250",
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
        speedValue: 250,
        power: "510 PS",
        acceleration: "3,9 giây",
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
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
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
        speedNote: "KM/H · THAM KHẢO",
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
        speedNote: "KM/H · GIỚI HẠN ĐIỆN TỬ",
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
    }

    ,
    "bugatti-centodieci": {
        brand: "BUGATTI · W16 QUAD-TURBO",
        name: "Centodieci",
        tagline: "Phiên bản giới hạn 10 chiếc tri ân EB110, động cơ W16 1.600 mã lực và nhẹ hơn Chiron 20 kg.",
        story: "Bugatti Centodieci (tiếng Ý: “110”) ra mắt ngày 16/8/2019 tại The Quail nhân kỷ niệm 110 năm thành lập Bugatti, là lời tri ân mẫu siêu xe EB110 thập niên 1990. Xe dựa trên nền Chiron nhưng có thân xe mới hoàn toàn, thấp hơn và nhẹ hơn Chiron khoảng 20 kg. Động cơ W16 8.0L tăng áp kép bốn tầng cho 1.600 PS tại 7.050 vòng/phút và 1.600 Nm từ 2.250 đến 7.000 vòng/phút, kết hợp hộp số ly hợp kép 7 cấp và dẫn động bốn bánh. Xe tăng tốc 0–100 km/h trong 2,4 giây và bị giới hạn điện tử ở 380 km/h. Chỉ 10 chiếc được chế tạo thủ công tại Molsheim với giá khoảng €8 triệu chưa gồm thuế, giao xe từ năm 2022.",
        sourceUrl: "https://www.bugatti.com/en/models/centodieci",
        sourceLabel: "Nguồn chính thức: Bugatti Centodieci",
        price: "Khoảng €8 triệu (giá công bố ban đầu)",
        priceSecondary: "Giá công bố khi ra mắt, chưa gồm thuế và phí",
        cardPrice: "Khoảng €8 triệu (giá công bố ban đầu)",
        priceEUR: 8000000,
        topSpeed: "380",
        speedNote: "KM/H · GIỚI HẠN ĐIỆN TỬ",
        speedValue: 380,
        power: "1.600 PS",
        acceleration: "2,4 giây",
        specifications: [
            ["Động cơ", "W16 8.0L, 4 bộ tăng áp"],
            ["Dung tích", "7.993 cc"],
            ["Công suất", "1.600 PS tại 7.050 vòng/phút"],
            ["Mô-men xoắn", "1.600 Nm tại 2.250–7.000 vòng/phút"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,4 giây"],
            ["Tốc độ tối đa", "380 km/h (giới hạn điện tử)"],
            ["Trọng lượng", "Khoảng 1.995 kg (DIN)"],
            ["Kích thước (D × R × C)", "4.665 × 2.020,5 × 1.215,5 mm"],
            ["Chiều dài cơ sở", "2.711 mm"],
            ["Số lượng", "Giới hạn 10 chiếc"]
        ]
    },
    "bugatti-chiron-profilee": {
        brand: "BUGATTI · W16 QUAD-TURBO",
        name: "Chiron Profilée",
        tagline: "Phiên bản độc bản với đuôi vịt cố định, động cơ W16 1.500 mã lực, từng được bán đấu giá gần 9,79 triệu euro.",
        story: "Chiron Profilée là mẫu xe độc bản được Bugatti hoàn thiện như một phương án nằm giữa Chiron Pur Sport và Chiron Super Sport, công bố cuối năm 2022. Xe dùng động cơ W16 8.0L tăng áp kép 1.500 PS, hộp số ly hợp kép 7 cấp với tỷ số truyền ngắn hơn 15% và đạt vòng tua 6.900 vòng/phút. Cánh gió sau cố định hoà vào thân xe cùng màu sơn Argent Atlantique chỉ dùng riêng cho chiếc xe này, nội thất lần đầu bọc da dệt trên một chiếc Chiron. Ngày 1/2/2023 tại RM Sotheby's Paris, Chiron Profilée được bán với giá 9.792.500 euro, trở thành xe mới có giá trị nhất từng được bán đấu giá.",
        sourceUrl: "https://newsroom.bugatti.com/en/press-releases/bugatti-chiron-profilee-becomes-most-valuable-new-car-ever-auctioned",
        sourceLabel: "Nguồn chính thức: Bugatti Newsroom",
        price: "Khoảng €9,79 triệu (giá đấu giá)",
        priceSecondary: "Giá trúng đấu giá tại RM Sotheby's Paris tháng 2/2023",
        cardPrice: "Khoảng €9,79 triệu (giá đấu giá)",
        priceEUR: 9792500,
        topSpeed: "380",
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
        speedValue: 380,
        power: "1.500 PS",
        acceleration: "2,3 giây",
        specifications: [
            ["Động cơ", "W16 8.0L, 4 bộ tăng áp"],
            ["Dung tích", "7.993 cc"],
            ["Công suất", "1.500 PS tại 6.900 vòng/phút"],
            ["Mô-men xoắn", "1.600 Nm"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,3 giây"],
            ["Tăng tốc 0–200 km/h", "5,5 giây"],
            ["Tăng tốc 0–300 km/h", "12,4 giây"],
            ["Tốc độ tối đa", "380 km/h (giới hạn điện tử)"],
            ["Số lượng", "Duy nhất 1 chiếc"]
        ]
    },
    "bugatti-la-voiture-noire": {
        brand: "BUGATTI · W16 QUAD-TURBO",
        name: "La Voiture Noire",
        tagline: "Mẫu xe độc bản tri ân Type 57 SC Atlantic của Jean Bugatti, động cơ W16 1.500 mã lực và 6 ống xả.",
        story: "La Voiture Noire (“chiếc xe màu đen” trong tiếng Pháp) được Bugatti giới thiệu tại Geneva Motor Show 2019 nhân kỷ niệm 110 năm thành lập hãng, là mẫu xe độc bản kế thừa tên gọi của chiếc Type 57 SC Atlantic huyền thoại mà Jean Bugatti từng sở hữu. Thân xe kéo dài về phía sau với đường sống lưng chạy dọc như bản gốc, cụm đèn trước chế tác thủ công, cửa kính một mảnh và sáu ống xả xếp giữa. Động cơ W16 8.0L tăng áp kép cho công suất 1.500 PS và mô-men xoắn 1.600 Nm, kết hợp hộp số ly hợp kép 7 cấp cùng dẫn động bốn bánh. Giá công bố khi ra mắt là €11 triệu trước thuế; xe thuộc bộ sưu tập tư nhân và không được bán công khai.",
        sourceUrl: "https://newsroom.bugatti.com/press-releases/bugatti-la-voiture-noire-new-custodian",
        sourceLabel: "Nguồn chính thức: Bugatti Newsroom",
        price: "Khoảng €11 triệu trước thuế",
        priceSecondary: "Giá công bố khi ra mắt, chưa gồm thuế và phí",
        cardPrice: "Khoảng €11 triệu trước thuế",
        priceEUR: 11000000,
        topSpeed: "420",
        speedNote: "KM/H · THAM KHẢO",
        speedValue: 420,
        power: "1.500 PS",
        acceleration: "2,4 giây",
        specifications: [
            ["Động cơ", "W16 8.0L, 4 bộ tăng áp"],
            ["Dung tích", "7.993 cc"],
            ["Công suất", "1.500 PS"],
            ["Mô-men xoắn", "1.600 Nm"],
            ["Hộp số", "Ly hợp kép 7 cấp"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "2,4 giây"],
            ["Tốc độ tối đa", "420 km/h (tham khảo)"],
            ["Thân xe", "Độc bản, lấy cảm hứng từ Type 57 SC Atlantic"],
            ["Ống xả", "6 ống xả đặt giữa"],
            ["Số lượng", "Duy nhất 1 chiếc"]
        ]
    },
    "maybach-exelero": {
        brand: "MAYBACH · V12 TWIN-TURBO",
        name: "Exelero",
        tagline: "Coupé độc bản hợp tác cùng Fulda năm 2005, động cơ V12 700 mã lực từng đạt 351,45 km/h tại Nardò.",
        story: "Maybach Exelero là mẫu coupé hai chỗ độc bản do Maybach (DaimlerChrysler) hợp tác cùng hãng lốp Fulda thực hiện năm 2005, dựa trên nền Maybach 57 và được hãng Stola tại Torino chế tạo. Xe sinh ra để thử nghiệm dòng lốp tốc độ cao Fulda Carat Exelero 315/25 ZR23. Động cơ V12 5.9L tăng áp kép phát ra 700 PS và 1.020 Nm, đi kèm hộp số tự động 5 cấp dẫn động cầu sau. Ngày 1/5/2005, tay đua Klaus Ludwig lái Exelero đạt 351,45 km/h trên vòng thử nghiệm cao tốc Nardò, lập kỷ lục cho xe limousine trên lốp tiêu chuẩn. Hiện xe thuộc bộ sưu tập tư nhân và không có giá bán chính thức.",
        sourceUrl: "https://mercedes-benz-publicarchive.com/marsClassic/en/instance/picture/Maybach-Exelero-high-performance-vehicle-concept-car.xhtml?oid=6608517",
        sourceLabel: "Nguồn chính thức: Mercedes-Benz Public Archive",
        price: "Xe độc bản; không có giá bán chính thức được công bố",
        priceSecondary: "Chưa công bố chính thức",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "351",
        speedNote: "KM/H · KỶ LỤC TẠI NARDÒ (2005)",
        speedValue: 351,
        power: "700 PS",
        acceleration: "4,4 giây",
        specifications: [
            ["Động cơ", "V12 5.9L tăng áp kép"],
            ["Dung tích", "5.908 cc"],
            ["Công suất", "700 PS tại 5.000 vòng/phút"],
            ["Mô-men xoắn", "1.020 Nm tại 2.500 vòng/phút"],
            ["Hộp số", "Tự động 5 cấp"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "4,4 giây"],
            ["Tốc độ tối đa", "351,45 km/h tại Nardò (2005)"],
            ["Trọng lượng", "Khoảng 2.665 kg"],
            ["Kích thước (D × R × C)", "5.890 × 2.140 × 1.390 mm"],
            ["Chiều dài cơ sở", "3.390 mm"],
            ["Lốp", "Fulda Carat Exelero 315/25 ZR23"],
            ["Số lượng", "Duy nhất 1 chiếc"]
        ]
    },
    "pagani-codalunga": {
        brand: "PAGANI · V12 TWIN-TURBO",
        name: "Huayra Codalunga",
        tagline: "Phiên bản đuôi dài giới hạn 5 chiếc của Grandi Complicazioni, động cơ V12 tăng áp kép 840 mã lực.",
        story: "Huayra Codalunga (tiếng Ý: “đuôi dài”) được Pagani giới thiệu tháng 6/2022 thông qua bộ phận Grandi Complicazioni, phát triển theo yêu cầu của hai khách hàng sưu tầm từ năm 2018. Lấy cảm hứng từ những xe đua đuôi dài tại Le Mans thập niên 1960, thân xe dài hơn Huayra Coupé 360 mm, nắp động cơ rộng hơn 3,7 m² và hệ thống xả bằng titan chỉ nặng 4,4 kg. Động cơ V12 6.0L tăng áp kép cho 840 CV và 1.100 Nm, hộp số tuần tự 7 cấp đặt ngang do Xtrac chế tạo. Chỉ 5 chiếc được sản xuất và đã bán hết, giá khởi điểm từ €7 triệu.",
        sourceUrl: "https://www.pagani.com/huayra-codalunga/",
        sourceLabel: "Nguồn chính thức: Pagani Automobili",
        price: "Từ khoảng €7 triệu (giá khởi điểm)",
        priceSecondary: "Giá công bố là mức khởi điểm, chưa gồm thuế và phí",
        cardPrice: "Từ khoảng €7 triệu (giá khởi điểm)",
        priceEUR: 7000000,
        topSpeed: "370",
        speedNote: "KM/H · THÔNG SỐ CÔNG BỐ",
        speedValue: 370,
        power: "840 CV",
        acceleration: "Khoảng 2,7 giây",
        specifications: [
            ["Động cơ", "V12 6.0L tăng áp kép"],
            ["Dung tích", "5.980 cc"],
            ["Công suất", "840 CV tại 5.900 vòng/phút"],
            ["Mô-men xoắn", "1.100 Nm tại 2.000–5.600 vòng/phút"],
            ["Hộp số", "Tuần tự 7 cấp Xtrac"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tăng tốc 0–100 km/h", "Khoảng 2,7 giây"],
            ["Tốc độ tối đa", "Khoảng 370 km/h"],
            ["Trọng lượng", "Khoảng 1.280 kg"],
            ["Kích thước (D × R × C)", "4.912 × 2.280 × 1.174 mm"],
            ["Chiều dài cơ sở", "2.795 mm"],
            ["Số lượng", "Giới hạn 5 chiếc"]
        ]
    },
    "sp-automotive-chaos": {
        brand: "SP AUTOMOTIVE · V10 TWIN-TURBO",
        name: "Chaos",
        tagline: "Siêu xe “ultracar” của Hy Lạp với động cơ V10 tăng áp kép, bản Zero Gravity công bố tới 3.065 mã lực.",
        story: "SP Automotive Chaos do Spyros Panopoulos Automotive (Athens, Hy Lạp) giới thiệu ngày 1/11/2021, hướng tới vai trò “ultracar” đầu tiên của Hy Lạp. Xe dùng động cơ V10 4.0L tăng áp kép với hai phiên bản: Earth công bố khoảng 2.049 mã lực, Zero Gravity bổ sung hệ hybrid và công bố tới 3.065 mã lực, vòng tua tối đa 12.200 vòng/phút. Thân xe bằng carbon, Zylon và kevlar, khung liền khối Zylon cùng nhiều chi tiết in 3D. Hãng công bố tăng tốc 0–100 km/h trong 1,55 giây (bản Zero Gravity) và tốc độ trên 500 km/h, giá từ €5,5 triệu đến €12,4 triệu. Các con số này do hãng công bố và chưa được kiểm chứng độc lập.",
        sourceUrl: "https://spyrospanopoulos.com/chaos/",
        sourceLabel: "Nguồn chính thức: SP Automotive",
        price: "Từ khoảng €5,5 triệu (bản Earth)",
        priceSecondary: "Giá hãng công bố: bản Zero Gravity lên tới €12,4 triệu",
        cardPrice: "Từ khoảng €5,5 triệu (bản Earth)",
        priceEUR: 5500000,
        topSpeed: "500+",
        speedNote: "KM/H · HÃNG CÔNG BỐ, CHƯA KIỂM CHỨNG",
        speedValue: 500,
        power: "3.065 HP",
        acceleration: "1,9 giây (hãng công bố)",
        specifications: [
            ["Động cơ", "V10 4.0L tăng áp kép"],
            ["Dung tích", "3.956 cc"],
            ["Công suất", "2.049 HP (Earth) · 3.065 HP (Zero Gravity)"],
            ["Mô-men xoắn", "1.389 Nm (Earth) · 1.984 Nm (Zero Gravity)"],
            ["Vòng tua tối đa", "12.200 vòng/phút (Zero Gravity)"],
            ["Hộp số", "Ly hợp kép 7 cấp (Earth) · 8 cấp (Zero Gravity)"],
            ["Hệ dẫn động", "4 bánh toàn thời gian"],
            ["Tăng tốc 0–100 km/h", "1,9 giây (Earth) · 1,55 giây (Zero Gravity)"],
            ["Tốc độ tối đa", "Trên 500 km/h (hãng công bố)"],
            ["Trọng lượng", "Khoảng 1.388 kg (Earth) · 1.272 kg (Zero Gravity)"],
            ["Kích thước (D × R × C)", "5.053 × 2.068 × 1.121 mm"],
            ["Chiều dài cơ sở", "2.854 mm"],
            ["Số lượng", "Tối đa 100 chiếc (dự kiến)"],
            ["Lưu ý", "Thông số do hãng công bố, chưa được kiểm chứng độc lập"]
        ]
    },
    "rolls-royce-sweptail": {
        brand: "ROLLS-ROYCE · V12",
        name: "Sweptail",
        tagline: "Coupé coachbuilt độc bản dựa trên Phantom Coupé, ra mắt tại Villa d'Este 2017 với mui kính toàn cảnh.",
        story: "Rolls-Royce Sweptail là mẫu xe coachbuilt trọn gói đầu tiên của hãng trong khoảng 70 năm, được một khách hàng đặt từ năm 2013 và hoàn thiện sau bốn năm. Xe ra mắt tại Concorso d'Eleganza Villa d'Este ngày 27/5/2017, dựa trên nền Phantom Coupé với động cơ V12 6.75L hút khí tự nhiên 453 mã lực và hộp số tự động 8 cấp ZF. Thiết kế lấy cảm hứng từ xe coachbuilt thập niên 1920–1930 và du thuyền đua: mui kính toàn cảnh, đuôi vuốt dài “swept tail” và thân xe phủ kín xuống gầm. Rolls-Royce không công bố giá; báo chí ước tính khoảng 10 triệu bảng Anh.",
        sourceUrl: "https://newsroom.rolls-roycemotorcars.com/rolls-royce-sweptail---the-realisation-of-one-customers-coachbuilt-dream",
        sourceLabel: "Nguồn chính thức: Rolls-Royce Newsroom",
        price: "Xe độc bản; giá báo chí ước tính khoảng £10 triệu",
        priceSecondary: "Chưa công bố chính thức",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "241",
        speedNote: "KM/H · THAM KHẢO",
        speedValue: 241,
        power: "453 mã lực",
        acceleration: "Chưa công bố",
        specifications: [
            ["Động cơ", "V12 6.75L hút khí tự nhiên"],
            ["Dung tích", "6.749 cc"],
            ["Công suất", "453 mã lực"],
            ["Mô-men xoắn", "720 Nm"],
            ["Hộp số", "Tự động 8 cấp ZF"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tốc độ tối đa", "Khoảng 241 km/h (giới hạn)"],
            ["Thân xe", "Coupé coachbuilt 2 chỗ, mui kính toàn cảnh"],
            ["Khung xe", "Rolls-Royce Phantom Coupé"],
            ["Số lượng", "Duy nhất 1 chiếc"]
        ]
    },
    "rolls-royce-boat-tail": {
        brand: "ROLLS-ROYCE · V12 TWIN-TURBO",
        name: "Boat Tail",
        tagline: "Roadster coachbuilt 3 chiếc với phần đuôi mở kiểu cánh bướm thành khu vực tiệc ngoài trời.",
        story: "Rolls-Royce Boat Tail là mẫu coachbuilt thứ hai của hãng trong thời kỳ Goodwood, ra mắt ngày 27/5/2021 và mở ra bộ phận Rolls-Royce Coachbuild. Xe dựng trên nền Architecture of Luxury của Phantom với động cơ V12 6.75L tăng áp kép 563 mã lực, 900 Nm, hộp số tự động 8 cấp ZF dẫn động cầu sau. Thân xe làm thủ công từ nhôm với 1.813 chi tiết chế tạo riêng, lấy cảm hứng từ du thuyền J-Class thập niên 1930. Cánh đuôi sau mở kiểu cánh bướm để lộ khu vực hosting suite cùng cặp đồng hồ Bovet đặt riêng. Có tổng cộng 3 chiếc được chế tạo cho 3 khách hàng; báo chí ước tính giá khoảng 28 triệu USD mỗi chiếc.",
        sourceUrl: "https://newsroom.rolls-roycemotorcars.com/rolls-royce-boat-tail-a-counterpoint-to-industrialised-luxury",
        sourceLabel: "Nguồn chính thức: Rolls-Royce Newsroom",
        price: "Xe coachbuilt; giá báo chí ước tính khoảng 28 triệu USD",
        priceSecondary: "Chưa công bố chính thức",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "250",
        speedNote: "KM/H · GIỚI HẠN ĐIỆN TỬ",
        speedValue: 250,
        power: "563 mã lực",
        acceleration: "Chưa công bố",
        specifications: [
            ["Động cơ", "V12 6.75L tăng áp kép"],
            ["Dung tích", "6.749 cc"],
            ["Công suất", "563 mã lực tại 5.000 vòng/phút"],
            ["Mô-men xoắn", "900 Nm tại 1.700 vòng/phút"],
            ["Hộp số", "Tự động 8 cấp ZF"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tốc độ tối đa", "Khoảng 250 km/h (giới hạn điện tử)"],
            ["Chiều dài", "Khoảng 5.760 mm"],
            ["Chiều rộng", "Khoảng 2.032 mm"],
            ["Chiều dài cơ sở", "3.321 mm"],
            ["Chi tiết đặt riêng", "1.813 chi tiết chế tạo riêng"],
            ["Số lượng", "Giới hạn 3 chiếc"]
        ]
    },
    "rolls-royce-la-rose-noire": {
        brand: "ROLLS-ROYCE · V12 TWIN-TURBO",
        name: "La Rose Noire Droptail",
        tagline: "Roadster coachbuilt đầu tiên trong 4 chiếc Droptail, lấy cảm hứng từ hoa hồng đen Black Baccara.",
        story: "La Rose Noire Droptail được Rolls-Royce công bố ngày 20/8/2023 tại Pebble Beach, là chiếc đầu tiên trong bốn mẫu Droptail coachbuilt. Xe lấy cảm hứng từ hoa hồng đen Black Baccara của Pháp với lớp sơn đỏ “True Love” đổi sắc theo ánh sáng, mui cứng carbon tháo rời và kính điện biến màu. Nội thất có tác phẩm gỗ 1.603 mảnh black sycamore ghép thành những cánh hoa rơi, cùng đồng hồ Audemars Piguet đặt riêng có thể tháo ra đeo tay. Động cơ V12 6.75L tăng áp kép cho 593 mã lực và 840 Nm, hộp số tự động 8 cấp dẫn động cầu sau. Rolls-Royce không công bố giá; báo chí ước tính trên 25 triệu USD.",
        sourceUrl: "https://newsroom.rolls-roycemotorcars.com/rolls-royce-unveils-la-rose-noire-the-first-droptail-coachbuild-commission/",
        sourceLabel: "Nguồn chính thức: Rolls-Royce Newsroom",
        price: "Xe coachbuilt; giá báo chí ước tính trên 25 triệu USD",
        priceSecondary: "Chưa công bố chính thức",
        cardPrice: "Liên hệ báo giá",
        priceEUR: null,
        topSpeed: "250",
        speedNote: "KM/H · GIỚI HẠN ĐIỆN TỬ",
        speedValue: 250,
        power: "593 mã lực",
        acceleration: "Chưa công bố",
        specifications: [
            ["Động cơ", "V12 6.75L tăng áp kép"],
            ["Dung tích", "6.749 cc"],
            ["Công suất", "593 mã lực"],
            ["Mô-men xoắn", "840 Nm"],
            ["Hộp số", "Tự động 8 cấp ZF"],
            ["Hệ dẫn động", "Cầu sau"],
            ["Tốc độ tối đa", "Khoảng 250 km/h (giới hạn điện tử)"],
            ["Thân xe", "Roadster coachbuilt, mui cứng tháo rời"],
            ["Chiều dài", "Khoảng 5.300 mm"],
            ["Chiều rộng", "Khoảng 2.000 mm"],
            ["Chi tiết đặt riêng", "1.603 mảnh gỗ ghép hình cánh hoa"],
            ["Số lượng", "1 trong 4 chiếc Droptail"]
        ]
    }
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
                : carId === "mclaren-720s"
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
    if (
        carId === "777"
        || carId === "tourbillon"
        || carId === "aventador"
        || carId === "veneno"
        || carId === "bugatti-mistral"
        || carId === "pagani-imola"
        || carId === "mclaren-720s"
        || carId === "apollo-evo"
        || carId === "bmw-m4"
        || carId === "apollo-ie"
        || carId === "fxxk-evo"
        || carId === "bugatti-divo"
    ) {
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
