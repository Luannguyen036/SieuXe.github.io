(function () {
  var cards = Array.from(document.querySelectorAll('.xe-vn-card'));
  var search = document.getElementById('tim-xe');
  var brand = document.getElementById('loc-hang');
  var type = document.getElementById('loc-dong-xe');
  var count = document.getElementById('dem-ket-qua');
  var empty = document.getElementById('khong-co-ket-qua');
  var compare = Array.from(document.querySelectorAll('.chon-so-sanh'));
  var tbody = document.querySelector('#bang-so-sanh tbody');
  var compareStatus = document.getElementById('trang-thai-so-sanh');

  // Link trực tiếp tới trang hãng/nhà phân phối để người đọc kiểm tra phiên bản mới nhất.
  var officialByBrand = {
    'VinFast': { origin: 'Việt Nam', url: 'https://vinfastauto.com/vn_vi/oto-dien', label: 'VinFast · danh mục ô tô điện' },
    'Toyota': { origin: 'Nhật Bản', url: 'https://www.toyota.com.vn/', label: 'Toyota Việt Nam' },
    'Honda': { origin: 'Nhật Bản', url: 'https://www.honda.com.vn/o-to/san-pham', label: 'Honda Việt Nam · ô tô' },
    'Hyundai': { origin: 'Hàn Quốc', url: 'https://hyundai.thanhcong.vn/', label: 'Hyundai Thành Công Việt Nam' },
    'Kia': { origin: 'Hàn Quốc', url: 'https://thacoauto.vn/', label: 'THACO AUTO · Kia' },
    'Mitsubishi': { origin: 'Nhật Bản', url: 'https://www.mitsubishi-motors.com.vn/', label: 'Mitsubishi Motors Việt Nam' },
    'Ford': { origin: 'Hoa Kỳ', url: 'https://www.ford.com.vn/', label: 'Ford Việt Nam' },
    'Mazda': { origin: 'Nhật Bản', url: 'https://thacoauto.vn/', label: 'THACO AUTO · Mazda' },
    'Suzuki': { origin: 'Nhật Bản', url: 'https://suzuki.com.vn/', label: 'Việt Nam Suzuki' },
    'Isuzu': { origin: 'Nhật Bản', url: 'https://isuzu-vietnam.com/', label: 'Isuzu Việt Nam' },
    'BYD': { origin: 'Trung Quốc', url: 'https://www.byd.com/vn', label: 'BYD Việt Nam' },
    'Peugeot': { origin: 'Pháp', url: 'https://thacoauto.vn/', label: 'THACO AUTO · Peugeot' },
    'MG': { origin: 'Thương hiệu Anh; thuộc SAIC Motor', url: 'https://mgmotor.com.vn/', label: 'MG Việt Nam' },
    'Lexus': { origin: 'Nhật Bản', url: 'https://www.lexus.com.vn/', label: 'Lexus Việt Nam' },
    'BMW': { origin: 'Đức', url: 'https://www.bmw.vn/', label: 'BMW Việt Nam' },
    'Mercedes-Benz': { origin: 'Đức', url: 'https://www.mercedes-benz.com.vn/', label: 'Mercedes-Benz Việt Nam' }
  };
  var officialByModel = {
    vf3: ['https://vinfastauto.com/vn_vi/vinfast-ra-mat-toan-cau-mau-xe-do-thi-vf-3-giai-phap-di-chuyen-xanh-cho-tat-ca-moi-nguoi', 'VinFast · giới thiệu VF 3'],
    vf5: ['https://vinfastauto.com/vn_vi/node/11462', 'VinFast · thông tin VF 5'],
    vf6: ['https://vinfastauto.com/vn_vi/thong-so-vf-6-moi-nhat', 'VinFast · thông số VF 6'],
    vf7: ['https://vinfastauto.com/vn_vi/kich-thuoc-vf-7', 'VinFast · thông số VF 7'],
    vf8: ['https://vinfastauto.com/vn_vi/dat-coc-xe-vf8-the-all-new-2026', 'VinFast · VF 8 thế hệ mới'],
    vios: ['https://www.toyota.com.vn/vios', 'Toyota · Vios'],
    'corolla-cross': ['https://www.toyota.com.vn/corolla-cross', 'Toyota · Corolla Cross'],
    city: ['https://www.honda.com.vn/o-to/san-pham/honda-city/index.html', 'Honda Việt Nam · Honda City'],
    crv: ['https://www.honda.com.vn/o-to/san-pham/honda-crv/index.html', 'Honda · CR-V'],
    accent: ['https://hyundai.thanhcong.vn/htv/tin-cong-ty/hyundai-accent-hoan-toan-moi-ra-mat-thi-truong-viet-nam', 'Hyundai Thành Công · Accent'],
    xpander: ['https://www.mitsubishi-motors.com.vn/tin-tuc-mitsubishi-xpander-co-may-cho-danh-gia-khong-gian-thuc-te-cho-gia-dinh-4-7-nguoi-n154584-html', 'Mitsubishi Motors Việt Nam · Xpander'],
    xforce: ['https://www.mitsubishi-motors.com.vn/en/news/introduce-mitsubishi-xforce-2026-leading-the-segment-with-the-elevating-standards-journey-n154106.html', 'Mitsubishi Motors Việt Nam · Xforce 2026'],
    seltos: ['https://thacoauto.vn/booking-online/kia-new-seltos-15l-at', 'THACO AUTO · Kia Seltos'],
    cx5: ['https://thacoauto.vn/en/thaco-auto-launches-new-mazda-cx-5-on-to-new-heights-1', 'THACO AUTO · Mazda CX-5'],
    ranger: ['https://www.ford.com.vn/showroom/trucks/ford-ranger/', 'Ford Việt Nam · Ranger'],
    xl7: ['https://suzuki.com.vn/pages/xl7-hybrid-chinh-thuc-ra-mat-tai-viet-nam', 'Việt Nam Suzuki · XL7 Hybrid'],
    dmax: ['https://isuzu-vietnam.com/oto/xe-ban-tai-isuzu-d-max-utr-800-1-9l-4x2-mt/', 'Isuzu Việt Nam · D-Max'],
    atto3: ['https://www.byd.com/vn/car/atto3', 'BYD · Atto 3'],
    '2008': ['https://thacoauto.vn/en/kham-pha-quy-trinh-san-xuat-xe-peugeot-tai-thaco-chu-lai', 'THACO AUTO · Peugeot 2008 và sản xuất'],
    mg4: ['https://mgmotor.com.vn/', 'MG Việt Nam · danh mục sản phẩm'],
    es: ['https://www.lexus.com.vn/en/models/es/es-300h.html', 'Lexus · ES'],
    '3series': ['https://www.bmw.vn/en/all-models/3-series.html', 'BMW · 3 Series'],
    cclass: ['https://www.mercedes-benz.com.vn/vi/passengercars/models/saloon/c-class/overview.html', 'Mercedes-Benz · C-Class']
  };
  var assemblyByModel = {
    vf3: 'Việt Nam — VinFast đặt tổ hợp sản xuất tại Hải Phòng; kiểm tra VIN/phiên bản cụ thể.',
    vf5: 'Việt Nam — VinFast đặt tổ hợp sản xuất tại Hải Phòng; kiểm tra VIN/phiên bản cụ thể.',
    vf6: 'Việt Nam — VinFast đặt tổ hợp sản xuất tại Hải Phòng; kiểm tra VIN/phiên bản cụ thể.',
    vf7: 'Việt Nam — VinFast đặt tổ hợp sản xuất tại Hải Phòng; kiểm tra VIN/phiên bản cụ thể.',
    vf8: 'Việt Nam — VinFast đặt tổ hợp sản xuất tại Hải Phòng; kiểm tra VIN/phiên bản cụ thể.',
    vios: 'Toyota Việt Nam cho biết Vios nằm trong nhóm xe sản xuất/lắp ráp trong nước; đối chiếu VIN của xe cụ thể.',
    'corolla-cross': 'Toyota Việt Nam ghi xuất xứ Thái Lan cho phiên bản Corolla Cross niêm yết; có thể đổi theo phiên bản/năm.',
    city: 'Honda Việt Nam xác nhận City thuộc nhóm mẫu xe lắp ráp trong nước; đối chiếu VIN và phiên bản cụ thể.',
    crv: 'Honda CR-V e:HEV thế hệ 6 lắp ráp tại nhà máy Phú Thọ từ 2026; bản/đời khác cần kiểm tra VIN.',
    accent: 'Hyundai Accent mới lắp ráp tại nhà máy Hyundai Thành Công Ninh Bình 2; kiểm tra đời xe.',
    seltos: 'THACO KIA có nhà máy sản xuất tại Chu Lai; xác nhận xuất xứ phiên bản qua hồ sơ xe.',
    ranger: 'Ford xác nhận Ranger Việt Nam xuất xưởng từ nhà máy Hải Dương; kiểm tra phiên bản/VIN.',
    cx5: 'Mazda CX-5 được THACO sản xuất/lắp ráp tại Chu Lai; đối chiếu đời xe và VIN.',
    '2008': 'Peugeot 2008 thuộc nhóm xe THACO sản xuất tại Chu Lai theo thông tin THACO; đối chiếu VIN.',
    '3series': 'BMW 3 Series có phiên bản lắp ráp tại Việt Nam bởi THACO AUTO; nguồn gốc tùy cấu hình/VIN.',
    dmax: 'Isuzu Việt Nam công bố D-Max sản xuất tại Thái Lan; xác minh theo phiên bản và giấy tờ xe.',
    xl7: 'Thông số theo bản XL7 Hybrid; xác minh nước sản xuất qua VIN/COO của xe cụ thể.',
    xpander: 'Nguồn gốc lắp ráp có thể khác theo phiên bản/lô xe; cần xác minh theo VIN/COO.',
    xforce: 'Nguồn gốc lắp ráp có thể khác theo phiên bản/lô xe; cần xác minh theo VIN/COO.',
    atto3: 'Thị trường nhập khẩu và nguồn gốc cần xác minh trên hồ sơ/VIN của từng xe.',
    mg4: 'Nguồn gốc lắp ráp cần xác minh theo phiên bản/VIN.',
    es: 'Nguồn gốc sản xuất thay đổi theo phiên bản và năm xe; xác minh theo VIN/COO.',
    cclass: 'Mercedes-Benz phân phối xe nhập khẩu và lắp ráp tại Việt Nam; xác minh cấu hình C-Class cụ thể theo VIN.'
  };
  var seatsByModel = { vf3: '4 chỗ', vf5: '5 chỗ', vf6: '5 chỗ', vf7: '5 chỗ', vf8: '5 chỗ', vios: '5 chỗ', 'corolla-cross': '5 chỗ', city: '5 chỗ', crv: '5 hoặc 7 chỗ tùy phiên bản', accent: '5 chỗ', xpander: '7 chỗ', xforce: '5 chỗ', seltos: '5 chỗ', cx5: '5 chỗ', ranger: '5 chỗ', xl7: '7 chỗ', dmax: '5 chỗ', atto3: '5 chỗ', '2008': '5 chỗ', mg4: '5 chỗ', es: '5 chỗ', '3series': '5 chỗ', cclass: '5 chỗ' };
  var engineByModel = {
    vf3: 'Mô-tơ điện; thông số công suất/quãng đường phụ thuộc phiên bản và chuẩn thử.',
    vf5: 'Mô-tơ điện; công suất và quãng đường theo phiên bản/cập nhật sản phẩm.',
    vf6: 'Mô-tơ điện; có phiên bản với công suất khác nhau.',
    vf7: 'Mô-tơ điện; hệ dẫn động/công suất theo phiên bản.',
    vf8: 'VF 8 thế hệ mới: mô-tơ 170 kW, 330 Nm, pin 60,13 kWh; tầm hoạt động theo chuẩn/phiên bản công bố.',
    vios: 'Xăng 1.5L; công suất khác nhau theo đời/phiên bản.',
    'corolla-cross': 'Xăng 1.8L hoặc Hybrid 1.8L tùy phiên bản hiện hành.',
    city: 'Xăng 1.5L i-VTEC; thông số theo bản G/L/RS.',
    crv: 'Xăng tăng áp 1.5L hoặc hybrid 2.0L tùy phiên bản.',
    accent: 'Xăng Smartstream G 1.5L trên thế hệ mới tại Việt Nam.',
    xpander: 'Xăng 1.5L MIVEC; trang bị hộp số tùy phiên bản.',
    xforce: 'Xăng 1.5L MIVEC, hộp số CVT theo thông tin mẫu tại Việt Nam.',
    seltos: 'Xăng 1.5L hút khí tự nhiên hoặc 1.5L tăng áp tùy phiên bản.',
    cx5: 'Xăng Skyactiv-G 2.0L hoặc 2.5L tùy phiên bản.',
    ranger: 'Động cơ diesel 2.0L/3.0L; Raptor có cấu hình riêng, tùy phiên bản.',
    xl7: 'Xăng 1.5L kết hợp hệ thống hybrid nhẹ SHVS.',
    dmax: 'Diesel 1.9L; cấu hình 4x2/4x4 và hộp số tùy phiên bản.',
    atto3: 'Thuần điện; pin và tầm hoạt động thay đổi theo phiên bản/chuẩn thử.',
    '2008': 'Xăng tăng áp; thông số cần đối chiếu bản đang phân phối.',
    mg4: 'Thuần điện; pin, công suất và phạm vi hoạt động tùy phiên bản.',
    es: 'Xăng hoặc hybrid tùy phiên bản/năm xe.',
    '3series': 'Xăng tăng áp; cấu hình động cơ theo phiên bản.',
    cclass: 'Xăng tăng áp, có cấu hình hybrid nhẹ tùy phiên bản.'
  };

  // Giá công khai tham khảo tại Việt Nam, tra cứu ngày 15/12/2026; không phải tồn kho thực tế của APEX.
  var salesByModel = {
    vf3: { price: '285–296 triệu', trims: 'Eco · Plus', source: 'https://thethao247.vn/248272-bang-gia-xe-o-to-vinfast-gia-lan-banh-c191-d440304.html', sourceName: 'Thể thao 247 · giá VinFast 12/2026' },
    vf5: { price: '460–548 triệu', trims: 'VF 5 Green · Plus/Premium', source: 'https://thethao247.vn/248272-bang-gia-xe-o-to-vinfast-gia-lan-banh-c191-d440304.html', sourceName: 'Thể thao 247 · giá VinFast 12/2026' },
    vf6: { price: '646–715 triệu', trims: 'Comfort · Premium', source: 'https://thethao247.vn/248272-bang-gia-xe-o-to-vinfast-gia-lan-banh-c191-d440304.html', sourceName: 'Thể thao 247 · giá VinFast 12/2026' },
    vf7: { price: '740–920 triệu', trims: 'Eco · Plus FWD/AWD', source: 'https://thethao247.vn/248272-bang-gia-xe-o-to-vinfast-gia-lan-banh-c191-d440304.html', sourceName: 'Thể thao 247 · giá VinFast 12/2026' },
    vf8: { price: '898 triệu–1,079 tỷ', trims: 'Eco · Plus · VF 8 thế hệ mới', source: 'https://thethao247.vn/248272-bang-gia-xe-o-to-vinfast-gia-lan-banh-c191-d440304.html', sourceName: 'Thể thao 247 · giá VinFast 12/2026' },
    vios: { price: '458–545 triệu', trims: '1.5E MT · 1.5E CVT · 1.5G CVT', source: 'https://www.techz.vn/220-1226-5-gia-xe-toyota-thang-12-2026-toyota-yaris-cross-tu-650-trieu-vios-khoi-diem-458-trieu-dong-ylt719550.html', sourceName: 'Techz · Toyota 12/2026' },
    'corolla-cross': { price: '820–865 triệu', trims: '1.8V · 1.8 HEV', source: 'https://www.techz.vn/220-1226-5-gia-xe-toyota-thang-12-2026-toyota-yaris-cross-tu-650-trieu-vios-khoi-diem-458-trieu-dong-ylt719550.html', sourceName: 'Techz · Toyota 12/2026' },
    city: { price: '539–569 triệu', trims: 'L · RS', source: 'https://www.vietnam.vn/loat-sedan-giam-gia-hang-chuc-trieu-trong-thang-12-co-mau-chi-con-hon-300-trieu', sourceName: 'VietnamNet · giá sedan 12/2026' },
    accent: { price: '439–569 triệu', trims: '1.5 MT · 1.5 AT · AT Đặc biệt/Cao cấp', source: 'https://giaoto.com.vn/bang-gia/', sourceName: 'GiaOto · bảng giá 2026' },
    xpander: { price: '568–702 triệu', trims: 'MT · AT · AT Premium · Cross', source: 'https://giaxeoto.vn/gia-xe-mitsubishi-152', sourceName: 'Giaxeoto · Mitsubishi 12/2026' },
    ranger: { price: '707 triệu–1,448 tỷ', trims: 'XLS · Wildtrak · Raptor', source: 'https://www.vietnam.vn/gia-xe-ford-ranger-thang-11-2026-wildtrak-3-0-giam-100-le-phi-truoc-ba-tu-707-trieu-dong', sourceName: 'Vietnam.vn · Ford Ranger 11/2026' },
    seltos: { price: '549–689 triệu', trims: '1.5 AT · Deluxe · Luxury · Premium', source: 'https://bonbanh.com/gia-xe-oto-kia-seltos', sourceName: 'Bonbanh · Kia Seltos 12/2026' },
    cx5: { price: '639 triệu–1,269 tỷ', trims: 'Thế hệ cũ 2.0 · CX-5 2026 2.5 xăng/HEV', source: 'https://vnexpress.net/oto-xe-may/v-car/dong-xe/mazda-cx-5-100', sourceName: 'VnExpress · Mazda CX-5' },
    crv: { price: '1,039–1,250 tỷ', trims: 'G · L · e:HEV L · L AWD · e:HEV RS', source: 'https://www.honda.com.vn/o-to/san-pham/honda-crv/index.html', sourceName: 'Honda Việt Nam · CR-V' },
    xforce: { price: '605–720 triệu', trims: 'GLX · Luxury · Ultimate', source: 'https://giaxeoto.vn/gia-xe-mitsubishi-152', sourceName: 'Giaxeoto · Mitsubishi 12/2026' },
    xl7: { price: '569,9–607,9 triệu', trims: 'XL7 GL · GLX 1/2 tông màu', source: 'https://giaxeoto.vn/xe-o-to-7-cho-gia-re-300', sourceName: 'Giaxeoto · xe 7 chỗ 12/2026' },
    dmax: { price: '650–880 triệu', trims: 'Prestige · UTZ · Hi-Lander · Type Z', source: 'https://giaxeoto.vn/index.php/isuzu/d-max', sourceName: 'Giaxeoto · Isuzu D-Max 10/2026' },
    atto3: { price: '766–886 triệu', trims: 'Dynamic · Premium', source: 'https://vnexpress.net/oto-xe-may/v-car/dong-xe/byd-atto-3-266', sourceName: 'VnExpress · BYD Atto 3' },
    '2008': { price: '779–899 triệu', trims: 'Iconic · Premium · GT', source: 'https://baoquocte.vn/cap-nhat-bang-gia-xe-hang-peugeot-moi-nhat-thang-11-2026-464549.html', sourceName: 'Báo Quốc tế · Peugeot 11/2026' },
    mg4: { price: '828–948 triệu', trims: 'DEL · LUX', source: 'https://vnexpress.net/oto-xe-may/v-car/dong-xe/mg-mg4-ev-265', sourceName: 'VnExpress · MG4 EV' },
    es: { price: '2,340–2,940 tỷ', trims: 'ES 350h Premium · 350h Luxury · 500e', source: 'https://vnexpress.net/oto-xe-may/v-car/dong-xe/lexus-es-85', sourceName: 'VnExpress · Lexus ES 2026' },
    '3series': { price: '1,649–2,099 tỷ', trims: '320i Sportline · 320i M Sport · 330i M Sport', source: 'https://giaxe.net/bmw-3-series/', sourceName: 'Giaxe.net · BMW 3 Series 10/2026' },
    cclass: { price: '1,659–2,169 tỷ', trims: 'C 200 Avantgarde · C 200 Avantgarde Plus · C 300 AMG', source: 'https://mercedeshanoi.com.vn/gia-xe/', sourceName: 'Mercedes-Benz Hà Nội · bảng giá 12/2026' }
  };

  var currencyByLanguage = {
    vi: { code: 'VND', locale: 'vi-VN', unitsPerVnd: 1 },
    en: { code: 'USD', locale: 'en-US', unitsPerVnd: 1 / 26000 },
    ja: { code: 'JPY', locale: 'ja-JP', unitsPerVnd: 1 / 180 },
    zh: { code: 'CNY', locale: 'zh-CN', unitsPerVnd: 1 / 3600 },
    ko: { code: 'KRW', locale: 'ko-KR', unitsPerVnd: 1 / 19.5 },
    fr: { code: 'EUR', locale: 'fr-FR', unitsPerVnd: 1 / 30000 },
    es: { code: 'EUR', locale: 'es-ES', unitsPerVnd: 1 / 30000 }
  };
  function parseVndRange(label) {
    var matches = Array.from(label.matchAll(/([0-9][0-9.,]*)\s*(triệu|tỷ)?/gi));
    var units = matches.map(function (m) { return m[2] || ''; });
    var sharedUnit = units.find(Boolean) || 'triệu';
    var values = matches.map(function (m, index) {
      var normalized = m[1].replace(/,/g, '.');
      var amount = Number(normalized);
      var unit = m[2] || sharedUnit;
      return amount * (unit.toLowerCase() === 'tỷ' ? 1000000000 : 1000000);
    }).filter(Number.isFinite);
    return values.length > 1 ? [Math.min(values[0], values[1]), Math.max(values[0], values[1])] : null;
  }
  function formatVnd(value, language) {
    var prefs = currencyByLanguage[language] || currencyByLanguage.vi;
    return new Intl.NumberFormat(prefs.locale, { style: 'currency', currency: prefs.code, maximumFractionDigits: 0 }).format(value * prefs.unitsPerVnd);
  }
  function updateVehiclePrices(language) {
    document.querySelectorAll('.xe-vn-price-range').forEach(function (range) {
      var min = Number(range.dataset.vndMin), max = Number(range.dataset.vndMax);
      var original = range.querySelector('.gia-goc');
      var discounted = range.querySelector('.gia-uu-dai');
      if (!Number.isFinite(min) || !Number.isFinite(max)) return;
      var factor = 1 - Number(range.dataset.discount || 0.05);
      if (original) original.textContent = formatVnd(min, language) + ' – ' + formatVnd(max, language);
      if (discounted) discounted.textContent = formatVnd(min * factor, language) + ' – ' + formatVnd(max * factor, language);
    });
  }
  window.apexUpdateVehiclePrices = updateVehiclePrices;
  document.addEventListener('apexLanguageChanged', function (event) { updateVehiclePrices(event.detail && event.detail.language || 'vi'); });

  cards.forEach(function (card) {
    var id = card.dataset.model;
    var info = card.querySelector('.thong-tin-xe');
    var title = info.querySelector('h3');
    var brandSource = officialByBrand[card.dataset.brandName] || {};
    var source = officialByModel[id] || [brandSource.url, brandSource.label || 'Trang hãng'];
    var listing = salesByModel[id];
    var priceRange = listing ? parseVndRange(listing.price) : null;

    var details = document.createElement('dl');
    details.className = 'xe-vn-data';
    if (listing && priceRange) {
      var priceRow = document.createElement('div');
      priceRow.className = 'xe-vn-price-range';
      priceRow.dataset.vndMin = String(priceRange[0]);
      priceRow.dataset.vndMax = String(priceRange[1]);
      priceRow.dataset.discount = '0.05';
      var priceTerm = document.createElement('dt'); priceTerm.textContent = 'Giá tham khảo · quy đổi theo ngôn ngữ';
      var priceValue = document.createElement('dd');
      var originalPrice = document.createElement('del'); originalPrice.className = 'gia-goc';
      var discountPrice = document.createElement('strong'); discountPrice.className = 'gia-uu-dai';
      var discountTag = document.createElement('span'); discountTag.className = 'nhan-giam-gia-demo'; discountTag.textContent = '−5% · ưu đãi Tết minh họa';
      var priceNote = document.createElement('small'); priceNote.className = 'ghi-chu-quy-doi'; priceNote.textContent = 'Tỷ giá quy đổi và mức giảm chỉ để minh họa; chưa phải báo giá bán.';
      priceValue.append(originalPrice, discountPrice, discountTag, priceNote);
      priceRow.append(priceTerm, priceValue); details.appendChild(priceRow);
    }
    var detailRows = [
      ['Phiên bản tham khảo', listing ? listing.trims : 'Xác nhận theo xe cụ thể'],
      ['Tình trạng xe', 'Liên hệ để xác nhận tồn kho và thời gian giao xe'],
      ['Xuất xứ thương hiệu', brandSource.origin || 'Đối chiếu trang hãng'],
      ['Sản xuất / lắp ráp', assemblyByModel[id] || 'Kiểm tra VIN/COO và giấy tờ của xe cụ thể.'],
      ['Số chỗ tham khảo', seatsByModel[id] || 'Tùy phiên bản'],
      ['Động cơ / cấu hình', engineByModel[id] || 'Đối chiếu nguồn hãng theo phiên bản'],
      ['Nhiên liệu / truyền động', card.dataset.drive]
    ];
    if (!priceRange) detailRows.unshift(['Giá niêm yết tham khảo', listing ? listing.price + ' · tham khảo 15/12/2026, chưa gồm chi phí lăn bánh' : 'Liên hệ để được báo giá']);
    detailRows.forEach(function (entry) {
      var wrapper = document.createElement('div');
      var term = document.createElement('dt'); term.textContent = entry[0];
      var description = document.createElement('dd'); description.textContent = entry[1];
      wrapper.append(term, description); details.appendChild(wrapper);
    });
    var sourceRow = document.createElement('div');
    sourceRow.className = 'xe-vn-official-source';
    var link = document.createElement('a'); link.href = source[0]; link.target = '_blank'; link.rel = 'noopener noreferrer';
    link.textContent = 'Thông tin xe: ' + source[1] + ' ↗';
    sourceRow.appendChild(link); details.appendChild(sourceRow);
    if (listing) {
      var priceLink = document.createElement('a'); priceLink.href = listing.source; priceLink.target = '_blank'; priceLink.rel = 'noopener noreferrer'; priceLink.textContent = 'Nguồn giá tham khảo: ' + listing.sourceName + ' ↗'; sourceRow.appendChild(document.createElement('br')); sourceRow.appendChild(priceLink);
      var buyLink = document.createElement('a'); buyLink.className = 'nut-tu-van-xe'; buyLink.href = 'lienhe.html?xe=' + encodeURIComponent(card.dataset.brandName + ' ' + title.textContent.trim()); buyLink.textContent = 'HỎI MUA XE';
      sourceRow.appendChild(document.createElement('br')); sourceRow.appendChild(buyLink);
    }
    var info = card.querySelector('.thong-tin-xe');
    var button = info.querySelector('.nut-so-sanh');
    info.insertBefore(details, button);
  });

  function applyFilters() {
    var q = (search.value || '').trim().toLocaleLowerCase('vi');
    var visible = 0;
    cards.forEach(function (card) {
      var match = (!q || card.textContent.toLocaleLowerCase('vi').includes(q)) &&
        (!brand.value || card.dataset.brand === brand.value) &&
        (!type.value || card.dataset.type === type.value);
      card.hidden = !match;
      if (match) visible++;
    });
    count.textContent = visible + ' mẫu xe phù hợp';
    empty.hidden = visible > 0;
  }
  compare.forEach(function (select) {
    cards.forEach(function (card) {
      var option = document.createElement('option');
      option.value = card.dataset.model;
      option.textContent = card.querySelector('h3').textContent + ' · ' + card.dataset.brandName;
      select.appendChild(option);
    });
  });
  document.querySelectorAll('.nut-so-sanh').forEach(function (button) {
    button.addEventListener('click', function () {
      var target = compare.find(function (select) { return !select.value; });
      if (!target) { compareStatus.textContent = 'Đã đủ ba mẫu. Đổi một lựa chọn để so sánh xe khác nhé.'; return; }
      target.value = button.dataset.model;
      updateCompare();
      document.getElementById('bang-so-sanh').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
  function updateCompare() {
    var selected = compare.map(function (select) {
      return cards.find(function (card) { return card.dataset.model === select.value; });
    });
    var unique = selected.filter(Boolean);
    if (unique.length !== new Set(unique.map(function (card) { return card.dataset.model; })).size) {
      compareStatus.textContent = 'Mỗi cột cần chọn một mẫu xe khác nhau.';
      return;
    }
    compareStatus.textContent = unique.length + '/3 mẫu đang được so sánh';
    var rows = [
      ['Hãng', function (c) { return c.dataset.brandName; }],
      ['Phân khúc / kiểu xe', function (c) { return c.dataset.segment; }],
      ['Nhiên liệu / truyền động', function (c) { return c.dataset.drive; }],
      ['Nơi sản xuất / lắp ráp', function (c) { return assemblyByModel[c.dataset.model] || 'Kiểm tra VIN/COO'; }],
      ['Số chỗ tham khảo', function (c) { return seatsByModel[c.dataset.model] || 'Tùy phiên bản'; }],
      ['Động cơ / cấu hình', function (c) { return engineByModel[c.dataset.model] || 'Đối chiếu nguồn hãng'; }],
      ['Nguồn hãng', function (c) { var source = officialByModel[c.dataset.model]; return source ? source[1] : 'Trang hãng'; }]
    ];
    tbody.replaceChildren();
    rows.forEach(function (rowData) {
      var tr = document.createElement('tr');
      var th = document.createElement('th'); th.scope = 'row'; th.textContent = rowData[0]; tr.appendChild(th);
      selected.forEach(function (card) { var td = document.createElement('td'); td.textContent = card ? rowData[1](card) : 'Chưa chọn'; tr.appendChild(td); });
      tbody.appendChild(tr);
    });
  }
  var params = new URLSearchParams(window.location.search);
  if (params.has('hang')) brand.value = params.get('hang');
  if (params.get('nhom')) type.value = params.get('nhom');
  [search, brand, type].forEach(function (el) { el.addEventListener(el === search ? 'input' : 'change', applyFilters); });
  compare.forEach(function (select) { select.addEventListener('change', updateCompare); });
  applyFilters(); updateCompare();
})();
