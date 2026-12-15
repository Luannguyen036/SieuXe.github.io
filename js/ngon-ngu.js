var ngonNguHienTai = "vi";
var maNgonNgu = {
    vi: "vi",
    en: "en",
    ja: "ja",
    zh: "zh-CN",
    ko: "ko",
    fr: "fr",
    es: "es"
};
var viTriBanDich = { en: 0, ja: 1, zh: 2, ko: 3, fr: 4, es: 5 };
var banDich = {
    "Ngôn ngữ": ["Language", "言語", "语言", "언어", "Langue", "Idioma"],
    "Chọn ngôn ngữ": ["Choose language", "言語を選択", "选择语言", "언어 선택", "Choisir la langue", "Elegir idioma"],
    "Trang chủ": ["Home", "ホーム", "首页", "홈", "Accueil", "Inicio"],
    "Giới thiệu": ["About", "紹介", "介绍", "소개", "À propos", "Acerca de"],
    "Sản phẩm nổi bật": ["Featured cars", "注目の車", "精选车型", "주요 차량", "Modèles en vedette", "Modelos destacados"],
    "Các mẫu xe": ["Car models", "車種", "车型", "차량 모델", "Modèles", "Modelos"],
    "Liên hệ": ["Contact", "お問い合わせ", "联系", "연락처", "Contact", "Contacto"],
    "Tất cả xe": ["All cars", "すべての車", "全部车型", "전체 차량", "Tous les modèles", "Todos los autos"],
    "Hiển thị tất cả xe": ["Show all cars", "すべての車を表示", "显示全部车型", "전체 차량 보기", "Afficher tous les modèles", "Mostrar todos los autos"],
    "Xe đã ghim, {count} xe": ["Pinned cars, {count}", "お気に入り: {count}台", "已收藏 {count} 款车型", "저장한 차량 {count}대", "{count} véhicule(s) enregistré(s)", "{count} auto(s) guardado(s)"],
    "Chào mừng đến với": ["Welcome to", "ようこそ", "欢迎来到", "환영합니다", "Bienvenue chez", "Bienvenido a"],
    "Khám phá thiết kế, công nghệ và hiệu năng của những cỗ máy tốc độ đặc biệt.": [
        "Explore the design, technology, and performance of extraordinary speed machines.",
        "特別なスーパーカーのデザイン、技術、性能をご覧ください。",
        "探索非凡速度机器的设计、科技与性能。",
        "특별한 속도 머신의 디자인, 기술, 성능을 만나보세요.",
        "Découvrez le design, la technologie et les performances de machines d'exception.",
        "Descubre el diseño, la tecnología y el rendimiento de máquinas extraordinarias."
    ],
    "BẮT ĐẦU KHÁM PHÁ": ["START EXPLORING", "探索を始める", "开始探索", "탐험 시작", "COMMENCER", "EMPEZAR A EXPLORAR"],
    "VÀO APEX MOTORS": ["ENTER APEX MOTORS", "APEX MOTORSへ", "进入 APEX MOTORS", "APEX MOTORS 입장", "ENTRER CHEZ APEX MOTORS", "ENTRAR EN APEX MOTORS"],
    "BỎ QUA GIỚI THIỆU": ["SKIP INTRO", "イントロをスキップ", "跳过介绍", "소개 건너뛰기", "PASSER L’INTRODUCTION", "SALTAR INTRODUCCIÓN"],
    "TẮT ÂM THANH": ["MUTE SOUND", "音を消す", "关闭声音", "소리 끄기", "COUPER LE SON", "SILENCIAR"],
    "BẬT ÂM THANH": ["UNMUTE SOUND", "音を出す", "开启声音", "소리 켜기", "ACTIVER LE SON", "ACTIVAR SONIDO"],
    "Âm thanh Lamborghini V12:": ["Lamborghini V12 sound:", "ランボルギーニ V12 サウンド:", "兰博基尼 V12 声音：", "람보르기니 V12 사운드:", "Son du V12 Lamborghini :", "Sonido del V12 de Lamborghini:"],
    "APEX MOTORS · V12 EXPERIENCE": ["APEX MOTORS · V12 EXPERIENCE", "APEX MOTORS · V12体験", "APEX MOTORS · V12体验", "APEX MOTORS · V12 경험", "APEX MOTORS · EXPÉRIENCE V12", "APEX MOTORS · EXPERIENCIA V12"],
    "Trang chủ | Giới thiệu siêu xe": ["Home | Supercar showcase", "ホーム | スーパーカー紹介", "首页 | 超级跑车介绍", "홈 | 슈퍼카 소개", "Accueil | Présentation de supercars", "Inicio | Presentación de superdeportivos"],
    "Xe trước": ["Previous car", "前の車", "上一辆", "이전 차량", "Modèle précédent", "Auto anterior"],
    "Xe tiếp theo": ["Next car", "次の車", "下一辆", "다음 차량", "Modèle suivant", "Auto siguiente"],
    "Các siêu xe nổi bật": ["Featured supercars", "注目のスーパーカー", "精选超级跑车", "주요 슈퍼카", "Supercars en vedette", "Superdeportivos destacados"],
    "SIÊU XE NỔI BẬT · 01": ["FEATURED SUPERCAR · 01", "注目のスーパーカー · 01", "精选超跑 · 01", "주요 슈퍼카 · 01", "SUPERCAR EN VEDETTE · 01", "SUPERAUTO DESTACADO · 01"],
    "SIÊU XE NỔI BẬT · 02": ["FEATURED SUPERCAR · 02", "注目のスーパーカー · 02", "精选超跑 · 02", "주요 슈퍼카 · 02", "SUPERCAR EN VEDETTE · 02", "SUPERAUTO DESTACADO · 02"],
    "SIÊU XE NỔI BẬT · 03": ["FEATURED SUPERCAR · 03", "注目のスーパーカー · 03", "精选超跑 · 03", "주요 슈퍼카 · 03", "SUPERCAR EN VEDETTE · 03", "SUPERAUTO DESTACADO · 03"],
    "SIÊU XE NỔI BẬT · 04": ["FEATURED SUPERCAR · 04", "注目のスーパーカー · 04", "精选超跑 · 04", "주요 슈퍼카 · 04", "SUPERCAR EN VEDETTE · 04", "SUPERAUTO DESTACADO · 04"],
    "SIÊU XE NỔI BẬT · 05": ["FEATURED SUPERCAR · 05", "注目のスーパーカー · 05", "精选超跑 · 05", "주요 슈퍼카 · 05", "SUPERCAR EN VEDETTE · 05", "SUPERAUTO DESTACADO · 05"],
    "SIÊU XE NỔI BẬT · 06": ["FEATURED SUPERCAR · 06", "注目のスーパーカー · 06", "精选超跑 · 06", "주요 슈퍼카 · 06", "SUPERCAR EN VEDETTE · 06", "SUPERAUTO DESTACADO · 06"],
    "SIÊU XE NỔI BẬT · 07": ["FEATURED SUPERCAR · 07", "注目のスーパーカー · 07", "精选超跑 · 07", "주요 슈퍼카 · 07", "SUPERCAR EN VEDETTE · 07", "SUPERAUTO DESTACADO · 07"],
    "Mẫu hypercar chế tạo dành riêng cho đường đua, nổi bật với thiết kế khí động học và tập trung vào trải nghiệm lái hiệu năng cao.": [
        "A track-only hypercar with aerodynamic design and a focus on high-performance driving.",
        "空力設計を際立たせ、高性能な走行体験を追求したサーキット専用ハイパーカーです。",
        "这款赛道专用超级跑车采用醒目的空气动力学设计，专注于高性能驾驶体验。",
        "공기역학적 디자인과 고성능 주행 경험에 집중한 트랙 전용 하이퍼카입니다.",
        "Une hypercar réservée à la piste, au design aérodynamique et axée sur la conduite haute performance.",
        "Un hiperdeportivo exclusivo para circuito, con diseño aerodinámico y centrado en la conducción de alto rendimiento."
    ],
    "Bugatti Tourbillon kết hợp động cơ V16 hút khí tự nhiên với ba mô-tơ điện, tạo nên hệ truyền động hybrid thế hệ mới.": [
        "The Bugatti Tourbillon pairs a naturally aspirated V16 with three electric motors in a next-generation hybrid powertrain.",
        "Bugatti Tourbillonは自然吸気V16と3基の電動モーターを組み合わせた次世代ハイブリッドです。",
        "布加迪 Tourbillon 将自然吸气 V16 发动机与三台电机结合，构成新一代混合动力系统。",
        "부가티 투르비용은 자연흡기 V16 엔진과 전기 모터 3개를 결합한 차세대 하이브리드 파워트레인을 갖췄습니다.",
        "La Bugatti Tourbillon associe un V16 atmosphérique à trois moteurs électriques dans une motorisation hybride de nouvelle génération.",
        "El Bugatti Tourbillon combina un V16 atmosférico con tres motores eléctricos en un sistema híbrido de nueva generación."
    ],
    "Động cơ V12 công suất 770 mã lực, hệ dẫn động bốn bánh và thiết kế khí động học đậm chất đường đua.": [
        "A 770-hp V12, all-wheel drive, and track-focused aerodynamic design.",
        "770馬力のV12、四輪駆動、サーキット志向の空力デザインを備えています。",
        "搭载 770 马力 V12 发动机、四轮驱动系统和鲜明的赛道风格空气动力学设计。",
        "770마력 V12 엔진, 사륜구동, 트랙 중심의 공기역학 디자인을 갖췄습니다.",
        "Un V12 de 770 ch, une transmission intégrale et un design aérodynamique inspiré de la piste.",
        "Un V12 de 770 CV, tracción total y diseño aerodinámico inspirado en los circuitos."
    ],
    "Phiên bản roadster V12 cực hiếm, gây ấn tượng với những đường nét khí động học táo bạo và khác biệt.": [
        "An exceptionally rare V12 roadster with bold, distinctive aerodynamic lines.",
        "大胆で独創的な空力ラインが印象的な、非常に希少なV12ロードスターです。",
        "这款极为稀有的 V12 敞篷跑车以大胆独特的空气动力学线条令人瞩目。",
        "대담하고 독특한 공기역학 라인이 돋보이는 희귀한 V12 로드스터입니다.",
        "Un roadster V12 extrêmement rare, remarquable par ses lignes aérodynamiques audacieuses et singulières.",
        "Un roadster V12 extremadamente raro, con líneas aerodinámicas atrevidas y distintivas."
    ],
    "Hypercar một chỗ ngồi dành riêng cho đường đua, sử dụng động cơ V10 hút khí tự nhiên và hộp số tuần tự.": [
        "A single-seat, track-only hypercar powered by a naturally aspirated V10 and sequential gearbox.",
        "自然吸気V10とシーケンシャルギアボックスを搭載した、サーキット専用の一人乗りハイパーカーです。",
        "这是一款赛道专用单座超级跑车，搭载自然吸气 V10 发动机和序列式变速箱。",
        "자연흡기 V10 엔진과 시퀀셜 기어박스를 탑재한 트랙 전용 1인승 하이퍼카입니다.",
        "Une hypercar monoplace réservée à la piste, avec un V10 atmosphérique et une boîte séquentielle.",
        "Un hiperdeportivo monoplaza exclusivo para circuito, con V10 atmosférico y caja secuencial."
    ],
    "Roadster W16 thuộc dòng xe giới hạn của Bugatti, sở hữu cấu hình cá nhân hóa Sur Mesure trong hình ảnh.": [
        "A limited-edition Bugatti W16 roadster, shown here with a bespoke Sur Mesure finish.",
        "限定生産のBugatti W16ロードスター。写真の車両は特注のSur Mesure仕様です。",
        "布加迪限量版 W16 敞篷跑车，图中车辆采用 Sur Mesure 定制配置。",
        "부가티 한정판 W16 로드스터로, 사진 속 차량은 맞춤형 Sur Mesure 사양입니다.",
        "Un roadster Bugatti W16 en série limitée, présenté ici dans une configuration Sur Mesure personnalisée.",
        "Un roadster Bugatti W16 de edición limitada, mostrado aquí con una configuración personalizada Sur Mesure."
    ],
    "Phiên bản hiệu năng cao của Huayra với động cơ V12 tăng áp kép, thiết kế khí động học riêng và số lượng chỉ 5 chiếc.": [
        "A high-performance Huayra variant with a twin-turbo V12, dedicated aerodynamics, and only five examples built.",
        "ツインターボV12と専用空力を備え、わずか5台のみ生産された高性能Huayraです。",
        "Huayra 高性能版本，配备双涡轮 V12 发动机和专属空气动力学设计，仅生产 5 辆。",
        "트윈 터보 V12와 전용 공기역학 설계를 갖추고 단 5대만 제작된 고성능 와이라입니다.",
        "Une Huayra haute performance dotée d'un V12 biturbo et d'une aérodynamique dédiée, produite à seulement cinq exemplaires.",
        "Una versión de alto rendimiento del Huayra, con V12 biturbo y aerodinámica específica; solo se fabricaron cinco unidades."
    ],
    "XEM THÔNG SỐ": ["VIEW SPECIFICATIONS", "スペックを見る", "查看参数", "제원 보기", "VOIR LES FICHES", "VER ESPECIFICACIONES"],
    "APEX MOTORS · SIÊU XE": ["APEX MOTORS · SUPERCARS", "APEX MOTORS · スーパーカー", "APEX MOTORS · 超级跑车", "APEX MOTORS · 슈퍼카", "APEX MOTORS · SUPERCARS", "APEX MOTORS · SUPERAUTOS"],
    "Ba cỗ máy tiêu biểu": ["Three standout machines", "注目の3台", "三款代表车型", "대표 차량 세 대", "Trois machines remarquables", "Tres máquinas destacadas"],
    "Đây là trang giới thiệu thông tin và hình ảnh siêu xe, không phải cửa hàng bán xe. Chọn một mẫu để xem thông số; mở trang sản phẩm để khám phá đủ bảy mẫu xe.": [
        "This site showcases supercars; it is not a car dealership. Select a model to view its specifications, or visit the models page to explore all seven.",
        "このサイトはスーパーカーの紹介サイトであり、販売店ではありません。車を選ぶと仕様を確認でき、モデル一覧では全7台をご覧いただけます。",
        "本网站用于介绍超级跑车，并非汽车经销商。选择车型可查看参数，也可前往车型页面浏览全部七款车。",
        "이 사이트는 슈퍼카 소개 페이지이며 판매점이 아닙니다. 차량을 선택해 제원을 확인하거나 모델 페이지에서 전체 7대를 둘러보세요.",
        "Ce site présente des supercars et ne vend pas de véhicules. Sélectionnez un modèle pour voir ses caractéristiques ou consultez les sept modèles.",
        "Este sitio presenta superdeportivos; no es un concesionario. Selecciona un modelo para ver sus datos o explora los siete en la página de modelos."
    ],
    "Chưa có xe được ghim. Hãy chọn “Ghim xe” ở mẫu bạn yêu thích.": [
        "You have no pinned cars yet. Select “Pin car” on a model you like.",
        "お気に入りの車はまだありません。気になるモデルの「お気に入り」を選択してください。",
        "您还没有收藏车型。请在喜欢的车型上选择“收藏”。",
        "저장한 차량이 없습니다. 마음에 드는 모델에서 ‘차량 저장’을 선택하세요.",
        "Aucun véhicule enregistré. Sélectionnez « Enregistrer » sur un modèle qui vous plaît.",
        "Aún no tienes autos guardados. Selecciona «Guardar» en el modelo que te guste."
    ],
    "NHẤN ĐỂ XEM CÁC GÓC": ["TAP TO VIEW ANGLES", "タップして角度を見る", "点击查看视角", "눌러서 각도 보기", "TOUCHEZ POUR VOIR LES ANGLES", "TOCA PARA VER LOS ÁNGULOS"],
    "777 MOTORS · TRACK-ONLY": ["777 MOTORS · TRACK-ONLY", "777 MOTORS · サーキット専用", "777 MOTORS · 赛道专用", "777 MOTORS · 트랙 전용", "777 MOTORS · PISTE UNIQUEMENT", "777 MOTORS · SOLO CIRCUITO"],
    "Hypercar đường đua chỉ sản xuất bảy chiếc, kết hợp động cơ V8 hút khí tự nhiên với khí động học của Dallara.": [
        "A track-only hypercar limited to seven units, pairing a naturally aspirated V8 with Dallara-developed aerodynamics.",
        "わずか7台のサーキット専用ハイパーカー。自然吸気V8とダラーラ開発の空力を組み合わせています。",
        "这款赛道专用超级跑车仅生产七辆，结合自然吸气 V8 发动机与达拉拉开发的空气动力学设计。",
        "단 7대 한정 트랙 전용 하이퍼카로, 자연흡기 V8 엔진과 달라라가 개발한 공기역학 기술을 결합했습니다.",
        "Une hypercar de piste limitée à sept exemplaires, associant un V8 atmosphérique à une aérodynamique développée par Dallara.",
        "Un hiperdeportivo de circuito limitado a siete unidades, que combina un V8 atmosférico con aerodinámica de Dallara."
    ],
    "BUGATTI · V16 HYBRID": ["BUGATTI · V16 HYBRID", "BUGATTI · V16ハイブリッド", "BUGATTI · V16 混合动力", "BUGATTI · V16 하이브리드", "BUGATTI · V16 HYBRIDE", "BUGATTI · V16 HÍBRIDO"],
    "Thế hệ Bugatti mới kết hợp động cơ V16 hút khí tự nhiên và ba mô-tơ điện.": [
        "A new-generation Bugatti combining a naturally aspirated V16 with three electric motors.",
        "自然吸気V16と3基の電動モーターを組み合わせた、新世代のBugattiです。",
        "新一代布加迪车型，结合自然吸气 V16 发动机与三台电机。",
        "자연흡기 V16 엔진과 전기 모터 3개를 결합한 차세대 부가티입니다.",
        "Une Bugatti de nouvelle génération associant un V16 atmosphérique à trois moteurs électriques.",
        "Un Bugatti de nueva generación que combina un V16 atmosférico con tres motores eléctricos."
    ],
    "LAMBORGHINI · V12": ["LAMBORGHINI · V12", "LAMBORGHINI · V12", "LAMBORGHINI · V12", "LAMBORGHINI · V12", "LAMBORGHINI · V12", "LAMBORGHINI · V12"],
    "Siêu xe V12 với hệ thống khí động học chủ động ALA 2.0 và dẫn động bốn bánh.": [
        "A V12 supercar featuring ALA 2.0 active aerodynamics and all-wheel drive.",
        "ALA 2.0アクティブエアロダイナミクスと四輪駆動を備えたV12スーパーカーです。",
        "这款 V12 超级跑车配备 ALA 2.0 主动空气动力学系统和四轮驱动。",
        "ALA 2.0 능동형 공기역학과 사륜구동을 갖춘 V12 슈퍼카입니다.",
        "Une supercar V12 équipée de l'aérodynamique active ALA 2.0 et d'une transmission intégrale.",
        "Un superdeportivo V12 con aerodinámica activa ALA 2.0 y tracción total."
    ],
    "XEM TOÀN BỘ 7 MẪU XE": ["EXPLORE ALL 7 MODELS", "全7モデルを見る", "查看全部 7 款车型", "전체 7개 모델 보기", "DÉCOUVRIR LES 7 MODÈLES", "VER LOS 7 MODELOS"],
    "APEX MOTORS · LIÊN HỆ": ["APEX MOTORS · CONTACT", "APEX MOTORS · お問い合わせ", "APEX MOTORS · 联系", "APEX MOTORS · 연락처", "APEX MOTORS · CONTACT", "APEX MOTORS · CONTACTO"],
    "Kết nối với chúng tôi": ["Get in touch", "お問い合わせ", "联系我们", "문의하기", "Nous contacter", "Contáctanos"],
    "Liên hệ nếu bạn muốn trao đổi về nội dung giới thiệu siêu xe trên website.": [
        "Contact us if you would like to discuss the supercar information on this website.",
        "ウェブサイトのスーパーカー情報についてご質問があれば、お問い合わせください。",
        "如需交流本网站的超级跑车介绍内容，欢迎联系我们。",
        "웹사이트의 슈퍼카 소개 내용에 대해 문의하려면 연락해 주세요.",
        "Contactez-nous pour discuter du contenu consacré aux supercars sur ce site.",
        "Contáctanos si quieres comentar el contenido sobre superdeportivos de este sitio."
    ],
    "Nhắn tin qua Zalo": ["Message us on Zalo", "Zaloでメッセージ", "通过 Zalo 联系", "Zalo로 메시지 보내기", "Écrire sur Zalo", "Escribir por Zalo"],
    "Đồng Nai": ["Dong Nai, Vietnam", "ベトナム・ドンナイ", "越南同奈省", "베트남 동나이", "Dong Nai, Vietnam", "Dong Nai, Vietnam"],
    "Mở bản đồ khu vực Đồng Nai": ["Open map of Dong Nai", "ドンナイの地図を開く", "打开同奈省地图", "동나이 지도 열기", "Ouvrir la carte de Dong Nai", "Abrir mapa de Dong Nai"],
    "ĐỒNG NAI": ["DONG NAI", "ドンナイ", "同奈", "동나이", "DONG NAI", "DONG NAI"],
    "MỞ BẢN ĐỒ": ["OPEN MAP", "地図を開く", "打开地图", "지도 열기", "OUVRIR LA CARTE", "ABRIR MAPA"],
    "APEX MOTORS · Thông tin xe và giá chỉ mang tính tham khảo.": [
        "APEX MOTORS · Vehicle details and prices are for reference only.",
        "APEX MOTORS · 車両情報と価格は参考情報です。",
        "APEX MOTORS · 车辆信息和价格仅供参考。",
        "APEX MOTORS · 차량 정보와 가격은 참고용입니다.",
        "APEX MOTORS · Informations et prix fournis à titre indicatif.",
        "APEX MOTORS · La información y los precios son orientativos."
    ],
    "Thông tin giới thiệu chỉ mang tính tham khảo.": [
        "Information is provided for reference only.",
        "掲載情報は参考用です。",
        "介绍信息仅供参考。",
        "소개 정보는 참고용입니다.",
        "Les informations sont fournies à titre indicatif.",
        "La información se ofrece solo como referencia."
    ],
    "Liên hệ APEX Motors": ["Contact APEX Motors", "APEX Motorsに連絡", "联系 APEX Motors", "APEX Motors에 문의", "Contacter APEX Motors", "Contactar con APEX Motors"],
    "Tùy chọn liên hệ": ["Contact options", "連絡方法", "联系选项", "연락 방법", "Options de contact", "Opciones de contacto"],
    "Mở trang liên hệ": ["Open contact page", "お問い合わせページを開く", "打开联系页面", "연락처 페이지 열기", "Ouvrir la page de contact", "Abrir página de contacto"],
    "Gọi 0365353455": ["Call 0365353455", "0365353455に電話", "拨打 0365353455", "0365353455로 전화", "Appeler le 0365353455", "Llamar al 0365353455"],
    "Đóng tùy chọn tư vấn": ["Close contact options", "連絡方法を閉じる", "关闭联系选项", "연락 옵션 닫기", "Fermer les options de contact", "Cerrar opciones de contacto"],
    "Mở các lựa chọn liên hệ": ["Open contact options", "連絡方法を開く", "打开联系选项", "연락 옵션 열기", "Ouvrir les options de contact", "Abrir opciones de contacto"],
    "Xem thông số xe 777 Hypercar": ["View 777 Hypercar specifications", "777 Hypercarの仕様を見る", "查看 777 Hypercar 参数", "777 하이퍼카 제원 보기", "Voir les caractéristiques de la 777 Hypercar", "Ver datos del 777 Hypercar"],
    "Mở thông tin và xem các góc của 777 Hypercar": ["Open 777 Hypercar details and view its angles", "777 Hypercarの詳細と各アングルを見る", "查看 777 Hypercar 详情和各个视角", "777 하이퍼카 상세 정보와 각도 보기", "Voir les détails et les angles de la 777 Hypercar", "Ver detalles y ángulos del 777 Hypercar"],
    "Xem các góc của Bugatti Tourbillon": ["View Bugatti Tourbillon angles", "Bugatti Tourbillonの各アングルを見る", "查看布加迪 Tourbillon 各个视角", "부가티 투르비용 각도 보기", "Voir les angles de la Bugatti Tourbillon", "Ver ángulos del Bugatti Tourbillon"],
    "Xem các góc của Lamborghini Aventador SVJ": ["View Lamborghini Aventador SVJ angles", "Lamborghini Aventador SVJの各アングルを見る", "查看兰博基尼 Aventador SVJ 各个视角", "람보르기니 아벤타도르 SVJ 각도 보기", "Voir les angles de la Lamborghini Aventador SVJ", "Ver ángulos del Lamborghini Aventador SVJ"],
    "Xem thông số xe Bugatti Tourbillon": ["View Bugatti Tourbillon specifications", "Bugatti Tourbillonの仕様を見る", "查看布加迪 Tourbillon 参数", "부가티 투르비용 제원 보기", "Voir les caractéristiques de la Bugatti Tourbillon", "Ver datos del Bugatti Tourbillon"],
    "Xem thông số xe Lamborghini Aventador SVJ": ["View Lamborghini Aventador SVJ specifications", "Lamborghini Aventador SVJの仕様を見る", "查看兰博基尼 Aventador SVJ 参数", "람보르기니 아벤타도르 SVJ 제원 보기", "Voir les caractéristiques de la Lamborghini Aventador SVJ", "Ver datos del Lamborghini Aventador SVJ"],
    "Xem thông số xe Lamborghini Veneno Roadster": ["View Lamborghini Veneno Roadster specifications", "Lamborghini Veneno Roadsterの仕様を見る", "查看兰博基尼 Veneno Roadster 参数", "람보르기니 베네노 로드스터 제원 보기", "Voir les caractéristiques de la Lamborghini Veneno Roadster", "Ver datos del Lamborghini Veneno Roadster"],
    "Xem thông số xe McLaren Solus GT": ["View McLaren Solus GT specifications", "McLaren Solus GTの仕様を見る", "查看迈凯伦 Solus GT 参数", "맥라렌 솔러스 GT 제원 보기", "Voir les caractéristiques de la McLaren Solus GT", "Ver datos del McLaren Solus GT"],
    "Xem thông số xe Bugatti W16 Mistral": ["View Bugatti W16 Mistral specifications", "Bugatti W16 Mistralの仕様を見る", "查看布加迪 W16 Mistral 参数", "부가티 W16 미스트랄 제원 보기", "Voir les caractéristiques de la Bugatti W16 Mistral", "Ver datos del Bugatti W16 Mistral"],
    "Xem thông số xe Pagani Huayra Imola": ["View Pagani Huayra Imola specifications", "Pagani Huayra Imolaの仕様を見る", "查看帕加尼 Huayra Imola 参数", "파가니 와이라 이몰라 제원 보기", "Voir les caractéristiques de la Pagani Huayra Imola", "Ver datos del Pagani Huayra Imola"],
    "Xe đã ghim": ["Pinned cars", "お気に入り", "已收藏车型", "저장한 차량", "Véhicules enregistrés", "Autos guardados"],
    "Đóng thông tin xe": ["Close car details", "車の詳細を閉じる", "关闭车辆详情", "차량 정보 닫기", "Fermer les détails du véhicule", "Cerrar detalles del vehículo"],
    "Hình ảnh góc nhìn xe được chọn.": ["Image of the selected car view.", "選択した車両アングルの画像です。", "所选车辆视角的图像。", "선택한 차량 각도 이미지입니다.", "Image de l'angle de vue sélectionné.", "Imagen de la vista seleccionada del vehículo."],
    "ĐẦU XE": ["FRONT", "フロント", "车头", "전면", "AVANT", "DELANTERA"],
    "HÔNG TRÁI": ["LEFT SIDE", "左側面", "左侧", "좌측면", "CÔTÉ GAUCHE", "LADO IZQUIERDO"],
    "ĐUÔI XE": ["REAR", "リア", "车尾", "후면", "ARRIÈRE", "TRASERA"],
    "HÔNG PHẢI": ["RIGHT SIDE", "右側面", "右侧", "우측면", "CÔTÉ DROIT", "LADO DERECHO"],
    "HÔNG XE": ["SIDE", "側面", "侧面", "측면", "CÔTÉ", "LATERAL"],
    "KHOANG LÁI": ["COCKPIT", "コックピット", "驾驶舱", "조종석", "COCKPIT", "CABINA"],
    "GÓC CỬA MỞ": ["OPEN-DOOR VIEW", "ドア開放ビュー", "车门打开视角", "도어 오픈 뷰", "VUE PORTES OUVERTES", "VISTA CON PUERTAS ABIERTAS"],
    "CHỌN GÓC NHÌN BÊN DƯỚI": ["CHOOSE A VIEW BELOW", "下から角度を選択", "从下方选择视角", "아래에서 각도 선택", "CHOISISSEZ UN ANGLE CI-DESSOUS", "ELIGE UNA VISTA ABAJO"],
    "Thông số và hiệu năng": ["Specifications and performance", "仕様とパフォーマンス", "参数与性能", "제원 및 성능", "Caractéristiques et performances", "Especificaciones y rendimiento"],
    "HIỆU NĂNG": ["PERFORMANCE", "パフォーマンス", "性能", "성능", "PERFORMANCES", "RENDIMIENTO"],
    "Được tạo nên để vượt giới hạn": ["Engineered to push limits", "限界を超えるために設計", "为突破极限而打造", "한계를 넘도록 설계", "Conçue pour repousser les limites", "Diseñado para superar los límites"],
    "TỐC ĐỘ TỐI ĐA": ["TOP SPEED", "最高速度", "最高速度", "최고 속도", "VITESSE MAXIMALE", "VELOCIDAD MÁXIMA"],
    "CÔNG SUẤT": ["POWER", "最高出力", "功率", "출력", "PUISSANCE", "POTENCIA"],
    "THÔNG SỐ KỸ THUẬT": ["TECHNICAL SPECIFICATIONS", "主要諸元", "技术参数", "기술 제원", "CARACTÉRISTIQUES TECHNIQUES", "ESPECIFICACIONES TÉCNICAS"],
    "Thông số và giá mang tính tham khảo theo thông tin công bố; có thể khác theo phiên bản, thị trường và thuế.": [
        "Specifications and prices are for reference, based on published information; they may vary by version, market, and taxes.",
        "仕様と価格は公表情報に基づく参考値で、仕様、地域、税金により異なる場合があります。",
        "参数和价格根据公开信息整理，仅供参考；具体数值可能因版本、市场和税费而异。",
        "제원과 가격은 공개 정보를 바탕으로 한 참고용이며 사양, 시장, 세금에 따라 달라질 수 있습니다.",
        "Les caractéristiques et les prix sont indicatifs, selon les informations publiées, et peuvent varier selon la version, le marché et les taxes.",
        "Las especificaciones y los precios son orientativos según la información publicada; pueden variar por versión, mercado e impuestos."
    ],
    "THÔNG TIN XE": ["ABOUT THE CAR", "車両情報", "车型信息", "차량 정보", "À PROPOS DU MODÈLE", "INFORMACIÓN DEL VEHÍCULO"],
    "Câu chuyện và điểm nổi bật": ["Story and highlights", "ストーリーと特徴", "车型故事与亮点", "스토리와 주요 특징", "Histoire et points forts", "Historia y aspectos destacados"],
    "XEM NGUỒN THÔNG TIN CHÍNH THỨC": ["VIEW OFFICIAL SOURCE", "公式情報を見る", "查看官方资料", "공식 정보 보기", "VOIR LA SOURCE OFFICIELLE", "VER FUENTE OFICIAL"],
    "GIÁ THAM KHẢO": ["REFERENCE PRICE", "参考価格", "参考价格", "참고 가격", "PRIX INDICATIF", "PRECIO ORIENTATIVO"],
    "Nguồn chính thức: 777 Hypercar": ["Official source: 777 Hypercar", "公式情報: 777 Hypercar", "官方资料：777 Hypercar", "공식 출처: 777 하이퍼카", "Source officielle : 777 Hypercar", "Fuente oficial: 777 Hypercar"],
    "Nguồn chính thức: Bugatti Tourbillon": ["Official source: Bugatti Tourbillon", "公式情報: Bugatti Tourbillon", "官方资料：Bugatti Tourbillon", "공식 출처: 부가티 투르비용", "Source officielle : Bugatti Tourbillon", "Fuente oficial: Bugatti Tourbillon"],
    "Nguồn chính thức: Bugatti Newsroom": ["Official source: Bugatti Newsroom", "公式情報: Bugatti Newsroom", "官方资料：Bugatti 新闻中心", "공식 출처: 부가티 뉴스룸", "Source officielle : Bugatti Newsroom", "Fuente oficial: Bugatti Newsroom"],
    "Nguồn chính thức: Pagani Automobili": ["Official source: Pagani Automobili", "公式情報: Pagani Automobili", "官方资料：Pagani Automobili", "공식 출처: 파가니 오토모빌리", "Source officielle : Pagani Automobili", "Fuente oficial: Pagani Automobili"],
    "Nguồn chính thức: Lamborghini": ["Official source: Lamborghini", "公式情報: Lamborghini", "官方资料：Lamborghini", "공식 출처: 람보르기니", "Source officielle : Lamborghini", "Fuente oficial: Lamborghini"],
    "Nguồn chính thức: McLaren": ["Official source: McLaren", "公式情報: McLaren", "官方资料：McLaren", "공식 출처: 맥라렌", "Source officielle : McLaren", "Fuente oficial: McLaren"],
    "APEX Motors | Giới thiệu siêu xe": ["APEX Motors | Supercar showcase", "APEX Motors | スーパーカー紹介", "APEX Motors | 超级跑车介绍", "APEX Motors | 슈퍼카 소개", "APEX Motors | Présentation de supercars", "APEX Motors | Presentación de superdeportivos"],
    "APEX Motors | Sản phẩm nổi bật": ["APEX Motors | Featured cars", "APEX Motors | 注目の車", "APEX Motors | 精选车型", "APEX Motors | 주요 차량", "APEX Motors | Modèles en vedette", "APEX Motors | Modelos destacados"],
    "APEX Motors | Giới thiệu": ["APEX Motors | About", "APEX Motors | 紹介", "APEX Motors | 介绍", "APEX Motors | 소개", "APEX Motors | À propos", "APEX Motors | Acerca de"],
    "APEX Motors | Liên hệ": ["APEX Motors | Contact", "APEX Motors | お問い合わせ", "APEX Motors | 联系", "APEX Motors | 연락처", "APEX Motors | Contact", "APEX Motors | Contacto"],
    "Khám phá những mẫu siêu xe nổi bật tại APEX Motors.": [
        "Explore featured supercars at APEX Motors.",
        "APEX Motorsで注目のスーパーカーをご覧ください。",
        "探索 APEX Motors 精选的超级跑车。",
        "APEX Motors의 주요 슈퍼카를 만나보세요.",
        "Découvrez les supercars en vedette chez APEX Motors.",
        "Descubre los superdeportivos destacados de APEX Motors."
    ],
    "Tìm hiểu các thương hiệu siêu xe và công nghệ tạo nên những mẫu xe hiệu năng cao.": [
        "Discover supercar brands and the technology behind high-performance models.",
        "スーパーカーブランドと高性能モデルを生み出す技術をご紹介します。",
        "了解超级跑车品牌以及打造高性能车型的技术。",
        "슈퍼카 브랜드와 고성능 모델을 만드는 기술을 알아보세요.",
        "Découvrez les marques de supercars et les technologies qui façonnent leurs modèles performants.",
        "Descubre las marcas de superdeportivos y la tecnología de sus modelos de alto rendimiento."
    ],
    "Thông tin liên hệ APEX Motors.": [
        "APEX Motors contact information.",
        "APEX Motorsのお問い合わせ情報。",
        "APEX Motors 联系方式。",
        "APEX Motors 연락처 정보.",
        "Coordonnées d'APEX Motors.",
        "Información de contacto de APEX Motors."
    ],
    "APEX MOTORS · TUYỂN CHỌN": ["APEX MOTORS · THE SELECTION", "APEX MOTORS · セレクション", "APEX MOTORS · 精选", "APEX MOTORS · 셀렉션", "APEX MOTORS · SÉLECTION", "APEX MOTORS · SELECCIÓN"],
    "Những sản phẩm nổi bật.": ["Featured cars.", "注目のモデル。", "精选车型。", "주요 차량.", "Modèles en vedette.", "Modelos destacados."],
    "Đây là trang giới thiệu và tham khảo, không phải cửa hàng bán xe. Chọn một mẫu để mở thông số chi tiết; các mức giá chỉ là giá công bố ban đầu nếu có.": [
        "This is an informational showcase, not a dealership. Select a model for details; prices shown are original announced prices where available.",
        "このサイトは情報紹介を目的としており、販売店ではありません。モデルを選ぶと詳細を確認できます。価格は公表された当初価格です。",
        "本页面用于展示和参考，并非汽车经销商。选择车型可查看详情；如有价格，显示的是最初公布价。",
        "이 페이지는 차량 소개 및 참고용이며 판매점이 아닙니다. 모델을 선택해 상세 정보를 확인하세요. 가격은 공개된 초기 가격입니다.",
        "Cette page est informative et ne vend pas de véhicules. Sélectionnez un modèle pour voir ses détails ; les prix indiqués sont les prix de lancement annoncés.",
        "Esta página es informativa, no es un concesionario. Selecciona un modelo para ver detalles; los precios son los anunciados inicialmente, cuando están disponibles."
    ],
    "XEM XE TIÊU BIỂU": ["VIEW FEATURED CARS", "注目モデルを見る", "查看精选车型", "주요 차량 보기", "VOIR LES MODÈLES EN VEDETTE", "VER MODELOS DESTACADOS"],
    "Điểm nổi bật": ["Highlights", "ハイライト", "亮点", "주요 특징", "Points forts", "Aspectos destacados"],
    "THIẾT KẾ": ["DESIGN", "デザイン", "设计", "디자인", "DESIGN", "DISEÑO"],
    "Động cơ và công nghệ ấn tượng": ["Impressive engines and technology", "印象的なエンジンと技術", "令人瞩目的发动机与科技", "인상적인 엔진과 기술", "Moteurs et technologies remarquables", "Motores y tecnología impresionantes"],
    "Phong cách riêng từ mỗi thương hiệu": ["Distinctive style from every brand", "各ブランドならではのスタイル", "每个品牌都有鲜明风格", "브랜드마다 돋보이는 개성", "Un style propre à chaque marque", "Un estilo propio de cada marca"],
    "THAM KHẢO": ["REFERENCE", "参考情報", "参考", "참고", "RÉFÉRENCE", "REFERENCIA"],
    "Thông tin và giá được ghi chú rõ": ["Clearly noted specifications and prices", "仕様と価格を明記", "清楚标注信息与价格", "제원과 가격을 명확히 표시", "Informations et prix clairement indiqués", "Información y precios claramente indicados"],
    "Tìm xe theo khoảng giá": ["Find cars by price range", "価格帯から車を探す", "按价格区间查找车型", "가격대로 차량 찾기", "Trouver un modèle par budget", "Buscar autos por precio"],
    "Nhập khoảng ngân sách để xem các mẫu có giá công bố nằm trong khoảng đó.": [
        "Enter a budget range to find models with announced prices in that range.",
        "予算の範囲を入力すると、その範囲内で公表価格のあるモデルを表示します。",
        "输入预算区间，查找公开价格落在该区间内的车型。",
        "예산 범위를 입력하면 해당 가격대의 공개 가격 모델을 확인할 수 있습니다.",
        "Saisissez un budget pour trouver les modèles dont le prix annoncé se situe dans cette fourchette.",
        "Introduce un presupuesto para encontrar modelos cuyo precio anunciado esté dentro de ese rango."
    ],
    "Hãng xe": ["Brand", "メーカー", "品牌", "브랜드", "Marque", "Marca"],
    "Tất cả hãng xe": ["All brands", "すべてのメーカー", "全部品牌", "전체 브랜드", "Toutes les marques", "Todas las marcas"],
    "Tất cả": ["All", "すべて", "全部", "전체", "Toutes", "Todas"],
    "Lamborghini": ["Lamborghini", "Lamborghini", "兰博基尼", "람보르기니", "Lamborghini", "Lamborghini"],
    "Bugatti": ["Bugatti", "Bugatti", "布加迪", "부가티", "Bugatti", "Bugatti"],
    "Pagani": ["Pagani", "Pagani", "帕加尼", "파가니", "Pagani", "Pagani"],
    "McLaren": ["McLaren", "McLaren", "迈凯伦", "맥라렌", "McLaren", "McLaren"],
    "Giá từ (tỷ đồng)": ["From (VND billions)", "最低価格（10億ドン）", "价格下限（十亿越南盾）", "최저가 (십억 동)", "À partir de (milliards de VND)", "Desde (miles de millones de VND)"],
    "Đến (tỷ đồng)": ["To (VND billions)", "最高価格（10億ドン）", "价格上限（十亿越南盾）", "최고가 (십억 동)", "Jusqu'à (milliards de VND)", "Hasta (miles de millones de VND)"],
    "Ví dụ: 80": ["Example: 80", "例: 80", "例如：80", "예: 80", "Exemple : 80", "Ejemplo: 80"],
    "Ví dụ: 150": ["Example: 150", "例: 150", "例如：150", "예: 150", "Exemple : 150", "Ejemplo: 150"],
    "GỢI Ý MẪU XE": ["SUGGEST MODELS", "モデルを検索", "推荐车型", "모델 추천", "SUGGÉRER DES MODÈLES", "SUGERIR MODELOS"],
    "Tỷ giá quy đổi tham khảo: 1 EUR ≈ 1,08 USD · 1 USD ≈ 26.000 ₫. Thuế, phiên bản và thị trường có thể làm thay đổi giá.": [
        "Approximate conversion: €1 ≈ US$1.08 · US$1 ≈ ₫26,000. Taxes, versions, and markets may change prices.",
        "参考換算レート: 1ユーロ ≈ 1.08米ドル · 1米ドル ≈ 26,000ドン。税金、仕様、市場により価格は変動します。",
        "参考汇率：1 欧元 ≈ 1.08 美元 · 1 美元 ≈ 26,000 越南盾。税费、版本和市场会影响价格。",
        "참고 환율: 1유로 ≈ 1.08달러 · 1달러 ≈ 26,000동. 세금, 사양, 시장에 따라 가격이 달라질 수 있습니다.",
        "Conversion indicative : 1 € ≈ 1,08 $ US · 1 $ US ≈ 26 000 ₫. Les taxes, versions et marchés peuvent modifier les prix.",
        "Cambio orientativo: 1 € ≈ 1,08 US$ · 1 US$ ≈ 26.000 ₫. Los impuestos, versiones y mercados pueden cambiar los precios."
    ],
    "Nhập khoảng giá rồi chọn “Gợi ý mẫu xe”.": [
        "Enter a price range, then select “Suggest models”.",
        "価格帯を入力し、「モデルを検索」を選択してください。",
        "输入价格区间，然后选择“推荐车型”。",
        "가격 범위를 입력한 뒤 ‘모델 추천’을 선택하세요.",
        "Saisissez une fourchette de prix, puis choisissez « Suggérer des modèles ».",
        "Introduce un rango de precios y selecciona «Sugerir modelos»."
    ],
    "SO SÁNH NHANH": ["QUICK COMPARISON", "クイック比較", "快速对比", "빠른 비교", "COMPARAISON RAPIDE", "COMPARACIÓN RÁPIDA"],
    "Ba mẫu xe, ba cá tính": ["Three cars, three characters", "3台の車、それぞれの個性", "三款车型，三种个性", "세 대의 차량, 세 가지 개성", "Trois voitures, trois caractères", "Tres autos, tres personalidades"],
    "Số liệu được tổng hợp từ thông tin hãng công bố; dấu “—” nghĩa là chưa tìm thấy thông số chính thức tương ứng.": [
        "Figures are compiled from manufacturer information; “—” means the corresponding official specification was not found.",
        "数値はメーカー公表情報をまとめたものです。「—」は該当する公式仕様が確認できなかったことを示します。",
        "数据整理自厂商公开信息；“—”表示未找到相应的官方参数。",
        "수치는 제조사 공개 정보를 바탕으로 정리했으며, “—”는 해당 공식 제원을 찾지 못했다는 뜻입니다.",
        "Les données proviennent des informations publiées par les constructeurs ; « — » signifie qu'aucune donnée officielle correspondante n'a été trouvée.",
        "Los datos proceden de información publicada por los fabricantes; «—» indica que no se encontró el dato oficial correspondiente."
    ],
    "Bảng so sánh thông số ba mẫu xe": ["Three-car specification comparison table", "3車種の仕様比較表", "三款车型参数对比表", "세 차량 제원 비교표", "Tableau comparatif de trois modèles", "Tabla comparativa de tres modelos"],
    "Thông số": ["Specification", "仕様", "参数", "제원", "Caractéristique", "Especificación"],
    "Công suất": ["Power", "最高出力", "功率", "출력", "Puissance", "Potencia"],
    "0–100 km/h": ["0–100 km/h", "0–100 km/h", "0–100 公里/小时", "0–100 km/h", "0–100 km/h", "0–100 km/h"],
    "Chưa công bố": ["Not announced", "未発表", "尚未公布", "미공개", "Non communiqué", "No anunciado"],
    "Dưới 2 giây": ["Under 2 seconds", "2秒未満", "不到 2 秒", "2초 미만", "Moins de 2 secondes", "Menos de 2 segundos"],
    "Tốc độ tối đa": ["Top speed", "最高速度", "最高速度", "최고 속도", "Vitesse maximale", "Velocidad máxima"],
    "445 km/h với Speed Key": ["445 km/h with Speed Key", "Speed Key使用時 445 km/h", "使用 Speed Key 时为 445 公里/小时", "스피드 키 사용 시 445 km/h", "445 km/h avec la Speed Key", "445 km/h con Speed Key"],
    "Giá công bố ban đầu": ["Original announced price", "発表当初の価格", "最初公布价格", "최초 공개 가격", "Prix annoncé à l'origine", "Precio anunciado inicialmente"],
    "Khoảng €7 triệu": ["About €7 million", "約700万ユーロ", "约 700 万欧元", "약 700만 유로", "Environ 7 millions d'euros", "Unos 7 millones de euros"],
    "Khoảng €3,8 triệu": ["About €3.8 million", "約380万ユーロ", "约 380 万欧元", "약 380만 유로", "Environ 3,8 millions d'euros", "Unos 3,8 millones de euros"],
    "Liên hệ / tùy thị trường": ["Contact / varies by market", "要問い合わせ・市場による", "请联系 / 因市场而异", "문의 / 시장별 상이", "Nous contacter / selon le marché", "Consultar / según el mercado"],
    "APEX MOTORS · SẢN PHẨM": ["APEX MOTORS · MODELS", "APEX MOTORS · モデル", "APEX MOTORS · 车型", "APEX MOTORS · 모델", "APEX MOTORS · MODÈLES", "APEX MOTORS · MODELOS"],
    "Tuyển chọn siêu xe": ["Selected supercars", "厳選スーパーカー", "精选超级跑车", "엄선된 슈퍼카", "Sélection de supercars", "Selección de superdeportivos"],
    "Giá xe chỉ mang tính tham khảo; các phiên bản giới hạn và xe đã qua sử dụng có thể thay đổi theo cấu hình, tình trạng và thị trường.": [
        "Prices are for reference only; limited editions and used cars may vary by specification, condition, and market.",
        "価格は参考情報です。限定車や中古車の価格は仕様、状態、市場により異なります。",
        "价格仅供参考；限量版和二手车价格会因配置、车况和市场而异。",
        "가격은 참고용이며 한정판과 중고차는 사양, 상태, 시장에 따라 달라질 수 있습니다.",
        "Les prix sont indicatifs ; ceux des éditions limitées et des véhicules d'occasion varient selon la configuration, l'état et le marché.",
        "Los precios son orientativos; las ediciones limitadas y los usados pueden variar según configuración, estado y mercado."
    ],
    "TRACK-ONLY HYPERCAR": ["TRACK-ONLY HYPERCAR", "サーキット専用ハイパーカー", "赛道专用超级跑车", "트랙 전용 하이퍼카", "HYPERCAR DE PISTE", "HIPERDEPORTIVO DE CIRCUITO"],
    "Siêu xe đường đua giới hạn, tập trung vào cảm giác lái và khí động học.": [
        "A limited-run track car focused on driving feel and aerodynamics.",
        "走行フィールと空力性能を重視した限定サーキットカーです。",
        "限量赛道跑车，专注于驾驶感受与空气动力学。",
        "주행 감각과 공기역학에 집중한 한정판 트랙카입니다.",
        "Une voiture de piste en série limitée, axée sur le plaisir de conduite et l'aérodynamique.",
        "Un auto de circuito de edición limitada, centrado en la conducción y la aerodinámica."
    ],
    "V16 HYBRID": ["V16 HYBRID", "V16ハイブリッド", "V16 混合动力", "V16 하이브리드", "V16 HYBRIDE", "V16 HÍBRIDO"],
    "Thế hệ Bugatti mới kết hợp động cơ V16 hút khí tự nhiên và hệ truyền động điện.": [
        "A new-generation Bugatti combining a naturally aspirated V16 with electric drive.",
        "自然吸気V16と電動駆動を組み合わせた新世代Bugattiです。",
        "新一代布加迪车型，结合自然吸气 V16 发动机与电驱系统。",
        "자연흡기 V16 엔진과 전기 구동을 결합한 차세대 부가티입니다.",
        "Une Bugatti de nouvelle génération associant un V16 atmosphérique à une motorisation électrique.",
        "Un Bugatti de nueva generación que combina un V16 atmosférico con propulsión eléctrica."
    ],
    "W16 ROADSTER": ["W16 ROADSTER", "W16ロードスター", "W16 敞篷跑车", "W16 로드스터", "ROADSTER W16", "ROADSTER W16"],
    "Liên hệ báo giá": ["Contact for pricing", "価格はお問い合わせください", "请联系询价", "가격 문의", "Nous contacter pour le prix", "Consultar precio"],
    "Roadster giới hạn với phối màu cá nhân hóa Sur Mesure; giá xe trong ảnh chưa được công bố.": [
        "A limited roadster with a bespoke Sur Mesure finish; the price of the pictured car has not been announced.",
        "特注のSur Mesureカラーを施した限定ロードスター。写真の車両価格は未公表です。",
        "限量敞篷跑车，采用 Sur Mesure 定制配色；图中车辆价格尚未公布。",
        "Sur Mesure 맞춤 색상을 적용한 한정판 로드스터이며, 사진 속 차량 가격은 공개되지 않았습니다.",
        "Un roadster limité avec finition Sur Mesure personnalisée ; le prix de l'exemplaire photographié n'a pas été annoncé.",
        "Un roadster limitado con acabado personalizado Sur Mesure; no se ha anunciado el precio del vehículo de la imagen."
    ],
    "Khoảng €5 triệu lúc ra mắt": ["About €5 million at launch", "発売時約500万ユーロ", "上市时约 500 万欧元", "출시 당시 약 500만 유로", "Environ 5 millions d'euros au lancement", "Unos 5 millones de euros en su lanzamiento"],
    "Phiên bản hiệu năng cao của Huayra với thiết kế khí động học chuyên biệt, giới hạn 5 chiếc.": [
        "A high-performance Huayra with dedicated aerodynamics, limited to five units.",
        "専用空力を備え、5台のみ生産された高性能Huayraです。",
        "Huayra 高性能版本，采用专属空气动力学设计，仅限量生产 5 辆。",
        "전용 공기역학 설계를 적용하고 5대만 제작된 고성능 와이라입니다.",
        "Une Huayra haute performance à l'aérodynamique spécifique, limitée à cinq exemplaires.",
        "Un Huayra de alto rendimiento con aerodinámica específica, limitado a cinco unidades."
    ],
    "V12 · 770 CV": ["V12 · 770 CV", "V12 · 770 CV", "V12 · 770 CV", "V12 · 770 CV", "V12 · 770 CV", "V12 · 770 CV"],
    "Giá ban đầu: trên £2,5 triệu": ["Original price: over £2.5 million", "当初価格: 250万ポンド超", "最初价格：超过 250 万英镑", "초기 가격: 250만 파운드 초과", "Prix initial : plus de 2,5 millions de livres", "Precio inicial: más de 2,5 millones de libras"],
    "Hypercar một chỗ ngồi chỉ dành cho đường đua, phát triển từ concept Vision GT.": [
        "A single-seat, track-only hypercar developed from the Vision GT concept.",
        "Vision GTコンセプトから開発された、サーキット専用の一人乗りハイパーカーです。",
        "源自 Vision GT 概念车的赛道专用单座超级跑车。",
        "비전 GT 콘셉트에서 발전한 트랙 전용 1인승 하이퍼카입니다.",
        "Une hypercar monoplace réservée à la piste, issue du concept Vision GT.",
        "Un hiperdeportivo monoplaza para circuito desarrollado a partir del concepto Vision GT."
    ],
    "Nguồn thông tin và ảnh": ["Information and image sources", "情報・画像の出典", "信息与图片来源", "정보 및 이미지 출처", "Sources des informations et des images", "Fuentes de información e imágenes"],
    "Thông tin xe tham khảo từ các trang chính thức của": [
        "Vehicle information is referenced from the official websites of",
        "車両情報は各メーカーの公式サイトを参考にしています:",
        "车辆信息参考自以下品牌官方网站：",
        "차량 정보는 다음 제조사의 공식 웹사이트를 참고했습니다:",
        "Les informations sur les véhicules proviennent des sites officiels de",
        "La información de los vehículos se basa en los sitios oficiales de"
    ],
    "Ảnh Lamborghini ở màn chào và bộ ảnh Pagani Huayra Imola do người dùng cung cấp. Các ảnh xe còn lại là tư liệu minh họa trong dự án; hãy xác minh quyền sử dụng và bổ sung đúng tác giả trước khi công khai website.": [
        "The user supplied the Lamborghini welcome image and Pagani Huayra Imola photos. Other car images are project illustrations; verify usage rights and credit the correct creators before publishing.",
        "ウェルカム画面のLamborghini画像とPagani Huayra Imolaの写真はユーザー提供です。その他の車両画像はプロジェクト用素材です。公開前に利用権を確認し、正しい作者を記載してください。",
        "欢迎页的兰博基尼图片和 Pagani Huayra Imola 图片由用户提供。其他车辆图片为项目示意素材；公开网站前请核实使用权并注明正确作者。",
        "시작 화면의 람보르기니 이미지와 파가니 와이라 이몰라 사진은 사용자가 제공했습니다. 나머지 차량 이미지는 프로젝트용 자료입니다. 공개 전 사용 권한을 확인하고 올바른 제작자를 표기하세요.",
        "L'image Lamborghini de l'écran d'accueil et les photos de la Pagani Huayra Imola ont été fournies par l'utilisateur. Les autres images sont illustratives ; vérifiez les droits et ajoutez les crédits exacts avant publication.",
        "El usuario proporcionó la imagen de bienvenida de Lamborghini y las fotos del Pagani Huayra Imola. Las demás imágenes son ilustrativas; verifica los derechos y añade los créditos correctos antes de publicar."
    ],
    "APEX MOTORS · Giá và thông số mang tính tham khảo.": [
        "APEX MOTORS · Prices and specifications are for reference only.",
        "APEX MOTORS · 価格と仕様は参考情報です。",
        "APEX MOTORS · 价格和参数仅供参考。",
        "APEX MOTORS · 가격과 제원은 참고용입니다.",
        "APEX MOTORS · Prix et caractéristiques à titre indicatif.",
        "APEX MOTORS · Precios y especificaciones orientativos."
    ],
    "Những thương hiệu tạo nên thế giới siêu xe.": [
        "The brands shaping the world of supercars.",
        "スーパーカーの世界を形づくるブランド。",
        "塑造超级跑车世界的品牌。",
        "슈퍼카 세계를 만들어 가는 브랜드.",
        "Les marques qui façonnent l'univers des supercars.",
        "Las marcas que dan forma al mundo de los superdeportivos."
    ],
    "VỀ APEX MOTORS": ["ABOUT APEX MOTORS", "APEX MOTORSについて", "关于 APEX MOTORS", "APEX MOTORS 소개", "À PROPOS D'APEX MOTORS", "SOBRE APEX MOTORS"],
    "Siêu xe là nơi hiệu năng, thiết kế và kỹ thuật cùng được đẩy đến giới hạn. Lamborghini nổi tiếng với động cơ V12 và kiểu dáng góc cạnh; Bugatti kết hợp tốc độ tối đa với sự xa xỉ; Pagani xem từng chi tiết như một tác phẩm thủ công; McLaren và 777 Motors tập trung mạnh vào công nghệ đường đua.": [
        "Supercars push performance, design, and engineering to their limits. Lamborghini is known for V12 engines and sharp styling; Bugatti combines top speed with luxury; Pagani treats every detail as craftsmanship; McLaren and 777 Motors focus strongly on track technology.",
        "スーパーカーは性能、デザイン、技術を限界まで高めます。LamborghiniはV12と大胆な造形、Bugattiは最高速と豪華さ、Paganiは職人技、McLarenと777 Motorsはサーキット技術で知られています。",
        "超级跑车将性能、设计与工程推向极限。兰博基尼以 V12 和凌厉造型著称；布加迪兼顾极速与奢华；帕加尼注重手工细节；迈凯伦和 777 Motors 则专注赛道技术。",
        "슈퍼카는 성능, 디자인, 엔지니어링을 한계까지 끌어올립니다. 람보르기니는 V12와 날카로운 디자인, 부가티는 최고 속도와 고급스러움, 파가니는 장인정신, 맥라렌과 777 Motors는 트랙 기술로 잘 알려져 있습니다.",
        "Les supercars repoussent les limites de la performance, du design et de l'ingénierie. Lamborghini est réputée pour ses V12 et ses lignes anguleuses ; Bugatti associe vitesse maximale et luxe ; Pagani cultive l'artisanat ; McLaren et 777 Motors privilégient la technologie de piste.",
        "Los superdeportivos llevan al límite el rendimiento, el diseño y la ingeniería. Lamborghini destaca por sus V12 y líneas angulosas; Bugatti combina velocidad máxima y lujo; Pagani cuida cada detalle artesanal; McLaren y 777 Motors se centran en la tecnología de circuito."
    ],
    "APEX Motors là website giới thiệu phục vụ học tập, không phải showroom hay đơn vị bán xe. Thông số và giá được ghi để tham khảo, có thể thay đổi theo phiên bản, thời điểm và thị trường.": [
        "APEX Motors is an educational showcase, not a showroom or vehicle seller. Specifications and prices are for reference and may vary by version, date, and market.",
        "APEX Motorsは学習用の紹介サイトであり、販売店ではありません。仕様と価格は参考情報で、モデル、時期、市場により異なる場合があります。",
        "APEX Motors 是用于学习的介绍网站，并非展厅或汽车销售商。参数和价格仅供参考，可能因版本、时间和市场而变化。",
        "APEX Motors는 학습용 소개 웹사이트이며 전시장이나 차량 판매 업체가 아닙니다. 제원과 가격은 참고용이며 모델, 시기, 시장에 따라 달라질 수 있습니다.",
        "APEX Motors est un site éducatif de présentation, pas un showroom ni un vendeur. Les caractéristiques et prix sont indicatifs et peuvent varier selon la version, la date et le marché.",
        "APEX Motors es un sitio educativo de presentación, no un concesionario ni vendedor. Los datos y precios son orientativos y pueden variar según la versión, la fecha y el mercado."
    ],
    "SO SÁNH VÀ KHÁM PHÁ CÁC MẪU XE": ["COMPARE AND EXPLORE THE MODELS", "モデルを比較して見る", "比较并探索车型", "모델 비교 및 살펴보기", "COMPARER ET DÉCOUVRIR LES MODÈLES", "COMPARAR Y EXPLORAR MODELOS"],
    "Các điểm khác biệt": ["Key characteristics", "特徴", "车型特点", "주요 특징", "Caractéristiques clés", "Características principales"],
    "LAMBORGHINI": ["LAMBORGHINI", "ランボルギーニ", "兰博基尼", "람보르기니", "LAMBORGHINI", "LAMBORGHINI"],
    "Động cơ V12 và khí động học chủ động": ["V12 engines and active aerodynamics", "V12エンジンとアクティブエアロ", "V12 发动机与主动空气动力学", "V12 엔진과 능동형 공기역학", "Moteurs V12 et aérodynamique active", "Motores V12 y aerodinámica activa"],
    "Động cơ mang tính biểu tượng và tốc độ cao": ["Iconic engines and high speed", "象徴的なエンジンと高速性能", "标志性发动机与高速性能", "상징적인 엔진과 고속 성능", "Moteurs emblématiques et grande vitesse", "Motores icónicos y alta velocidad"],
    "Thủ công tinh xảo cùng cảm hứng đường đua": ["Fine craftsmanship and racing inspiration", "精緻な職人技とレースの発想", "精湛工艺与赛车灵感", "정교한 장인정신과 레이싱 감성", "Artisanat raffiné et inspiration de course", "Artesanía refinada e inspiración de carreras"],
    "ĐIỀU LÀM NÊN SIÊU XE": ["WHAT MAKES A SUPERCAR", "スーパーカーを形づくるもの", "超级跑车的构成要素", "슈퍼카를 만드는 요소", "CE QUI FAIT UNE SUPERCAR", "QUÉ DEFINE UN SUPERAUTO"],
    "Không chỉ là tốc độ tối đa": ["More than top speed", "最高速度だけではない", "不只是最高速度", "최고 속도 그 이상", "Bien plus que la vitesse maximale", "Más que velocidad máxima"],
    "Khí động học": ["Aerodynamics", "空力", "空气动力学", "공기역학", "Aérodynamique", "Aerodinámica"],
    "Cánh gió, gầm xe và luồng không khí được thiết kế để tăng độ bám và độ ổn định.": [
        "Wings, underbody, and airflow are designed to increase grip and stability.",
        "ウイング、車体底面、気流を設計し、グリップと安定性を高めます。",
        "通过设计尾翼、底盘和气流来提升抓地力与稳定性。",
        "윙, 하부 구조, 공기 흐름을 설계해 접지력과 안정성을 높입니다.",
        "Ailerons, soubassement et flux d'air sont conçus pour accroître l'adhérence et la stabilité.",
        "Alerones, bajos y flujo de aire se diseñan para aumentar el agarre y la estabilidad."
    ],
    "Vật liệu nhẹ": ["Lightweight materials", "軽量素材", "轻量化材料", "경량 소재", "Matériaux légers", "Materiales ligeros"],
    "Sợi carbon và cấu trúc khung đặc biệt giúp giảm khối lượng mà vẫn giữ độ cứng.": [
        "Carbon fiber and special chassis structures reduce weight while preserving rigidity.",
        "カーボンファイバーと専用構造により、剛性を保ちながら軽量化します。",
        "碳纤维和特殊车架结构在保持刚性的同时减轻重量。",
        "탄소 섬유와 특수 프레임 구조로 강성을 유지하면서 무게를 줄입니다.",
        "La fibre de carbone et les structures spécifiques réduisent le poids tout en préservant la rigidité.",
        "La fibra de carbono y las estructuras especiales reducen el peso sin perder rigidez."
    ],
    "Động cơ đặc trưng": ["Distinctive powertrains", "個性的なエンジン", "标志性发动机", "독특한 엔진", "Motorisations distinctives", "Motores característicos"],
    "Từ V12 hút khí tự nhiên đến V16 hybrid và V10 dành riêng cho đường đua.": [
        "From naturally aspirated V12s to V16 hybrids and track-only V10s.",
        "自然吸気V12からV16ハイブリッド、サーキット専用V10まで。",
        "从自然吸气 V12 到 V16 混合动力，以及赛道专用 V10。",
        "자연흡기 V12부터 V16 하이브리드, 트랙 전용 V10까지 다양합니다.",
        "Des V12 atmosphériques aux V16 hybrides et V10 réservés à la piste.",
        "Desde V12 atmosféricos hasta V16 híbridos y V10 exclusivos para circuito."
    ],
    "Website giới thiệu siêu xe phục vụ bài thực hành.": ["Supercar showcase website for a class project.", "授業課題用のスーパーカー紹介サイト。", "用于课堂作业的超级跑车介绍网站。", "수업 과제용 슈퍼카 소개 웹사이트.", "Site de présentation de supercars réalisé pour un exercice scolaire.", "Sitio de presentación de superdeportivos para un trabajo de clase."],
    "APEX MOTORS · KẾT NỐI": ["APEX MOTORS · GET IN TOUCH", "APEX MOTORS · お問い合わせ", "APEX MOTORS · 联系", "APEX MOTORS · 문의", "APEX MOTORS · CONTACT", "APEX MOTORS · CONTACTO"],
    "Liên hệ với chúng tôi.": ["Contact us.", "お問い合わせ。", "联系我们。", "문의하기.", "Contactez-nous.", "Contáctanos."],
    "APEX Motors là website giới thiệu siêu xe phục vụ học tập, không phải cửa hàng bán xe. Các thông tin liên hệ bên dưới chỉ dùng nếu bạn muốn trao đổi về nội dung trang.": [
        "APEX Motors is an educational supercar showcase, not a car dealership. Use the contact details below only to discuss the website content.",
        "APEX Motorsは学習用のスーパーカー紹介サイトで、販売店ではありません。以下の連絡先はサイト内容についての問い合わせにご利用ください。",
        "APEX Motors 是用于学习的超级跑车介绍网站，并非汽车销售商。以下联系方式仅用于交流网站内容。",
        "APEX Motors는 학습용 슈퍼카 소개 웹사이트이며 판매점이 아닙니다. 아래 연락처는 사이트 내용 문의에만 사용해 주세요.",
        "APEX Motors est un site éducatif de présentation de supercars, pas un concessionnaire. Utilisez les coordonnées ci-dessous uniquement pour échanger sur le contenu du site.",
        "APEX Motors es un sitio educativo sobre superdeportivos, no un concesionario. Usa los datos de contacto solo para hablar sobre el contenido del sitio."
    ],
    "Bạn đang quan tâm mẫu xe nào?": ["WHICH MODEL ARE YOU INTERESTED IN?", "どのモデルに興味がありますか？", "您对哪款车型感兴趣？", "어떤 모델에 관심이 있으신가요?", "QUEL MODÈLE VOUS INTÉRESSE ?", "¿QUÉ MODELO TE INTERESA?"],
    "BẠN ĐANG QUAN TÂM MẪU XE NÀO?": ["WHICH MODEL ARE YOU INTERESTED IN?", "どのモデルに興味がありますか？", "您对哪款车型感兴趣？", "어떤 모델에 관심이 있으신가요?", "QUEL MODÈLE VOUS INTÉRESSE ?", "¿QUÉ MODELO TE INTERESA?"],
    "Tìm hiểu thông tin xe trước khi liên hệ.": ["Learn about the cars before contacting us.", "お問い合わせの前に車両情報をご確認ください。", "联系前请先了解车型信息。", "문의 전에 차량 정보를 확인해 보세요.", "Découvrez les modèles avant de nous contacter.", "Conoce los modelos antes de contactarnos."],
    "XEM CÁC MẪU XE": ["VIEW CAR MODELS", "車種を見る", "查看车型", "차량 모델 보기", "VOIR LES MODÈLES", "VER MODELOS"],
    "Liên hệ với chúng tôi": ["Get in touch", "お問い合わせ", "联系我们", "문의하기", "Nous contacter", "Contáctanos"],
    "Logo APEX Motors": ["APEX Motors logo", "APEX Motorsのロゴ", "APEX Motors 标志", "APEX Motors 로고", "Logo APEX Motors", "Logotipo de APEX Motors"],
    "Chọn một mẫu để xem thông số chi tiết": ["Select a model to view detailed specifications", "モデルを選択して詳細仕様を見る", "选择车型查看详细参数", "모델을 선택해 상세 제원을 확인하세요", "Sélectionnez un modèle pour consulter ses caractéristiques", "Selecciona un modelo para ver sus especificaciones"],
    "Xe đã ghim, 0 xe": ["Pinned cars, 0", "お気に入り: 0台", "已收藏 0 款车型", "저장한 차량 0대", "0 véhicule enregistré", "0 autos guardados"],
    "Thông tin xe và giá chỉ mang tính tham khảo.": ["Vehicle details and prices are for reference only.", "車両情報と価格は参考情報です。", "车辆信息和价格仅供参考。", "차량 정보와 가격은 참고용입니다.", "Informations et prix à titre indicatif.", "La información y los precios son orientativos."],
    "777 MOTORS · TRACK-ONLY HYPERCAR": ["777 MOTORS · TRACK-ONLY HYPERCAR", "777 MOTORS · サーキット専用ハイパーカー", "777 MOTORS · 赛道专用超级跑车", "777 MOTORS · 트랙 전용 하이퍼카", "777 MOTORS · HYPERCAR DE PISTE", "777 MOTORS · HIPERDEPORTIVO DE CIRCUITO"],
    "BUGATTI · W16 ROADSTER · SUR MESURE": ["BUGATTI · W16 ROADSTER · SUR MESURE", "BUGATTI · W16ロードスター · SUR MESURE", "BUGATTI · W16 敞篷跑车 · SUR MESURE", "BUGATTI · W16 로드스터 · SUR MESURE", "BUGATTI · ROADSTER W16 · SUR MESURE", "BUGATTI · ROADSTER W16 · SUR MESURE"],
    "PAGANI · V12 TWIN-TURBO": ["PAGANI · V12 TWIN-TURBO", "PAGANI · V12ツインターボ", "PAGANI · V12 双涡轮", "PAGANI · V12 트윈 터보", "PAGANI · V12 BITURBO", "PAGANI · V12 BITURBO"],
    "LAMBORGHINI · V12 TỰ NHIÊN HÚT KHÍ": ["LAMBORGHINI · NATURALLY ASPIRATED V12", "LAMBORGHINI · 自然吸気V12", "LAMBORGHINI · 自然吸气 V12", "LAMBORGHINI · 자연흡기 V12", "LAMBORGHINI · V12 ATMOSPHÉRIQUE", "LAMBORGHINI · V12 ATMOSFÉRICO"],
    "LAMBORGHINI · V12 ROADSTER": ["LAMBORGHINI · V12 ROADSTER", "LAMBORGHINI · V12ロードスター", "LAMBORGHINI · V12 敞篷跑车", "LAMBORGHINI · V12 로드스터", "LAMBORGHINI · ROADSTER V12", "LAMBORGHINI · ROADSTER V12"],
    "MCLAREN · V10 TRACK-ONLY": ["MCLAREN · V10 TRACK-ONLY", "MCLAREN · サーキット専用V10", "MCLAREN · 赛道专用 V10", "MCLAREN · 트랙 전용 V10", "MCLAREN · V10 DE PISTE", "MCLAREN · V10 SOLO CIRCUITO"],
    "Hypercar dành riêng cho đường đua, kết hợp động cơ V8 hút khí tự nhiên và khí động học do Dallara phát triển.": [
        "A track-only hypercar combining a naturally aspirated V8 with aerodynamics developed by Dallara.",
        "自然吸気V8とダラーラ開発の空力を組み合わせた、サーキット専用ハイパーカーです。",
        "这款赛道专用超级跑车结合自然吸气 V8 发动机与达拉拉开发的空气动力学设计。",
        "자연흡기 V8 엔진과 달라라가 개발한 공기역학 기술을 결합한 트랙 전용 하이퍼카입니다.",
        "Une hypercar réservée à la piste, associant un V8 atmosphérique à une aérodynamique développée par Dallara.",
        "Un hiperdeportivo exclusivo para circuito, que combina un V8 atmosférico con aerodinámica desarrollada por Dallara."
    ],
    "777 Hypercar được phát triển bởi 777 Motors cùng Dallara, Gibson Technology và nhà thiết kế Umberto Palermo. Mẫu xe hướng đến trải nghiệm đường đua riêng tư, sử dụng khung monocoque carbon, động cơ V8 hút khí tự nhiên 4,5 lít chạy nhiên liệu tổng hợp và khí động học tạo lực ép lớn. Chỉ bảy chiếc được sản xuất; xe được lưu giữ tại Monza để chủ nhân tham gia các sự kiện đường đua riêng.": [
        "Developed by 777 Motors with Dallara, Gibson Technology, and designer Umberto Palermo, the 777 Hypercar is built for private track experiences. It uses a carbon monocoque, a 4.5-litre naturally aspirated V8 running synthetic fuel, and high-downforce aerodynamics. Only seven are made, and the cars are kept at Monza for private track events.",
        "777 MotorsがDallara、Gibson Technology、デザイナーのUmberto Palermoと開発。プライベートなサーキット体験を目的に、カーボンモノコック、合成燃料対応の4.5リッター自然吸気V8、高いダウンフォースを生む空力を採用します。生産は7台で、車両はMonzaに保管され、専用走行イベントに使用されます。",
        "777 Hypercar 由 777 Motors 联合达拉拉、Gibson Technology 和设计师 Umberto Palermo 开发，旨在提供私人赛道体验。车辆采用碳纤维单体壳、可使用合成燃料的 4.5 升自然吸气 V8 发动机，以及可产生强大下压力的空气动力学设计。仅生产七辆，并存放于蒙扎供车主参加专属赛道活动。",
        "777 Hypercar는 777 Motors가 달라라, Gibson Technology, 디자이너 움베르토 팔레르모와 함께 개발했습니다. 프라이빗 트랙 주행을 위해 카본 모노코크, 합성 연료를 사용하는 4.5리터 자연흡기 V8, 강한 다운포스를 만드는 공기역학을 적용했습니다. 단 7대만 제작되며 차량은 몬차에 보관되어 전용 트랙 행사에 사용됩니다.",
        "Développée par 777 Motors avec Dallara, Gibson Technology et le designer Umberto Palermo, la 777 Hypercar est conçue pour des expériences privées sur circuit. Elle adopte une monocoque en carbone, un V8 atmosphérique de 4,5 litres fonctionnant au carburant synthétique et une aérodynamique à fort appui. Sept exemplaires seulement sont produits et conservés à Monza pour des événements privés.",
        "Desarrollado por 777 Motors junto con Dallara, Gibson Technology y el diseñador Umberto Palermo, el 777 Hypercar está pensado para experiencias privadas en circuito. Utiliza monocasco de carbono, un V8 atmosférico de 4,5 litros que funciona con combustible sintético y aerodinámica de gran carga. Solo se fabrican siete unidades, que se guardan en Monza para eventos privados."
    ],
    "Thiết kế Bugatti thế hệ mới, kết hợp động cơ V16 hút khí tự nhiên và hệ truyền động điện.": [
        "A new-generation Bugatti design combining a naturally aspirated V16 with electric drive.",
        "自然吸気V16と電動駆動を組み合わせた新世代Bugattiデザインです。",
        "新一代布加迪设计，结合自然吸气 V16 发动机与电驱系统。",
        "자연흡기 V16 엔진과 전기 구동을 결합한 차세대 부가티 디자인입니다.",
        "Un design Bugatti de nouvelle génération associant un V16 atmosphérique à une propulsion électrique.",
        "Un diseño Bugatti de nueva generación que combina un V16 atmosférico con propulsión eléctrica."
    ],
    "Tourbillon là mẫu hypercar thay thế Chiron trong chương trình sản phẩm của Bugatti. Xe kết hợp động cơ V16 8,3 lít hoàn toàn mới không dùng turbo với ba mô-tơ điện, đồng thời tái thiết kế nội thất theo triết lý cơ khí đồng hồ. Mặt đồng hồ cơ của thân xe được chế tác như một món trang sức cơ khí, tạo nên trải nghiệm lái kết hợp công nghệ điện, chất liệu carbon và tiếng động cơ V16 đặc trưng.": [
        "The Tourbillon succeeds the Chiron in Bugatti's lineup. It pairs an entirely new, naturally aspirated 8.3-litre V16 with three electric motors and an interior inspired by watchmaking. Its mechanical instrument cluster is crafted like a piece of fine jewelry, blending electrification, carbon materials, and the distinctive sound of a V16.",
        "TourbillonはBugattiのラインアップでChironを継ぐハイパーカーです。新開発の8.3リッター自然吸気V16と3基の電動モーターを組み合わせ、時計づくりに着想を得たインテリアを採用。機械式メーターは宝飾品のように仕上げられ、電動技術、カーボン素材、V16特有のサウンドが融合します。",
        "Tourbillon 是布加迪产品阵容中 Chiron 的继任车型。它搭载全新 8.3 升自然吸气 V16 发动机和三台电机，内饰设计则借鉴制表工艺。机械仪表盘如同精致机械珠宝般打造，融合电动技术、碳纤维材质与 V16 发动机的独特声浪。",
        "투르비용은 부가티 라인업에서 시론을 잇는 하이퍼카입니다. 완전히 새로 개발한 8.3리터 자연흡기 V16과 전기 모터 3개를 결합하고, 시계 제작에서 영감을 얻은 실내를 갖췄습니다. 기계식 계기판은 정교한 기계식 보석처럼 제작되어 전동화 기술, 카본 소재, V16 특유의 사운드를 함께 담았습니다.",
        "La Tourbillon succède à la Chiron dans la gamme Bugatti. Elle associe un tout nouveau V16 atmosphérique de 8,3 litres à trois moteurs électriques et adopte un habitacle inspiré de l'horlogerie. Son instrumentation mécanique, façonnée comme un bijou, marie électrification, carbone et sonorité caractéristique du V16.",
        "El Tourbillon sustituye al Chiron en la gama Bugatti. Combina un nuevo V16 atmosférico de 8,3 litros con tres motores eléctricos y un interior inspirado en la relojería. Su instrumentación mecánica, elaborada como una joya, une electrificación, carbono y el sonido característico del V16."
    ],
    "Bugatti W16 Mistral với phối màu cá nhân hóa Sur Mesure; giá riêng của chiếc xe trong ảnh chưa được công bố.": [
        "A Bugatti W16 Mistral in a bespoke Sur Mesure finish; the pictured car's individual price has not been announced.",
        "Sur Mesureの特注カラーを施したBugatti W16 Mistralです。写真の車両価格は公表されていません。",
        "图中布加迪 W16 Mistral 采用 Sur Mesure 定制配色；该车辆的具体价格尚未公布。",
        "사진 속 부가티 W16 미스트랄은 Sur Mesure 맞춤 색상을 적용했으며, 개별 차량 가격은 공개되지 않았습니다.",
        "Une Bugatti W16 Mistral avec finition Sur Mesure personnalisée ; le prix de l'exemplaire photographié n'a pas été annoncé.",
        "Un Bugatti W16 Mistral con acabado personalizado Sur Mesure; no se ha anunciado el precio específico del vehículo de la imagen."
    ],
    "W16 Mistral là roadster lấy cảm hứng từ gió mistral, mẫu xe mở mui cuối cùng sử dụng động cơ W16 huyền thoại của Bugatti. Xe được tái thiết kế phần monocoque thay vì đơn giản cắt mui, tạo khoang lái hai chỗ open-top vừa an toàn vừa bảo toàn khí động học. Mỗi chiếc Mistral được cá nhân hóa sâu theo từng chủ xe, với các khuôn màu, vật liệu và họa tiết độc quyền.": [
        "Inspired by the mistral wind, the W16 Mistral is Bugatti's final open-top model powered by its legendary W16. Its monocoque was redesigned rather than simply cut to remove the roof, creating a safe two-seat open cockpit while preserving aerodynamic performance. Each car is extensively personalized with exclusive colors, materials, and patterns.",
        "ミストラル風に着想を得たW16 Mistralは、伝説的なW16を搭載するBugatti最後のオープントップモデルです。単に屋根を取り去るのではなくモノコックを再設計し、安全性と空力性能を保つ2座オープンコックピットを実現。各車は専用カラー、素材、模様で細部まで個別化されます。",
        "W16 Mistral 的设计灵感来自密史脱拉风，是布加迪最后一款搭载传奇 W16 发动机的敞篷车型。它重新设计了单体壳结构，而非简单切除车顶，从而打造安全且保留空气动力学性能的双座开放式座舱。每辆车都可通过专属色彩、材质和图案进行深度定制。",
        "미스트랄 바람에서 영감을 받은 W16 미스트랄은 전설적인 W16 엔진을 탑재한 부가티의 마지막 오픈톱 모델입니다. 지붕만 잘라내는 대신 모노코크를 다시 설계해 안전성과 공기역학을 유지하는 2인승 오픈 콕핏을 만들었습니다. 각 차량은 전용 색상, 소재, 패턴으로 세밀하게 맞춤 제작됩니다.",
        "Inspirée du vent mistral, la W16 Mistral est le dernier modèle ouvert de Bugatti équipé du légendaire W16. Sa monocoque a été repensée plutôt que simplement découpée pour créer un cockpit biplace ouvert, sûr et aérodynamique. Chaque exemplaire est fortement personnalisé avec des couleurs, matériaux et motifs exclusifs.",
        "Inspirado en el viento mistral, el W16 Mistral es el último modelo descapotable de Bugatti con el legendario motor W16. Su monocasco se rediseñó en lugar de simplemente cortar el techo, creando una cabina abierta de dos plazas segura y aerodinámica. Cada unidad se personaliza con colores, materiales y motivos exclusivos."
    ],
    "Phiên bản hiệu năng cao của Huayra, mang động cơ V12 tăng áp kép và thiết kế khí động học chuyên biệt.": [
        "A high-performance Huayra featuring a twin-turbo V12 and dedicated aerodynamic design.",
        "ツインターボV12と専用空力デザインを備えた高性能Huayraです。",
        "Huayra 高性能版本，搭载双涡轮 V12 发动机与专属空气动力学设计。",
        "트윈 터보 V12 엔진과 전용 공기역학 디자인을 갖춘 고성능 와이라입니다.",
        "Une Huayra haute performance dotée d'un V12 biturbo et d'un design aérodynamique spécifique.",
        "Una versión de alto rendimiento del Huayra, con V12 biturbo y diseño aerodinámico específico."
    ],
    "Huayra Imola là phiên bản giới hạn được Pagani phát triển sau loạt thử nghiệm trên đường đua và đường công cộng. Xe dùng thân carbon-titanium, hệ thống khí động học chủ động và bộ phanh carbon-ceramic, đồng thời nâng công suất động cơ AMG V12 lên 838 CV. Chỉ năm chiếc được sản xuất, nên Imola vừa mang tính bản đặc biệt vừa là chuẩn mực hiệu năng cho dòng Huayra.": [
        "The limited Huayra Imola was developed after extensive track and road testing. It uses a carbon-titanium body, active aerodynamics, and carbon-ceramic brakes; its AMG V12 produces 838 CV. Only five were built, making the Imola a special edition and a performance benchmark for the Huayra family.",
        "限定モデルのHuayra Imolaは、サーキットと公道での徹底したテストを経て開発されました。カーボンチタン製ボディ、アクティブエアロ、カーボンセラミックブレーキを採用し、AMG製V12は838 CVを発生します。生産は5台のみで、特別仕様であると同時にHuayraシリーズの性能基準となっています。",
        "限量版 Huayra Imola 在经过大量赛道和公路测试后开发而成。它采用碳钛车身、主动空气动力学系统和碳陶瓷制动器，AMG V12 发动机可输出 838 CV。该车仅生产五辆，既是特别版本，也是 Huayra 系列的性能标杆。",
        "한정판 와이라 이몰라는 트랙과 일반 도로에서의 광범위한 시험을 거쳐 개발됐습니다. 카본-티타늄 차체, 능동형 공기역학, 카본 세라믹 브레이크를 적용했으며 AMG V12 엔진은 838 CV를 발휘합니다. 단 5대만 제작되어 특별 모델이자 와이라 라인업의 성능 기준이 되었습니다.",
        "La Huayra Imola, produite en série limitée, a été développée après de nombreux essais sur piste et sur route. Elle reçoit une carrosserie en carbone-titane, une aérodynamique active et des freins carbone-céramique ; son V12 AMG développe 838 CV. Cinq exemplaires seulement ont été construits.",
        "El Huayra Imola, de edición limitada, se desarrolló tras numerosas pruebas en circuito y carretera. Incorpora carrocería de carbono-titanio, aerodinámica activa y frenos carbocerámicos; su V12 AMG entrega 838 CV. Solo se fabricaron cinco unidades."
    ],
    "Siêu xe V12 tập trung vào hiệu năng đường đua với hệ dẫn động bốn bánh.": [
        "A V12 supercar focused on track performance, with all-wheel drive.",
        "四輪駆動を備え、サーキット性能を重視したV12スーパーカーです。",
        "这款 V12 超级跑车专注赛道性能，并采用四轮驱动。",
        "사륜구동을 갖추고 트랙 성능에 집중한 V12 슈퍼카입니다.",
        "Une supercar V12 à transmission intégrale, axée sur les performances sur circuit.",
        "Un superdeportivo V12 con tracción total, enfocado en el rendimiento en circuito."
    ],
    "Aventador SVJ nổi bật qua hệ thống khí động học chủ động ALA 2.0, tự thay đổi lực ép và lực cản tùy tốc độ cùng góc lái. Động cơ V12 hút khí tự nhiên, vô lăng và dẫn động sau chủ động cùng bộ treo magnetorheological giúp xe vừa nhanh trong đường thẳng vừa linh hoạt ở chỗ cua. Phiên bản SVJ 63 giới hạn 63 chiếc là cách Lamborghini làm nổi bật cấu trúc carbon của xe.": [
        "The Aventador SVJ features ALA 2.0 active aerodynamics, adjusting downforce and drag according to speed and steering. Its naturally aspirated V12, active rear steering, and magnetorheological suspension combine straight-line speed with agility through corners. The SVJ 63, limited to 63 cars, highlights the model's carbon structure.",
        "Aventador SVJはALA 2.0アクティブエアロを搭載し、速度と操舵に応じてダウンフォースと空気抵抗を調整します。自然吸気V12、後輪操舵、磁気粘性サスペンションにより、直線の速さとコーナーでの俊敏さを両立。63台限定のSVJ 63はカーボン構造を際立たせます。",
        "Aventador SVJ 配备 ALA 2.0 主动空气动力学系统，可根据车速和转向调整下压力与风阻。自然吸气 V12、主动后轮转向和磁流变悬架兼顾直线速度与弯道灵活性。限量 63 辆的 SVJ 63 进一步凸显了车辆的碳纤维结构。",
        "아벤타도르 SVJ는 ALA 2.0 능동형 공기역학 시스템으로 속도와 조향에 따라 다운포스와 항력을 조절합니다. 자연흡기 V12, 능동형 후륜 조향, 자기유변식 서스펜션이 직선 속도와 코너링 민첩성을 함께 제공합니다. 63대 한정 SVJ 63은 차량의 카본 구조를 강조합니다.",
        "L'Aventador SVJ dispose de l'aérodynamique active ALA 2.0, qui ajuste l'appui et la traînée selon la vitesse et le braquage. Son V12 atmosphérique, sa direction arrière active et sa suspension magnétorhéologique allient vitesse en ligne droite et agilité en virage. La SVJ 63, limitée à 63 exemplaires, met en valeur sa structure en carbone.",
        "El Aventador SVJ incorpora aerodinámica activa ALA 2.0, que ajusta la carga y la resistencia según la velocidad y el giro. Su V12 atmosférico, dirección trasera activa y suspensión magnetorreológica combinan velocidad en recta con agilidad en curvas. El SVJ 63, limitado a 63 unidades, destaca su estructura de carbono."
    ],
    "Roadster giới hạn với động cơ V12 hút khí tự nhiên và thiết kế khí động học cực đoan.": [
        "A limited roadster with a naturally aspirated V12 and extreme aerodynamic design.",
        "自然吸気V12と極端な空力デザインを備えた限定ロードスターです。",
        "限量敞篷跑车，搭载自然吸气 V12 发动机并采用极致空气动力学设计。",
        "자연흡기 V12 엔진과 극단적인 공기역학 디자인을 갖춘 한정판 로드스터입니다.",
        "Un roadster en série limitée, doté d'un V12 atmosphérique et d'un design aérodynamique extrême.",
        "Un roadster limitado con V12 atmosférico y diseño aerodinámico extremo."
    ],
    "Veneno Roadster được Lamborghini phát triển dựa trên kiến trúc Aventador để kỷ niệm 50 năm hãng. Thiết kế lấy cảm hứng từ máy bay chiến đấu và prototype đua, tạo nên tỷ lệ mũi nhọn, đường cánh sắc cạnh và khoang lái mang tính khí động học tối đa. Chỉ chín chiếc roadster được sản xuất, qua đó biến mẫu xe thành một trong những Lamborghini road-legal hiếm và được sưu tầm nhiều nhất.": [
        "Lamborghini developed the Veneno Roadster from the Aventador architecture to mark its 50th anniversary. Inspired by fighter aircraft and racing prototypes, its design features a pointed profile, sharp aero elements, and a cockpit shaped for airflow. Only nine roadsters were built, making it one of the rarest and most collectible road-legal Lamborghinis.",
        "Veneno Roadsterは創立50周年を記念し、Aventadorの構造をベースに開発されました。戦闘機やレーシングプロトタイプに着想を得た尖ったシルエットと鋭い空力パーツを採用。生産はわずか9台で、公道走行可能なLamborghiniの中でも特に希少なモデルです。",
        "兰博基尼以 Aventador 架构为基础开发 Veneno Roadster，以纪念品牌成立 50 周年。其设计灵感来自战斗机和赛车原型车，拥有尖锐的车身比例、锐利的空气动力学部件和注重气流的座舱。敞篷版仅生产九辆，是最稀有、最受收藏的公路版兰博基尼之一。",
        "베네노 로드스터는 람보르기니 창립 50주년을 기념해 아벤타도르 구조를 바탕으로 개발됐습니다. 전투기와 레이싱 프로토타입에서 영감을 얻은 날카로운 실루엣과 공기역학 요소가 특징입니다. 로드스터는 단 9대만 제작되어 공도 주행이 가능한 람보르기니 중에서도 매우 희귀합니다.",
        "Lamborghini a développé la Veneno Roadster sur l'architecture de l'Aventador pour célébrer ses 50 ans. Inspirée des avions de chasse et des prototypes de course, elle adopte une silhouette pointue, des éléments aérodynamiques marqués et un cockpit optimisé pour l'écoulement de l'air. Neuf exemplaires seulement ont été produits.",
        "Lamborghini desarrolló el Veneno Roadster sobre la arquitectura del Aventador para celebrar su 50.º aniversario. Inspirado en aviones de combate y prototipos de carreras, presenta una silueta afilada y elementos aerodinámicos extremos. Solo se fabricaron nueve unidades, lo que lo convierte en uno de los Lamborghini homologados más raros."
    ],
    "Solus GT bắt nguồn từ concept McLaren dành cho Gran Turismo nhưng được chế tạo thành xe thực tế dành cho đường đua. Thiết kế lấy cảm hứng từ xe đua bay, khung carbon một thân và cabin kiểu kính lái hồng tâm tạo dáng thân cánh cực thấp. Động cơ V10 hút khí tự nhiên được đặt ở vỏ carbon, nối với hộp số bán tự động 7 cấp và truyền lực về cầu sau.": [
        "The Solus GT began as a McLaren concept for Gran Turismo before becoming a real track car. Inspired by flying racing machines, it has a carbon monocoque and a canopy cockpit within an extremely low, wing-like body. Its naturally aspirated V10 sits in a carbon enclosure and drives the rear wheels through a seven-speed sequential gearbox.",
        "Solus GTはGran Turismo向けMcLarenコンセプトから実車化されたサーキットカーです。空を飛ぶレーシングマシンに着想を得て、カーボンモノコックとキャノピー型コックピットを採用。自然吸気V10をカーボン製ボディに搭載し、7速シーケンシャルギアボックスを介して後輪を駆動します。",
        "Solus GT 最初是迈凯伦为《Gran Turismo》设计的概念车，后来成为真正的赛道跑车。其设计灵感来自飞行赛车，采用碳纤维单体壳和座舱罩式驾驶舱，车身极低且呈翼形。自然吸气 V10 发动机置于碳纤维外壳内，通过七速序列式变速箱驱动后轮。",
        "솔러스 GT는 그란 투리스모용 맥라렌 콘셉트에서 출발해 실제 트랙카로 제작됐습니다. 비행 레이싱 머신에서 영감을 얻어 카본 모노코크와 캐노피형 콕핏을 적용했으며, 매우 낮고 날개 같은 차체를 갖췄습니다. 자연흡기 V10 엔진은 카본 외피 안에 배치되고 7단 시퀀셜 변속기를 통해 뒷바퀴를 구동합니다.",
        "La Solus GT est née d'un concept McLaren pour Gran Turismo avant de devenir une véritable voiture de piste. Inspirée des machines de course volantes, elle possède une monocoque en carbone et un cockpit sous verrière dans une carrosserie très basse. Son V10 atmosphérique entraîne les roues arrière via une boîte séquentielle à sept rapports.",
        "El Solus GT nació como un concepto de McLaren para Gran Turismo y se convirtió en un auténtico auto de circuito. Inspirado en máquinas de carreras voladoras, utiliza monocasco de carbono y cabina tipo cúpula en una carrocería muy baja. Su V10 atmosférico impulsa las ruedas traseras mediante una caja secuencial de siete velocidades."
    ],
    "Khoảng €7 triệu theo giá công bố": ["About €7 million at the announced price", "公表価格は約700万ユーロ", "公布价约 700 万欧元", "공개 가격 약 700만 유로", "Environ 7 millions d'euros au prix annoncé", "Unos 7 millones de euros al precio anunciado"],
    "Từ khoảng €3,8 triệu trước thuế": ["From about €3.8 million before tax", "税別約380万ユーロから", "税前约 380 万欧元起", "세전 약 380만 유로부터", "À partir d'environ 3,8 millions d'euros hors taxes", "Desde unos 3,8 millones de euros antes de impuestos"],
    "Giá công bố ban đầu trên £2,5 triệu": ["Original announced price over £2.5 million", "当初の公表価格は250万ポンド超", "最初公布价超过 250 万英镑", "최초 공개 가격은 250만 파운드 초과", "Prix initial annoncé supérieur à 2,5 millions de livres", "Precio inicial anunciado superior a 2,5 millones de libras"],
    "Khoảng €5 triệu (giá công bố ban đầu)": ["About €5 million (original announced price)", "約500万ユーロ（当初公表価格）", "约 500 万欧元（最初公布价）", "약 500만 유로 (최초 공개 가격)", "Environ 5 millions d'euros (prix annoncé à l'origine)", "Unos 5 millones de euros (precio anunciado inicialmente)"],
    "Giá xe sưu tầm hiện tại tùy tình trạng và thị trường": ["Current collector-car prices vary by condition and market", "現在のコレクター価格は状態と市場によって異なります", "目前收藏车价格因车况和市场而异", "현재 수집가 차량 가격은 상태와 시장에 따라 다릅니다", "Le prix actuel d'une voiture de collection dépend de son état et du marché", "El precio actual para coleccionistas depende del estado y del mercado"],
    "Giá bản tùy biến này chưa được công bố": ["The price of this bespoke version has not been announced", "この特注仕様の価格は未公表です", "该定制版本价格尚未公布", "이 맞춤 사양의 가격은 공개되지 않았습니다", "Le prix de cette version personnalisée n'a pas été annoncé", "No se ha anunciado el precio de esta versión personalizada"],
    "Từ hơn £2,5 triệu (giá công bố ban đầu)": ["From over £2.5 million (original announced price)", "250万ポンド超（当初公表価格）", "超过 250 万英镑（最初公布价）", "250만 파운드 초과 (최초 공개 가격)", "À partir de plus de 2,5 millions de livres (prix initial)", "Desde más de 2,5 millones de libras (precio inicial)"],
    "25 xe đã bán hết; giá mua lại cần xác nhận": ["All 25 cars sold; resale prices need confirmation", "25台は完売。再販価格は要確認", "25 辆已售罄；转售价格需另行确认", "25대 모두 판매 완료; 재판매 가격은 확인 필요", "Les 25 exemplaires sont vendus ; le prix de revente reste à vérifier", "Las 25 unidades están vendidas; hay que confirmar el precio de reventa"],
    "Giá ban đầu: > £2,5 triệu": ["Original price: > £2.5 million", "当初価格: 250万ポンド超", "最初价格：超过 250 万英镑", "초기 가격: 250만 파운드 초과", "Prix initial : > 2,5 millions de livres", "Precio inicial: > 2,5 millones de libras"],
    "Liên hệ để nhận báo giá": ["Contact for a quote", "価格はお問い合わせください", "联系获取报价", "견적 문의", "Nous contacter pour un devis", "Contactar para solicitar precio"],
    "Khoảng €5 triệu tại thời điểm ra mắt": ["About €5 million at launch", "発売当時約500万ユーロ", "上市时约 500 万欧元", "출시 당시 약 500만 유로", "Environ 5 millions d'euros au lancement", "Unos 5 millones de euros en su lanzamiento"],
    "Giá: Liên hệ báo giá": ["Price: contact for a quote", "価格: お問い合わせください", "价格：请联系询价", "가격: 문의", "Prix : nous contacter", "Precio: consultar"],
    "Mẫu xe có mức giá tham khảo trong khoảng này:": ["Models with reference prices in this range:", "この価格帯に該当するモデル:", "参考价格在此区间内的车型：", "이 가격 범위에 해당하는 모델:", "Modèles dont le prix indicatif se situe dans cette fourchette :", "Modelos con precio orientativo dentro de este rango:"],
    "Hai mẫu Lamborghini trong bộ sưu tập chưa có giá công khai để so khớp ngân sách.": [
        "The two Lamborghini models in this collection do not have public prices to compare with this budget.",
        "このコレクションのLamborghini 2車種は公表価格がなく、予算との照合ができません。",
        "本系列中的两款兰博基尼车型没有公开价格，无法与预算进行匹配。",
        "이 컬렉션의 람보르기니 두 모델은 공개 가격이 없어 예산과 비교할 수 없습니다.",
        "Les deux Lamborghini de la sélection n'ont pas de prix public permettant de les comparer à ce budget.",
        "Los dos Lamborghini de la colección no tienen precios públicos para compararlos con este presupuesto."
    ],
    "Chưa tìm thấy mẫu có giá công bố nằm trong khoảng này. Giá xe chỉ mang tính tham khảo.": [
        "No model with a published price was found in this range. Prices are for reference only.",
        "この価格帯に公表価格のあるモデルはありません。価格は参考情報です。",
        "未找到公开价格落在此区间内的车型。价格仅供参考。",
        "이 범위에서 공개 가격이 확인된 모델이 없습니다. 가격은 참고용입니다.",
        "Aucun modèle avec un prix publié ne correspond à cette fourchette. Prix indicatifs uniquement.",
        "No se encontraron modelos con precio publicado en este rango. Los precios son orientativos."
    ],
    "Giá đến phải lớn hơn hoặc bằng giá từ.": ["The maximum price must be greater than or equal to the minimum price.", "上限価格は下限価格以上にしてください。", "最高价格必须大于或等于最低价格。", "최고 가격은 최저 가격보다 크거나 같아야 합니다.", "Le prix maximum doit être supérieur ou égal au prix minimum.", "El precio máximo debe ser mayor o igual que el mínimo."],
    "Lỗi tải khung hình xe.": ["Could not load the car frame.", "車両画像の読み込みに失敗しました。", "车辆图像加载失败。", "차량 이미지를 불러오지 못했습니다.", "Impossible de charger l'image du véhicule.", "No se pudo cargar la imagen del vehículo."],
    "Không tải được ảnh góc xe: ": ["Could not load car view image: ", "車両アングル画像を読み込めません: ", "无法加载车辆视角图片：", "차량 각도 이미지를 불러오지 못했습니다: ", "Impossible de charger l'image de l'angle : ", "No se pudo cargar la imagen del ángulo: "],
    "Chọn góc nhìn của ": ["Choose a view of ", "のビューを選択", "选择视角：", "보기 선택: ", "Choisir un angle de vue de ", "Elige una vista de "],
    "KHI DÙNG SPEED KEY": ["WITH SPEED KEY", "Speed Key使用時", "使用 Speed Key 时", "스피드 키 사용 시", "AVEC LA SPEED KEY", "CON SPEED KEY"],
    "MỐC TỐC ĐỘ KHÍ ĐỘNG HỌC": ["AERODYNAMIC SPEED MARKER", "空力速度の目安", "空气动力学速度参考", "공기역학 속도 기준", "REPÈRE DE VITESSE AÉRODYNAMIQUE", "REFERENCIA DE VELOCIDAD AERODINÁMICA"],
    "2.100 KG LỰC ÉP TẠI TỐC ĐỘ NÀY": ["2,100 KG OF DOWNFORCE AT THIS SPEED", "この速度で2,100 kgのダウンフォース", "此速度下产生 2,100 千克下压力", "이 속도에서 다운포스 2,100kg", "2 100 KG D'APPUI À CETTE VITESSE", "2.100 KG DE CARGA A ESTA VELOCIDAD"],
    "KM/H · THÔNG SỐ BẢN TIÊU CHUẨN": ["KM/H · STANDARD SPECIFICATION", "km/h · 標準仕様", "公里/小时 · 标准规格", "km/h · 기본 사양", "KM/H · SPÉCIFICATION STANDARD", "KM/H · ESPECIFICACIÓN ESTÁNDAR"],
    "KM/H · THAM KHẢO": ["KM/H · REFERENCE", "km/h · 参考値", "公里/小时 · 参考", "km/h · 참고", "KM/H · INDICATIF", "KM/H · ORIENTATIVO"],
    "TỐC ĐỘ TỐI ĐA CÔNG BỐ": ["ANNOUNCED TOP SPEED", "公表最高速度", "公布的最高速度", "공개 최고 속도", "VITESSE MAXIMALE ANNONCÉE", "VELOCIDAD MÁXIMA ANUNCIADA"],
    "THÔNG SỐ BẢN TIÊU CHUẨN; CẤU HÌNH SUR MESURE CÓ THỂ KHÁC": ["STANDARD MODEL SPECIFICATION; SUR MESURE CONFIGURATION MAY VARY", "標準モデルの仕様。Sur Mesure仕様は異なる場合があります", "标准版参数；Sur Mesure 定制配置可能不同", "기본 모델 제원이며 Sur Mesure 사양은 다를 수 있습니다", "SPÉCIFICATIONS DU MODÈLE STANDARD ; LA CONFIGURATION SUR MESURE PEUT VARIER", "ESPECIFICACIÓN ESTÁNDAR; LA CONFIGURACIÓN SUR MESURE PUEDE VARIAR"],
    "V8 hút khí tự nhiên": ["Naturally aspirated V8", "自然吸気V8", "自然吸气 V8", "자연흡기 V8", "V8 atmosphérique", "V8 atmosférico"],
    "V12 hút khí tự nhiên": ["Naturally aspirated V12", "自然吸気V12", "自然吸气 V12", "자연흡기 V12", "V12 atmosphérique", "V12 atmosférico"],
    "V16 hút khí tự nhiên": ["Naturally aspirated V16", "自然吸気V16", "自然吸气 V16", "자연흡기 V16", "V16 atmosphérique", "V16 atmosférico"],
    "V12 6.0L tăng áp kép": ["6.0L twin-turbo V12", "6.0L V12ツインターボ", "6.0 升双涡轮 V12", "6.0L 트윈 터보 V12", "V12 6,0 L biturbo", "V12 biturbo de 6,0 L"],
    "V12 tăng áp kép": ["Twin-turbo V12", "V12ツインターボ", "双涡轮 V12", "트윈 터보 V12", "V12 biturbo", "V12 biturbo"],
    "W16 8.0L, 4 bộ tăng áp": ["8.0L W16, four turbochargers", "8.0L W16、4基のターボ", "8.0 升 W16，4 个涡轮增压器", "8.0L W16, 터보차저 4개", "W16 8,0 L, 4 turbocompresseurs", "W16 de 8,0 L, 4 turbocompresores"],
    "4.5L": ["4.5L", "4.5L", "4.5 升", "4.5L", "4,5 L", "4,5 L"],
    "6.5L": ["6.5L", "6.5L", "6.5 升", "6.5L", "6,5 L", "6,5 L"],
    "8.3L": ["8.3L", "8.3L", "8.3 升", "8.3L", "8,3 L", "8,3 L"],
    "800 hp tại 9.000 vòng/phút": ["800 hp at 9,000 rpm", "9,000 rpmで800 hp", "9,000 转/分时 800 hp", "9,000rpm에서 800hp", "800 ch à 9 000 tr/min", "800 hp a 9.000 rpm"],
    "Khoảng 900 kg": ["About 900 kg", "約900 kg", "约 900 千克", "약 900kg", "Environ 900 kg", "Unos 900 kg"],
    "2.100 kg tại 370 km/h": ["2,100 kg at 370 km/h", "370 km/hで2,100 kg", "370 公里/小时下为 2,100 千克", "370km/h에서 2,100kg", "2 100 kg à 370 km/h", "2.100 kg a 370 km/h"],
    "Tối đa 4 g": ["Up to 4 g", "最大4 g", "最高 4 g", "최대 4g", "Jusqu'à 4 g", "Hasta 4 g"],
    "Giới hạn 7 chiếc": ["Limited to 7 units", "7台限定", "限量 7 辆", "7대 한정", "Limité à 7 exemplaires", "Limitado a 7 unidades"],
    "Chỉ dành cho đường đua": ["Track use only", "サーキット専用", "仅限赛道使用", "트랙 전용", "Réservé à la piste", "Solo para circuito"],
    "3 mô-tơ điện": ["3 electric motors", "電動モーター3基", "3 台电机", "전기 모터 3개", "3 moteurs électriques", "3 motores eléctricos"],
    "Công suất kết hợp": ["Combined power", "システム最高出力", "综合功率", "합산 출력", "Puissance combinée", "Potencia combinada"],
    "Ly hợp kép 8 cấp": ["8-speed dual-clutch", "8速デュアルクラッチ", "8 速双离合", "8단 듀얼 클러치", "Double embrayage à 8 rapports", "Doble embrague de 8 velocidades"],
    "4 bánh toàn thời gian": ["Permanent all-wheel drive", "フルタイム四輪駆動", "全时四轮驱动", "상시 사륜구동", "Transmission intégrale permanente", "Tracción total permanente"],
    "Tăng tốc": ["Acceleration", "加速", "加速", "가속", "Accélération", "Aceleración"],
    "Tăng tốc 0–100 km/h": ["0–100 km/h acceleration", "0–100 km/h加速", "0–100 公里/小时加速", "0–100 km/h 가속", "Accélération de 0 à 100 km/h", "Aceleración de 0 a 100 km/h"],
    "0–100 km/h dưới 2 giây": ["0–100 km/h in under 2 seconds", "0–100 km/hは2秒未満", "0–100 公里/小时不到 2 秒", "0–100 km/h 2초 미만", "0 à 100 km/h en moins de 2 secondes", "0–100 km/h en menos de 2 segundos"],
    "1.600 PS": ["1,600 PS", "1,600 PS", "1,600 PS", "1,600 PS", "1 600 PS", "1.600 PS"],
    "1.600 Nm": ["1,600 Nm", "1,600 Nm", "1,600 Nm", "1,600 Nm", "1 600 Nm", "1.600 Nm"],
    "Ly hợp kép 7 cấp": ["7-speed dual-clutch", "7速デュアルクラッチ", "7 速双离合", "7단 듀얼 클러치", "Double embrayage à 7 rapports", "Doble embrague de 7 velocidades"],
    "Khoảng 2,4 giây": ["About 2.4 seconds", "約2.4秒", "约 2.4 秒", "약 2.4초", "Environ 2,4 secondes", "Unos 2,4 segundos"],
    "420 km/h": ["420 km/h", "420 km/h", "420 公里/小时", "420 km/h", "420 km/h", "420 km/h"],
    "Giới hạn 99 chiếc": ["Limited to 99 units", "99台限定", "限量 99 辆", "99대 한정", "Limité à 99 exemplaires", "Limitado a 99 unidades"],
    "Thông số bản tiêu chuẩn; cấu hình Sur Mesure có thể khác": ["Standard model specifications; Sur Mesure configuration may vary", "標準モデルの仕様です。Sur Mesure仕様は異なる場合があります", "标准版参数；Sur Mesure 定制配置可能不同", "기본 모델 제원이며 Sur Mesure 사양은 다를 수 있습니다", "Spécifications du modèle standard ; la configuration Sur Mesure peut varier", "Especificación estándar; la configuración Sur Mesure puede variar"],
    "838 CV": ["838 CV", "838 CV", "838 CV", "838 CV", "838 CV", "838 CV"],
    "1.100 Nm": ["1,100 Nm", "1,100 Nm", "1,100 Nm", "1,100 Nm", "1 100 Nm", "1.100 Nm"],
    "Tuần tự 7 cấp": ["7-speed sequential", "7速シーケンシャル", "7 速序列式", "7단 시퀀셜", "Séquentielle à 7 rapports", "Secuencial de 7 velocidades"],
    "Cầu sau": ["Rear-wheel drive", "後輪駆動", "后轮驱动", "후륜구동", "Propulsion arrière", "Tracción trasera"],
    "Khoảng 2,7 giây": ["About 2.7 seconds", "約2.7秒", "约 2.7 秒", "약 2.7초", "Environ 2,7 secondes", "Unos 2,7 segundos"],
    "Khoảng 370 km/h": ["About 370 km/h", "約370 km/h", "约 370 公里/小时", "약 370 km/h", "Environ 370 km/h", "Unos 370 km/h"],
    "Giới hạn 5 chiếc": ["Limited to 5 units", "5台限定", "限量 5 辆", "5대 한정", "Limité à 5 exemplaires", "Limitado a 5 unidades"],
    "770 CV tại 8.500 vòng/phút": ["770 CV at 8,500 rpm", "8,500 rpmで770 CV", "8,500 转/分时 770 CV", "8,500rpm에서 770CV", "770 CV à 8 500 tr/min", "770 CV a 8.500 rpm"],
    "720 Nm tại 6.750 vòng/phút": ["720 Nm at 6,750 rpm", "6,750 rpmで720 Nm", "6,750 转/分时 720 Nm", "6,750rpm에서 720Nm", "720 Nm à 6 750 tr/min", "720 Nm a 6.750 rpm"],
    "ISR 7 cấp": ["7-speed ISR", "7速ISR", "7 速 ISR", "7단 ISR", "ISR à 7 rapports", "ISR de 7 velocidades"],
    "2,8 giây": ["2.8 seconds", "2.8秒", "2.8 秒", "2.8초", "2,8 secondes", "2,8 segundos"],
    "Trên 350 km/h": ["Over 350 km/h", "350 km/h超", "超过 350 公里/小时", "350 km/h 초과", "Plus de 350 km/h", "Más de 350 km/h"],
    "750 CV": ["750 CV", "750 CV", "750 CV", "750 CV", "750 CV", "750 CV"],
    "690 Nm": ["690 Nm", "690 Nm", "690 Nm", "690 Nm", "690 Nm", "690 Nm"],
    "2,9 giây": ["2.9 seconds", "2.9秒", "2.9 秒", "2.9초", "2,9 secondes", "2,9 segundos"],
    "5.2L": ["5.2L", "5.2L", "5.2 升", "5.2L", "5,2 L", "5,2 L"],
    "840 PS (khoảng 829 bhp)": ["840 PS (about 829 bhp)", "840 PS（約829 bhp）", "840 PS（约 829 bhp）", "840 PS (약 829 bhp)", "840 PS (environ 829 bhp)", "840 PS (unos 829 bhp)"],
    "650 Nm": ["650 Nm", "650 Nm", "650 Nm", "650 Nm", "650 Nm", "650 Nm"],
    "Khoảng 2,5 giây": ["About 2.5 seconds", "約2.5秒", "约 2.5 秒", "약 2.5초", "Environ 2,5 secondes", "Unos 2,5 segundos"],
    "Trên 322 km/h": ["Over 322 km/h", "322 km/h超", "超过 322 公里/小时", "322 km/h 초과", "Plus de 322 km/h", "Más de 322 km/h"],
    "Khoảng 935 kg": ["About 935 kg", "約935 kg", "约 935 千克", "약 935kg", "Environ 935 kg", "Unos 935 kg"],
    "Tối đa khoảng 1.200 kg ở 150 mph": ["Up to about 1,200 kg at 150 mph", "150 mphで最大約1,200 kg", "时速 150 英里时最高约 1,200 千克", "150mph에서 최대 약 1,200kg", "Jusqu'à environ 1 200 kg à 150 mph", "Hasta unos 1.200 kg a 150 mph"],
    "25 chiếc · đã bán hết": ["25 units · sold out", "25台 · 完売", "25 辆 · 已售罄", "25대 · 판매 완료", "25 exemplaires · tous vendus", "25 unidades · agotadas"],
    "Thông số bản tiêu chuẩn": ["Standard model specifications", "標準モデルの仕様", "标准版参数", "기본 모델 제원", "Spécifications du modèle standard", "Especificaciones del modelo estándar"],
    "Động cơ": ["Engine", "エンジン", "发动机", "엔진", "Moteur", "Motor"],
    "Dung tích": ["Displacement", "排気量", "排量", "배기량", "Cylindrée", "Cilindrada"],
    "Trọng lượng": ["Weight", "重量", "重量", "중량", "Poids", "Peso"],
    "Lực ép khí động học": ["Downforce", "ダウンフォース", "下压力", "다운포스", "Appui aérodynamique", "Carga aerodinámica"],
    "Gia tốc ngang": ["Lateral acceleration", "横加速度", "横向加速度", "횡가속도", "Accélération latérale", "Aceleración lateral"],
    "Số lượng": ["Production", "生産台数", "产量", "생산 대수", "Production", "Unidades"],
    "Sử dụng": ["Use", "用途", "用途", "용도", "Utilisation", "Uso"],
    "Hệ thống hybrid": ["Hybrid system", "ハイブリッドシステム", "混合动力系统", "하이브리드 시스템", "Système hybride", "Sistema híbrido"],
    "Hộp số": ["Transmission", "トランスミッション", "变速箱", "변속기", "Transmission", "Transmisión"],
    "Hệ dẫn động": ["Drivetrain", "駆動方式", "驱动形式", "구동 방식", "Transmission", "Tracción"],
    "Mô-men xoắn": ["Torque", "トルク", "扭矩", "토크", "Couple", "Par"],
    "Lưu ý": ["Note", "備考", "备注", "참고", "Remarque", "Nota"],
    "Khối lượng khô": ["Dry weight", "乾燥重量", "干重", "건조 중량", "Poids à sec", "Peso en seco"],
    "Giá tham khảo": ["Reference price", "参考価格", "参考价格", "참고 가격", "Prix indicatif", "Precio orientativo"],
    "Mọi chi tiết đều có lý do": ["Every detail has a purpose", "すべての細部に理由がある", "每个细节皆有其意义", "모든 디테일에는 이유가 있습니다", "Chaque détail a sa raison d'être", "Cada detalle tiene un propósito"],
    "GHIM XE": ["PIN CAR", "お気に入りに追加", "收藏车型", "차량 저장", "ENREGISTRER", "GUARDAR AUTO"],
    "ĐÃ GHIM": ["PINNED", "登録済み", "已收藏", "저장됨", "ENREGISTRÉ", "GUARDADO"],
    "Ghim {name}": ["Pin {name}", "{name}をお気に入りに追加", "收藏{name}", "{name} 저장", "Enregistrer {name}", "Guardar {name}"],
    "Bỏ ghim {name}": ["Unpin {name}", "{name}をお気に入りから削除", "取消收藏{name}", "{name} 저장 해제", "Retirer {name}", "Quitar {name} de guardados"],
    "Những mẫu xe nổi bật": ["Featured models", "注目のモデル", "精选车型", "주요 모델", "Modèles en vedette", "Modelos destacados"],
    "Những xe bạn đã ghim": ["Your pinned cars", "お気に入りの車", "已收藏的车型", "저장한 차량", "Vos véhicules enregistrés", "Tus autos guardados"],
    "XE ĐANG LƯỚT QUA": ["CAR IN MOTION", "車が走行中", "车辆正在驶过", "차량이 지나가는 중", "VOITURE EN MOUVEMENT", "AUTO EN MOVIMIENTO"],
    "Không có xe được ghim": ["No cars pinned", "お気に入りの車はありません", "没有收藏车型", "저장한 차량이 없습니다", "Aucun véhicule enregistré", "No hay autos guardados"],
    "Điều hướng chính": ["Main navigation", "メインナビゲーション", "主导航", "주요 탐색", "Navigation principale", "Navegación principal"],
    "và": ["and", "と", "和", "및", "et", "y"],
    "Roadster giới hạn với thiết kế khí động học táo bạo và động cơ V12 hút khí tự nhiên.": [
        "A limited roadster with bold aerodynamic styling and a naturally aspirated V12.",
        "大胆な空力デザインと自然吸気V12を備えた限定ロードスターです。",
        "限量敞篷跑车，采用大胆的空气动力学设计并搭载自然吸气 V12 发动机。",
        "대담한 공기역학 디자인과 자연흡기 V12 엔진을 갖춘 한정판 로드스터입니다.",
        "Un roadster en série limitée au design aérodynamique audacieux et doté d'un V12 atmosphérique.",
        "Un roadster limitado con diseño aerodinámico atrevido y un V12 atmosférico."
    ],
    "Xem thông số 777 Hypercar": ["View 777 Hypercar specifications", "777 Hypercarの仕様を見る", "查看 777 Hypercar 参数", "777 Hypercar 제원 보기", "Voir les caractéristiques de la 777 Hypercar", "Ver datos del 777 Hypercar"],
    "Xem thông số Bugatti Tourbillon": ["View Bugatti Tourbillon specifications", "Bugatti Tourbillonの仕様を見る", "查看布加迪 Tourbillon 参数", "부가티 투르비용 제원 보기", "Voir les caractéristiques de la Bugatti Tourbillon", "Ver datos del Bugatti Tourbillon"],
    "Xem thông số Bugatti W16 Mistral": ["View Bugatti W16 Mistral specifications", "Bugatti W16 Mistralの仕様を見る", "查看布加迪 W16 Mistral 参数", "부가티 W16 미스트랄 제원 보기", "Voir les caractéristiques de la Bugatti W16 Mistral", "Ver datos del Bugatti W16 Mistral"],
    "Xem thông số Pagani Huayra Imola": ["View Pagani Huayra Imola specifications", "Pagani Huayra Imolaの仕様を見る", "查看帕加尼 Huayra Imola 参数", "파가니 와이라 이몰라 제원 보기", "Voir les caractéristiques de la Pagani Huayra Imola", "Ver datos del Pagani Huayra Imola"],
    "Xem thông số Lamborghini Aventador SVJ": ["View Lamborghini Aventador SVJ specifications", "Lamborghini Aventador SVJの仕様を見る", "查看兰博基尼 Aventador SVJ 参数", "람보르기니 아벤타도르 SVJ 제원 보기", "Voir les caractéristiques de la Lamborghini Aventador SVJ", "Ver datos del Lamborghini Aventador SVJ"],
    "Xem thông số Lamborghini Veneno Roadster": ["View Lamborghini Veneno Roadster specifications", "Lamborghini Veneno Roadsterの仕様を見る", "查看兰博基尼 Veneno Roadster 参数", "람보르기니 베네노 로드스터 제원 보기", "Voir les caractéristiques de la Lamborghini Veneno Roadster", "Ver datos del Lamborghini Veneno Roadster"],
    "Xem thông số McLaren Solus GT": ["View McLaren Solus GT specifications", "McLaren Solus GTの仕様を見る", "查看迈凯伦 Solus GT 参数", "맥라렌 솔러스 GT 제원 보기", "Voir les caractéristiques de la McLaren Solus GT", "Ver datos del McLaren Solus GT"],
    "777 Hypercar nhìn từ phía trước": ["777 Hypercar, front view", "777 Hypercarのフロントビュー", "777 Hypercar 正面图", "777 Hypercar 정면 모습", "777 Hypercar, vue de face", "777 Hypercar, vista frontal"],
    "Bugatti Tourbillon trên nền tối": ["Bugatti Tourbillon against a dark background", "暗い背景のBugatti Tourbillon", "深色背景下的布加迪 Tourbillon", "어두운 배경의 부가티 투르비용", "Bugatti Tourbillon sur fond sombre", "Bugatti Tourbillon sobre fondo oscuro"],
    "Bugatti W16 Mistral Sur Mesure nhìn từ phía trước": ["Bugatti W16 Mistral Sur Mesure, front view", "Bugatti W16 Mistral Sur Mesureのフロントビュー", "布加迪 W16 Mistral Sur Mesure 正面图", "부가티 W16 미스트랄 Sur Mesure 정면 모습", "Bugatti W16 Mistral Sur Mesure, vue de face", "Bugatti W16 Mistral Sur Mesure, vista frontal"],
    "Pagani Huayra Imola màu đen cam nhìn chéo phía trước": ["Pagani Huayra Imola in black and orange, front three-quarter view", "黒とオレンジのPagani Huayra Imola、斜め前方", "黑橙配色帕加尼 Huayra Imola 前侧视图", "블랙과 오렌지 색상의 파가니 와이라 이몰라 전면 사선 모습", "Pagani Huayra Imola noir et orange, vue avant trois-quarts", "Pagani Huayra Imola negra y naranja, vista frontal de tres cuartos"],
    "Lamborghini Aventador SVJ nhìn từ phía trước": ["Lamborghini Aventador SVJ, front view", "Lamborghini Aventador SVJのフロントビュー", "兰博基尼 Aventador SVJ 正面图", "람보르기니 아벤타도르 SVJ 정면 모습", "Lamborghini Aventador SVJ, vue de face", "Lamborghini Aventador SVJ, vista frontal"],
    "Lamborghini Veneno Roadster nhìn từ phía trước": ["Lamborghini Veneno Roadster, front view", "Lamborghini Veneno Roadsterのフロントビュー", "兰博基尼 Veneno Roadster 正面图", "람보르기니 베네노 로드스터 정면 모습", "Lamborghini Veneno Roadster, vue de face", "Lamborghini Veneno Roadster, vista frontal"],
    "McLaren Solus GT nhìn từ phía trước": ["McLaren Solus GT, front view", "McLaren Solus GTのフロントビュー", "迈凯伦 Solus GT 正面图", "맥라렌 솔러스 GT 정면 모습", "McLaren Solus GT, vue de face", "McLaren Solus GT, vista frontal"],
    "Không tải được ảnh góc xe: {source}": ["Could not load car view image: {source}", "車両アングル画像を読み込めません: {source}", "无法加载车辆视角图片：{source}", "차량 각도 이미지를 불러오지 못했습니다: {source}", "Impossible de charger l'image de l'angle : {source}", "No se pudo cargar la imagen del ángulo: {source}"],
    "Chọn góc nhìn của {name}": ["Choose a view of {name}", "{name}のビューを選択", "选择 {name} 的视角", "{name} 보기 선택", "Choisir un angle de vue de {name}", "Elige una vista de {name}"]
,
    "GÓC TRƯỚC": ["FRONT THREE-QUARTER", "フロント斜め", "前侧视角", "전면 사선", "TROIS-QUARTS AVANT", "TRES CUARTOS DELANTERO"],
    "GÓC SAU": ["REAR THREE-QUARTER", "リア斜め", "后侧视角", "후면 사선", "TROIS-QUARTS ARRIÈRE", "TRES CUARTOS TRASERO"],
    "CẬN ĐUÔI": ["REAR CLOSE-UP", "リアアップ", "车尾特写", "후면 클로즈업", "GROS PLAN ARRIÈRE", "PRIMER PLANO TRASERO"],
    "Apollo": ["Apollo", "Apollo", "Apollo", "Apollo", "Apollo", "Apollo"],
    "V8 TWIN-TURBO": ["V8 TWIN-TURBO", "V8ツインターボ", "V8 双涡轮", "V8 트윈 터보", "V8 BITURBO", "V8 BITURBO"],
    "V12 · TRACK-ONLY": ["V12 · TRACK-ONLY", "V12 · サーキット専用", "V12 · 赛道专用", "V12 · 트랙 전용", "V12 · PISTE UNIQUEMENT", "V12 · SOLO CIRCUITO"],
    "MCLAREN · V8 TWIN-TURBO": ["MCLAREN · V8 TWIN-TURBO", "MCLAREN · V8ツインターボ", "MCLAREN · V8 双涡轮", "MCLAREN · V8 트윈 터보", "MCLAREN · V8 BITURBO", "MCLAREN · V8 BITURBO"],
    "APOLLO · V12 TRACK-ONLY": ["APOLLO · V12 TRACK-ONLY", "APOLLO · サーキット専用V12", "APOLLO · 赛道专用 V12", "APOLLO · 트랙 전용 V12", "APOLLO · V12 DE PISTE", "APOLLO · V12 SOLO CIRCUITO"],
    "Nguồn chính thức: Apollo Automobil": ["Official source: Apollo Automobil", "公式情報: Apollo Automobil", "官方资料：Apollo Automobil", "공식 출처: Apollo Automobil", "Source officielle : Apollo Automobil", "Fuente oficial: Apollo Automobil"],
    "Xem thông số McLaren 720S": ["View McLaren 720S specifications", "McLaren 720Sの仕様を見る", "查看迈凯伦 720S 参数", "맥라렌 720S 제원 보기", "Voir les caractéristiques de la McLaren 720S", "Ver datos del McLaren 720S"],
    "Xem thông số Apollo EVO": ["View Apollo EVO specifications", "Apollo EVOの仕様を見る", "查看 Apollo EVO 参数", "Apollo EVO 제원 보기", "Voir les caractéristiques de l'Apollo EVO", "Ver datos del Apollo EVO"],
    "McLaren 720S nhìn từ phía trước với cửa mở": ["McLaren 720S, front view with doors open", "McLaren 720S、ドアを開けたフロントビュー", "迈凯伦 720S 正面图（车门开启）", "맥라렌 720S, 도어를 연 정면 모습", "McLaren 720S, vue de face portes ouvertes", "McLaren 720S, vista frontal con puertas abiertas"],
    "Apollo EVO nhìn chéo từ phía trước": ["Apollo EVO, front three-quarter view", "Apollo EVO、斜め前方", "Apollo EVO 前侧视角", "Apollo EVO, 전면 사선 모습", "Apollo EVO, vue avant trois-quarts", "Apollo EVO, vista frontal de tres cuartos"],
    "Giá ban đầu: từ khoảng £208.600": ["Original price: from about £208,600", "当初価格: 約 £208,600 から", "最初价格：约 £208,600 起", "초기 가격: 약 £208,600부터", "Prix initial : à partir d'environ 208 600 £", "Precio inicial: desde unos £208.600"],
    "Từ khoảng €3 triệu · giới hạn 10 chiếc": ["From about €3 million · limited to 10 units", "約300万ユーロから · 10台限定", "约 300 万欧元起 · 限量 10 辆", "약 300만 유로부터 · 10대 한정", "À partir d'environ 3 millions d'€ · limité à 10 exemplaires", "Desde unos 3 millones de € · limitado a 10 unidades"],
    "Siêu xe động cơ V8 tăng áp kép 4.0 lít, 720 mã lực, khung liền khối bằng sợi carbon.": ["A supercar with a 4.0-litre twin-turbo V8, 720 PS, and a carbon-fibre monocoque structure.", "4.0リッターV8ツインターボと720馬力を備え、カーボンファイバー製モノコックを採用したスーパーカーです。", "搭载 4.0 升双涡轮 V8 发动机，输出 720 马力，采用碳纤维单体壳结构。", "4.0리터 V8 트윈 터보 엔진과 720마력, 카본 파이버 모노코크 구조를 갖춘 슈퍼카입니다.", "Une supercar dotée d'un V8 biturbo de 4,0 litre de 720 ch et d'une monocoque en fibre de carbone.", "Un superdeportivo con motor V8 biturbo de 4,0 litros y 720 CV, con monocasco de fibra de carbono."],
    "Siêu xe đường đua dùng động cơ V12 hút khí tự nhiên 6.3 lít, 800 mã lực và khí động học chủ động.": ["A track-only supercar with a 6.3-litre naturally aspirated V12, 800 PS, and active aerodynamics.", "6.3リッター自然吸気V12と800馬力、アクティブエアロを備えたサーキット専用スーパーカーです。", "赛道专用超级跑车，搭载 6.3 升自然吸气 V12 发动机，输出 800 马力，配备主动空气动力学系统。", "6.3리터 자연흡기 V12 엔진과 800마력, 능동형 공기역학을 갖춘 트랙 전용 슈퍼카입니다.", "Une supercar réservée à la piste avec un V12 atmosphérique de 6,3 litres de 800 ch et une aérodynamique active.", "Un superdeportivo exclusivo para circuito con V12 atmosférico de 6,3 litros y 800 CV, con aerodinámica activa."],
    "McLaren 720S mở đầu thế hệ thứ hai của dòng Super Series với động cơ V8 4.0 lít tăng áp kép cho công suất 720 PS và mô-men xoắn 770 Nm. Xe dùng khung liền khối bằng sợi carbon Monocage II, hệ treo chủ động Proactive Chassis Control II và khí động học chủ động ở phía sau, giúp đạt tốc độ tối đa 341 km/h và tăng tốc 0–100 km/h trong khoảng 2,9 giây.": ["The McLaren 720S opened the second generation of the Super Series with a 4.0-litre twin-turbo V8 producing 720 PS and 770 Nm. It uses a carbon-fibre Monocage II structure, Proactive Chassis Control II active suspension, and active rear aerodynamics, reaching a top speed of 341 km/h and accelerating from 0–100 km/h in about 2.9 seconds.", "McLaren 720Sは4.0リッターV8ツインターボで720 PSと770 Nmを発生し、スーパーシリーズ第2世代の幕を開けました。カーボンファイバー製モノコックII、プロアクティブ・シャシー・コントロールII、アクティブリアエアロを採用し、最高速度341 km/h、0–100 km/h加速は約2.9秒です。", "McLaren 720S 以 4.0 升双涡轮 V8 发动机开启 Super Series 第二代，输出 720 PS 和 770 Nm。它采用碳纤维 Monocage II 结构、Proactive Chassis Control II 主动悬架和主动式尾部空气动力学设计，最高时速 341 公里，0–100 公里/小时加速约 2.9 秒。", "McLaren 720S는 4.0리터 V8 트윈 터보 엔진으로 720 PS와 770 Nm를 발휘하며 슈퍼 시리즈 2세대를 열었습니다. 카본 파이버 모노케이지 II, 프로액티브 섀시 컨트롤 II 능동 서스펜션, 능동형 리어 공기역학을 갖춰 최고 속도 341 km/h, 0–100 km/h 가속 약 2.9초를 기록합니다.", "La McLaren 720S a ouvert la deuxième génération de la Super Series avec un V8 biturbo de 4,0 litre développant 720 ch et 770 Nm. Elle utilise une structure Monocage II en fibre de carbone, une suspension active Proactive Chassis Control II et une aérodynamique arrière active, atteignant 341 km/h et 0 à 100 km/h en environ 2,9 secondes.", "El McLaren 720S inauguró la segunda generación de la Super Series con un V8 biturbo de 4,0 litros que entrega 720 PS y 770 Nm. Utiliza una estructura Monocage II de fibra de carbono, suspensión activa Proactive Chassis Control II y aerodinámica trasera activa, alcanzando 341 km/h y 0–100 km/h en unos 2,9 segundos."],
    "Giá ban đầu: từ khoảng £208.600 (chưa gồm thuế)": ["Original price: from about £208,600 (excluding taxes)", "当初価格: 約 £208,600 から（税別）", "最初价格：约 £208,600 起（不含税）", "초기 가격: 약 £208,600부터 (세금 별도)", "Prix initial : à partir d'environ 208 600 £ (hors taxes)", "Precio inicial: desde unos £208.600 (sin impuestos)"],
    "Giá công bố ban đầu tại Anh, chưa gồm thuế và phí": ["Original UK announced price, excluding taxes and fees", "英国での当初公表価格（税・手数料別）", "英国最初公布价格，不含税费", "영국 최초 공개 가격, 세금 및 수수료 별도", "Prix initial annoncé au Royaume-Uni, hors taxes et frais", "Precio inicial anunciado en el Reino Unido, sin impuestos ni tasas"],
    "KM/H · THÔNG SỐ CÔNG BỐ": ["KM/H · ANNOUNCED SPECIFICATION", "km/h · 公表仕様", "公里/小时 · 公布参数", "km/h · 공개 제원", "KM/H · SPÉCIFICATION ANNONCÉE", "KM/H · ESPECIFICACIÓN ANUNCIADA"],
    "V8 4.0L tăng áp kép": ["4.0L twin-turbo V8", "4.0L V8ツインターボ", "4.0 升 V8 双涡轮", "4.0L V8 트윈 터보", "V8 4,0 L biturbo", "V8 4,0 L biturbo"],
    "3.994 cc": ["3,994 cc", "3,994 cc", "3,994 cc", "3,994 cc", "3 994 cm³", "3.994 cc"],
    "720 PS tại 7.500 vòng/phút": ["720 PS at 7,500 rpm", "7,500 rpmで720 PS", "7,500 转/分时 720 PS", "7,500rpm에서 720 PS", "720 ch à 7 500 tr/min", "720 PS a 7.500 rpm"],
    "770 Nm tại 5.500 vòng/phút": ["770 Nm at 5,500 rpm", "5,500 rpmで770 Nm", "5,500 转/分时 770 Nm", "5,500rpm에서 770 Nm", "770 Nm à 5 500 tr/min", "770 Nm a 5.500 rpm"],
    "Khoảng 1.419 kg": ["About 1,419 kg", "約1,419 kg", "约 1,419 千克", "약 1,419kg", "Environ 1 419 kg", "Unos 1.419 kg"],
    "Monocage II bằng sợi carbon": ["Carbon-fibre Monocage II", "カーボンファイバー製Monocage II", "碳纤维 Monocage II", "카본 파이버 모노케이지 II", "Monocage II en fibre de carbone", "Monocage II de fibra de carbono"],
    "Theo đơn đặt hàng": ["Built to order", "受注生産", "按订单生产", "주문 생산", "Sur commande", "Bajo pedido"],
    "Khung xe": ["Chassis", "シャシー", "车身结构", "섀시", "Châssis", "Chasis"],
    "2,9 giây": ["2.9 seconds", "2.9秒", "2.9 秒", "2.9초", "2,9 secondes", "2,9 segundos"],
    "Apollo EVO là mẫu hypercar chỉ dành cho đường đua của Apollo Automobil, tiếp nối dòng Intensa Emozione. Xe dùng động cơ V12 hút khí tự nhiên 6.3 lít phát triển cùng HWA AG và Autotecnica Motori, sản sinh khoảng 800 mã lực, đi kèm hộp số tuần tự 6 cấp. Cánh gió sau chủ động vận hành bằng thủy lực, có thể tạo lực ép khí động học lên tới khoảng 1.350 kg; chỉ 10 chiếc được sản xuất theo yêu cầu riêng của từng khách hàng.": ["The Apollo EVO is Apollo Automobil's track-only hypercar, continuing the Intensa Emozione line. It uses a 6.3-litre naturally aspirated V12 developed with HWA AG and Autotecnica Motori, producing around 800 PS, paired with a six-speed sequential gearbox. Its hydraulically actuated active rear wing can generate up to about 1,350 kg of downforce; only 10 cars are built, each bespoke to its owner.", "Apollo EVOはApollo Automobilのサーキット専用ハイパーカーで、Intensa Emozioneの系譜を継ぐモデルです。HWA AGとAutotecnica Motoriと開発した6.3リッター自然吸気V12が約800 PSを発生し、6速シーケンシャルギアボックスと組み合わされます。油圧作動のアクティブリアウイングは最大約1,350 kgのダウンフォースを生み、生産は顧客ごとのオーダーメイドで10台のみです。", "Apollo EVO 是 Apollo Automobil 的赛道专用超级跑车，延续 Intensa Emozione 车系。它搭载与 HWA AG 和 Autotecnica Motori 共同开发的 6.3 升自然吸气 V12 发动机，输出约 800 马力，匹配 6 速序列式变速箱。液压驱动的主动式尾翼可产生最高约 1,350 千克下压力；该车仅生产 10 辆，每辆均按车主需求定制。", "Apollo EVO는 Apollo Automobil의 트랙 전용 하이퍼카로 인텐사 에모치오네 계보를 잇습니다. HWA AG, Autotecnica Motori와 개발한 6.3리터 자연흡기 V12 엔진이 약 800 PS를 발휘하며 6단 시퀀셜 변속기와 맞물립니다. 유압식 능동형 리어 윙은 최대 약 1,350 kg의 다운포스를 만들어내며, 차량은 고객별 맞춤 제작으로 단 10대만 생산됩니다.", "L'Apollo EVO est une hypercar réservée à la piste d'Apollo Automobil, dans la lignée de l'Intensa Emozione. Elle utilise un V12 atmosphérique de 6,3 litres développé avec HWA AG et Autotecnica Motori, d'environ 800 ch, associé à une boîte séquentielle à six rapports. Son aileron arrière actif à commande hydraulique peut générer jusqu'à environ 1 350 kg d'appui ; seuls 10 exemplaires sont produits, chacun personnalisé.", "El Apollo EVO es el hiperdeportivo exclusivo para circuito de Apollo Automobil, continuador de la línea Intensa Emozione. Utiliza un V12 atmosférico de 6,3 litros desarrollado con HWA AG y Autotecnica Motori, de unos 800 PS, asociado a una caja secuencial de seis velocidades. Su alerón trasero activo de accionamiento hidráulico genera hasta unos 1.350 kg de carga aerodinámica; solo se fabrican 10 unidades, cada una a medida."],
    "Từ khoảng €3 triệu (chưa gồm thuế)": ["From about €3 million (excluding taxes)", "約300万ユーロから（税別）", "约 300 万欧元起（不含税）", "약 300만 유로부터 (세금 별도)", "À partir d'environ 3 millions d'€ (hors taxes)", "Desde unos 3 millones de € (sin impuestos)"],
    "Giá công bố là mức khởi điểm, chưa gồm thuế và phí": ["The announced price is a starting figure, excluding taxes and fees", "公表価格は税・手数料別の開始価格です", "公布价格为起售价，不含税费", "공개 가격은 세금 및 수수료 별도의 시작 가격입니다", "Le prix annoncé est un prix de départ, hors taxes et frais", "El precio anunciado es una cifra inicial, sin impuestos ni tasas"],
    "800 PS tại 8.500 vòng/phút": ["800 PS at 8,500 rpm", "8,500 rpmで800 PS", "8,500 转/分时 800 PS", "8,500rpm에서 800 PS", "800 ch à 8 500 tr/min", "800 PS a 8.500 rpm"],
    "765 Nm": ["765 Nm", "765 Nm", "765 Nm", "765 Nm", "765 Nm", "765 Nm"],
    "Tuần tự 6 cấp": ["6-speed sequential", "6速シーケンシャル", "6 速序列式", "6단 시퀀셜", "Séquentielle 6 rapports", "Secuencial de 6 velocidades"],
    "2,7 giây": ["2.7 seconds", "2.7秒", "2.7 秒", "2.7초", "2,7 secondes", "2,7 segundos"],
    "335 km/h": ["335 km/h", "335 km/h", "335 公里/小时", "335 km/h", "335 km/h", "335 km/h"],
    "Khoảng 1.300 kg": ["About 1,300 kg", "約1,300 kg", "约 1,300 千克", "약 1,300kg", "Environ 1 300 kg", "Unos 1.300 kg"],
    "Tối đa khoảng 1.350 kg": ["Up to about 1,350 kg", "最大約1,350 kg", "最高约 1,350 千克", "최대 약 1,350kg", "Jusqu'à environ 1 350 kg", "Hasta unos 1.350 kg"],
    "Giới hạn 10 chiếc": ["Limited to 10 units", "10台限定", "限量 10 辆", "10대 한정", "Limité à 10 exemplaires", "Limitado a 10 unidades"],
    "Apollo EVO có giá khởi điểm khoảng €3 triệu (xấp xỉ 84,24 tỷ đồng), chưa gồm thuế.": ["The Apollo EVO starts at about €3 million (approx. VND 84.24 billion), excluding taxes.", "Apollo EVOの価格は約300万ユーロ（約84.24十億ドン）から（税別）。", "Apollo EVO 起售价约 300 万欧元（约 842.4 亿越南盾），不含税。", "Apollo EVO의 시작 가격은 약 300만 유로(약 842.4억 동)이며 세금은 별도입니다.", "L'Apollo EVO démarre à environ 3 millions d'€ (environ 84,24 milliards de dongs), hors taxes.", "El Apollo EVO parte de unos 3 millones de € (aprox. 84,24 mil millones de dongs), sin impuestos."],
    "720 PS": ["720 PS", "720 PS", "720 PS", "720 PS", "720 ch", "720 PS"],
    "341 km/h": ["341 km/h", "341 km/h", "341 公里/小时", "341 km/h", "341 km/h", "341 km/h"],
    "800 PS": ["800 PS", "800 PS", "800 PS", "800 PS", "800 ch", "800 PS"],
    "6.3L": ["6.3L", "6.3L", "6.3 升", "6.3L", "6,3 L", "6,3 L"],
    "Khoảng 800 PS tại 8.500 vòng/phút": ["About 800 PS at 8,500 rpm", "8,500 rpmで約800 PS", "8,500 转/分时约 800 PS", "8,500rpm에서 약 800 PS", "Environ 800 ch à 8 500 tr/min", "Unos 800 PS a 8.500 rpm"],
    "Xem thông số BMW M4 Competition": ["View BMW M4 Competition specifications", "BMW M4 Competitionの仕様を見る", "查看 BMW M4 Competition 参数", "BMW M4 Competition 제원 보기", "Voir les caractéristiques de la BMW M4 Competition", "Ver datos del BMW M4 Competition"],
    "Xem thông số Apollo Intensa Emozione": ["View Apollo Intensa Emozione specifications", "Apollo Intensa Emozioneの仕様を見る", "查看 Apollo Intensa Emozione 参数", "Apollo Intensa Emozione 제원 보기", "Voir les caractéristiques de l'Apollo Intensa Emozione", "Ver datos del Apollo Intensa Emozione"],
    "BMW M4 Competition nhìn từ phía trước": ["BMW M4 Competition, front view", "BMW M4 Competitionのフロントビュー", "BMW M4 Competition 正面图", "BMW M4 Competition, 정면 모습", "BMW M4 Competition, vue de face", "BMW M4 Competition, vista frontal"],
    "Apollo Intensa Emozione màu đỏ nhìn chéo từ phía trước": ["Apollo Intensa Emozione in red, front three-quarter view", "赤いApollo Intensa Emozione、斜め前方から", "红色 Apollo Intensa Emozione 前侧视角", "빨간색 Apollo Intensa Emozione, 전면 사선 모습", "Apollo Intensa Emozione rouge, vue avant trois-quarts", "Apollo Intensa Emozione rojo, vista frontal de tres cuartos"],
    "I6 TWIN-TURBO": ["I6 TWIN-TURBO", "I6ツインターボ", "I6 双涡轮", "I6 트윈 터보", "I6 BITURBO", "I6 BITURBO"],
    "V12 · 780 PS": ["V12 · 780 PS", "V12 · 780 PS", "V12 · 780 PS", "V12 · 780 PS", "V12 · 780 PS", "V12 · 780 PS"],
    "BMW · I6 TWIN-TURBO": ["BMW · I6 TWIN-TURBO", "BMW · I6ツインターボ", "BMW · I6 双涡轮", "BMW · I6 트윈 터보", "BMW · I6 BITURBO", "BMW · I6 BITURBO"],
    "APOLLO · V12 HÚT KHÍ TỰ NHIÊN": ["APOLLO · NATURALLY ASPIRATED V12", "APOLLO · 自然吸気V12", "APOLLO · 自然吸气 V12", "APOLLO · 자연흡기 V12", "APOLLO · V12 ATMOSPHÉRIQUE", "APOLLO · V12 ATMOSFÉRICO"],
    "Từ khoảng €104.700 tại Đức": ["From about €104,700 in Germany", "ドイツで約 €104,700 から", "德国起售价约 €104,700", "독일 기준 약 €104,700부터", "À partir d'environ 104 700 € en Allemagne", "Desde unos €104.700 en Alemania"],
    "Từ khoảng €2,3 triệu · giới hạn 10 chiếc": ["From about €2.3 million · limited to 10 units", "約230万ユーロから · 10台限定", "约 230 万欧元起 · 限量 10 辆", "약 230만 유로부터 · 10대 한정", "À partir d'environ 2,3 millions d'€ · limité à 10 exemplaires", "Desde unos 2,3 millones de € · limitado a 10 unidades"],
    "Coupé hiệu năng cao với động cơ 6 xy-lanh thẳng hàng tăng áp kép 3.0 lít, 510 mã lực.": ["A high-performance coupé with a 3.0-litre twin-turbo inline-six engine producing 510 PS.", "3.0リッター直列6気筒ツインターボエンジンが510 PSを発揮するハイパフォーマンスクーペ。", "搭载 3.0 升直列六缸双涡轮发动机、输出 510 马力的高性能双门轿跑。", "3.0리터 직렬 6기통 트윈 터보 엔진으로 510마력을 내는 고성능 쿠페입니다.", "Un coupé haute performance animé par un six-cylindres en ligne biturbo de 3,0 litre de 510 ch.", "Un coupé de alto rendimiento con motor de seis cilindros en línea biturbo de 3,0 litros y 510 CV."],
    "Siêu xe V12 hút khí tự nhiên 6.3 lít, 780 mã lực, thân carbon và lực ép khí động học hơn 1.350 kg.": ["A supercar with a 6.3-litre naturally aspirated V12, 780 PS, carbon bodywork, and more than 1,350 kg of downforce.", "6.3リッター自然吸気V12、780馬力、カーボンボディ、そして1,350 kg超のダウンフォースを備えたスーパーカーです。", "搭载 6.3 升自然吸气 V12 发动机、输出 780 马力、采用碳纤维车身，下压力超过 1,350 千克的超级跑车。", "6.3리터 자연흡기 V12와 780마력, 카본 바디, 1,350kg이 넘는 다운포스를 갖춘 슈퍼카입니다.", "Une supercar à moteur V12 atmosphérique de 6,3 litres de 780 ch, carrosserie en carbone et plus de 1 350 kg d'appui aérodynamique.", "Un superdeportivo con V12 atmosférico de 6,3 litros, 780 CV, carrocería de carbono y más de 1.350 kg de carga aerodinámica."],
    "BMW M4 Competition (G82) dùng động cơ S58 3.0 lít 6 xy-lanh thẳng hàng tăng áp kép, công suất 510 PS tại 6.250 vòng/phút và mô-men xoắn 650 Nm từ 2.750 đến 5.500 vòng/phút. Xe kết hợp hộp số tự động 8 cấp M Steptronic với Drivelogic, dẫn động cầu sau và vi sai chủ động M, tăng tốc 0–100 km/h trong 3,9 giây; tốc độ tối đa được giới hạn ở 250 km/h, hoặc 290 km/h khi trang bị gói M Driver's Package. Mui xe bằng sợi carbon là trang bị chuẩn, trọng lượng DIN khoảng 1.725 kg.": ["The BMW M4 Competition (G82) uses the S58 3.0-litre twin-turbo inline-six engine, producing 510 PS at 6,250 rpm and 650 Nm from 2,750 to 5,500 rpm. It pairs an 8-speed M Steptronic automatic transmission with Drivelogic, rear-wheel drive and an Active M Differential, accelerating from 0–100 km/h in 3.9 seconds; top speed is limited to 250 km/h, or 290 km/h with the M Driver's Package. A carbon-fibre roof is standard, and DIN weight is about 1,725 kg.", "BMW M4 Competition（G82）は、S58型3.0リッター直列6気筒ツインターボエンジンを搭載し、6,250 rpmで510 PS、2,750～5,500 rpmで650 Nmを発生します。Drivelogic付き8速MステップトロニックAT、後輪駆動、アクティブMディファレンシャルを組み合わせ、0–100 km/h加速は3.9秒。最高速度は250 km/hに制限され、Mドライバーズパッケージ装着時は290 km/hです。カーボンファイバー製ルーフは標準装備で、DIN重量は約1,725 kgです。", "BMW M4 Competition（G82）搭载 S58 3.0 升直列六缸双涡轮发动机，在 6,250 转/分时输出 510 马力，2,750–5,500 转/分时输出 650 牛·米。它匹配带 Drivelogic 的 8 速 M Steptronic 自动变速箱、后轮驱动和主动式 M 差速器，0–100 公里/小时加速 3.9 秒；最高时速限制为 250 公里/小时，选装 M Driver's Package 后可达 290 公里/小时。碳纤维车顶为标准配置，DIN 重量约 1,725 千克。", "BMW M4 Competition(G82)은 S58 3.0리터 직렬 6기통 트윈 터보 엔진을 사용해 6,250rpm에서 510 PS, 2,750~5,500rpm에서 650 Nm를 발휘합니다. Drivelogic이 포함된 8단 M 스텝트로닉 자동변속기, 후륜구동, 액티브 M 디퍼렌셜을 갖춰 0–100 km/h 가속 3.9초를 기록합니다. 최고 속도는 250 km/h로 제한되며 M 드라이버 패키지를 장착하면 290 km/h입니다. 카본 파이버 루프는 기본 장착이고 DIN 중량은 약 1,725kg입니다.", "La BMW M4 Competition (G82) utilise le six-cylindres en ligne biturbo S58 de 3,0 litre, développant 510 ch à 6 250 tr/min et 650 Nm de 2 750 à 5 500 tr/min. Elle associe une boîte automatique M Steptronic à 8 rapports avec Drivelogic, une propulsion arrière et un différentiel M actif, abattant le 0 à 100 km/h en 3,9 secondes ; la vitesse maximale est limitée à 250 km/h, ou 290 km/h avec le M Driver's Package. Le toit en fibre de carbone est de série et le poids DIN est d'environ 1 725 kg.", "El BMW M4 Competition (G82) utiliza el motor S58 de seis cilindros en línea biturbo de 3,0 litros, que entrega 510 CV a 6.250 rpm y 650 Nm entre 2.750 y 5.500 rpm. Combina una caja automática M Steptronic de 8 velocidades con Drivelogic, tracción trasera y diferencial M activo, acelerando de 0 a 100 km/h en 3,9 segundos; la velocidad máxima está limitada a 250 km/h, o 290 km/h con el M Driver's Package. El techo de fibra de carbono es de serie y el peso DIN es de unos 1.725 kg."],
    "Apollo Intensa Emozione (IE) ra mắt năm 2017 là siêu xe động cơ đặt giữa của Apollo Automobil, được hoàn thiện tại Đức bởi HWA AG và Manifattura Automobili Torino. Động cơ V12 hút khí tự nhiên 6.3 lít phát triển từ khối F140 của Ferrari, tinh chỉnh bởi Autotecnica Motori và HWA AG, sản sinh 780 PS tại 8.500 vòng/phút, 760 Nm tại 6.000 vòng/phút và vòng tua tối đa 9.000 vòng/phút. Xe dùng hộp số tuần tự Hewland 6 cấp với lẫy chuyển số điện - khí nén, khung liền khối carbon nặng khoảng 105 kg, trọng lượng khoảng 1.250 kg và tạo hơn 1.350 kg lực ép khí động học ở 300 km/h. Chỉ 10 chiếc được sản xuất.": ["Unveiled in 2017, the Apollo Intensa Emozione (IE) is Apollo Automobil's mid-engined supercar, completed in Germany by HWA AG and Manifattura Automobili Torino. Its 6.3-litre naturally aspirated V12 is derived from Ferrari's F140 engine and refined by Autotecnica Motori and HWA AG, producing 780 PS at 8,500 rpm, 760 Nm at 6,000 rpm and revving to 9,000 rpm. It uses a 6-speed Hewland sequential gearbox with electro-pneumatic paddle shift, a carbon monocoque weighing about 105 kg, a kerb weight of around 1,250 kg and generates more than 1,350 kg of downforce at 300 km/h. Only 10 units were built.", "2017年に発表されたApollo Intensa Emozione（IE）は、Apollo Automobilのミッドシップスーパーカーで、ドイツのHWA AGとManifattura Automobili Torinoによって仕上げられました。フェラーリF140をベースにAutotecnica MotoriとHWA AGがチューニングした6.3リッター自然吸気V12は、8,500 rpmで780 PS、6,000 rpmで760 Nmを発生し、9,000 rpmまで回ります。電空パドルシフト付き6速Hewlandシーケンシャルギアボックス、約105 kgのカーボンモノコック、約1,250 kgの車重を備え、300 km/hで1,350 kgを超えるダウンフォースを生みます。生産は10台のみです。", "Apollo Intensa Emozione（IE）于 2017 年发布，是 Apollo Automobil 的中置引擎超级跑车，由德国 HWA AG 与 Manifattura Automobili Torino 完成装配。其 6.3 升自然吸气 V12 发动机源自法拉利 F140，经 Autotecnica Motori 与 HWA AG 调校，在 8,500 转/分时输出 780 马力，6,000 转/分时输出 760 牛·米，最高转速可达 9,000 转/分。它配备带电子-气动换挡拨片的 6 速 Hewland 序列式变速箱、重约 105 千克的碳纤维单体壳，车重约 1,250 千克，在 300 公里/小时下可产生超过 1,350 千克的下压力。该车仅生产 10 辆。", "2017년에 공개된 Apollo Intensa Emozione(IE)은 Apollo Automobil의 미드십 슈퍼카로, 독일의 HWA AG와 Manifattura Automobili Torino가 완성했습니다. 페라리 F140을 기반으로 Autotecnica Motori와 HWA AG가 손본 6.3리터 자연흡기 V12 엔진은 8,500rpm에서 780 PS, 6,000rpm에서 760 Nm를 발휘하며 9,000rpm까지 회전합니다. 전자-공압 패들 시프트가 있는 6단 Hewland 시퀀셜 변속기, 약 105kg의 카본 모노코크, 약 1,250kg의 차량 중량을 갖추고 300 km/h에서 1,350kg이 넘는 다운포스를 만듭니다. 단 10대만 생산되었습니다.", "Dévoilée en 2017, l'Apollo Intensa Emozione (IE) est la supercar à moteur central d'Apollo Automobil, achevée en Allemagne par HWA AG et Manifattura Automobili Torino. Son V12 atmosphérique de 6,3 litres, dérivé du F140 de Ferrari et mis au point par Autotecnica Motori et HWA AG, développe 780 ch à 8 500 tr/min, 760 Nm à 6 000 tr/min et grimpe jusqu'à 9 000 tr/min. Elle utilise une boîte séquentielle Hewland à 6 rapports à palettes électro-pneumatiques, une monocoque en carbone d'environ 105 kg, un poids à vide d'environ 1 250 kg et génère plus de 1 350 kg d'appui à 300 km/h. Seuls 10 exemplaires ont été produits.", "Presentado en 2017, el Apollo Intensa Emozione (IE) es el superdeportivo de motor central de Apollo Automobil, terminado en Alemania por HWA AG y Manifattura Automobili Torino. Su V12 atmosférico de 6,3 litros, derivado del F140 de Ferrari y puesto a punto por Autotecnica Motori y HWA AG, entrega 780 CV a 8.500 rpm, 760 Nm a 6.000 rpm y gira hasta 9.000 rpm. Utiliza una caja secuencial Hewland de 6 velocidades con levas electroneumáticas, un monocasco de carbono de unos 105 kg, un peso de unos 1.250 kg y genera más de 1.350 kg de carga aerodinámica a 300 km/h. Solo se fabricaron 10 unidades."],
    "Nguồn chính thức: BMW M": ["Official source: BMW M", "公式情報: BMW M", "官方资料：BMW M", "공식 출처: BMW M", "Source officielle : BMW M", "Fuente oficial: BMW M"],
    "Từ khoảng €104.700 tại Đức (đã gồm VAT 19%)": ["From about €104,700 in Germany (incl. 19% VAT)", "ドイツで約 €104,700 から（VAT 19%込み）", "德国起售价约 €104,700（含 19% 增值税）", "독일 기준 약 €104,700부터 (VAT 19% 포함)", "À partir d'environ 104 700 € en Allemagne (TVA 19 % incluse)", "Desde unos €104.700 en Alemania (IVA del 19 % incluido)"],
    "Giá niêm yết tại Đức, đã gồm VAT 19%, chưa gồm phí trước bạ và lăn bánh": ["List price in Germany, including 19% VAT, excluding registration and on-the-road costs", "ドイツの表示価格（VAT 19%込み、登録費用・諸費用別）", "德国市场指导价，含 19% 增值税，不含上牌及上路费用", "독일 기준 정가, VAT 19% 포함, 등록 및 출고 비용 별도", "Prix catalogue en Allemagne, TVA 19 % incluse, hors frais d'immatriculation et de mise en circulation", "Precio de lista en Alemania, IVA del 19 % incluido, sin gastos de matriculación y puesta en circulación"],
    "Từ khoảng €2,3 triệu (chưa gồm thuế)": ["From about €2.3 million (excluding taxes)", "約230万ユーロから（税別）", "约 230 万欧元起（不含税）", "약 230만 유로부터 (세금 별도)", "À partir d'environ 2,3 millions d'€ (hors taxes)", "Desde unos 2,3 millones de € (sin impuestos)"],
    "Giá công bố khi ra mắt, chưa gồm thuế và phí": ["Launch price, excluding taxes and fees", "発表時の価格、税・手数料別", "发布时价格，不含税费", "출시 당시 가격, 세금 및 수수료 별도", "Prix annoncé au lancement, hors taxes et frais", "Precio anunciado en su lanzamiento, sin impuestos ni tasas"],
    "510 PS": ["510 PS", "510 PS", "510 PS", "510 PS", "510 ch", "510 PS"],
    "780 PS": ["780 PS", "780 PS", "780 PS", "780 PS", "780 ch", "780 PS"],
    "3,9 giây": ["3.9 seconds", "3.9秒", "3.9 秒", "3.9초", "3,9 secondes", "3,9 segundos"],
    "I6 3.0L tăng áp kép (S58)": ["3.0L twin-turbo I6 (S58)", "3.0L直列6気筒ツインターボ（S58）", "3.0 升直列六缸双涡轮（S58）", "3.0L 트윈 터보 I6 (S58)", "I6 3,0 L biturbo (S58)", "I6 biturbo de 3,0 L (S58)"],
    "2.993 cc": ["2,993 cc", "2,993 cc", "2,993 cc", "2,993 cc", "2 993 cm³", "2.993 cc"],
    "510 PS tại 6.250 vòng/phút": ["510 PS at 6,250 rpm", "6,250 rpmで510 PS", "6,250 转/分时 510 PS", "6,250rpm에서 510 PS", "510 ch à 6 250 tr/min", "510 PS a 6.250 rpm"],
    "650 Nm tại 2.750–5.500 vòng/phút": ["650 Nm at 2,750–5,500 rpm", "2,750–5,500 rpmで650 Nm", "2,750–5,500 转/分时 650 Nm", "2,750–5,500rpm에서 650 Nm", "650 Nm de 2 750 à 5 500 tr/min", "650 Nm de 2.750 a 5.500 rpm"],
    "Tự động 8 cấp M Steptronic": ["8-speed M Steptronic automatic", "8速MステップトロニックAT", "8 速 M Steptronic 自动变速箱", "8단 M 스텝트로닉 자동변속기", "Automatique M Steptronic 8 rapports", "Automática M Steptronic de 8 velocidades"],
    "250 km/h (290 km/h với gói M Driver's Package)": ["250 km/h (290 km/h with M Driver's Package)", "250 km/h（Mドライバーズパッケージで290 km/h）", "250 公里/小时（选装 M Driver's Package 为 290 公里/小时）", "250 km/h (M 드라이버 패키지 장착 시 290 km/h)", "250 km/h (290 km/h avec le M Driver's Package)", "250 km/h (290 km/h con el M Driver's Package)"],
    "Khoảng 1.725 kg (DIN)": ["About 1,725 kg (DIN)", "約1,725 kg（DIN）", "约 1,725 千克（DIN）", "약 1,725kg (DIN)", "Environ 1 725 kg (DIN)", "Unos 1.725 kg (DIN)"],
    "4.794 × 1.887 × 1.393 mm": ["4,794 × 1,887 × 1,393 mm", "4,794 × 1,887 × 1,393 mm", "4,794 × 1,887 × 1,393 毫米", "4,794 × 1,887 × 1,393 mm", "4 794 × 1 887 × 1 393 mm", "4.794 × 1.887 × 1.393 mm"],
    "Kích thước (D × R × C)": ["Dimensions (L × W × H)", "寸法（長さ×幅×高さ）", "尺寸（长 × 宽 × 高）", "크기 (길이 × 너비 × 높이)", "Dimensions (L × l × H)", "Dimensiones (L × A × H)"],
    "2.857 mm": ["2,857 mm", "2,857 mm", "2,857 毫米", "2,857 mm", "2 857 mm", "2.857 mm"],
    "Chiều dài cơ sở": ["Wheelbase", "ホイールベース", "轴距", "축거", "Empattement", "Distancia entre ejes"],
    "Sản xuất hàng loạt": ["Series production", "量産モデル", "量产车型", "양산 모델", "Production de série", "Producción en serie"],
    "780 PS tại 8.500 vòng/phút": ["780 PS at 8,500 rpm", "8,500 rpmで780 PS", "8,500 转/分时 780 PS", "8,500rpm에서 780 PS", "780 ch à 8 500 tr/min", "780 PS a 8.500 rpm"],
    "760 Nm tại 6.000 vòng/phút": ["760 Nm at 6,000 rpm", "6,000 rpmで760 Nm", "6,000 转/分时 760 Nm", "6,000rpm에서 760 Nm", "760 Nm à 6 000 tr/min", "760 Nm a 6.000 rpm"],
    "Tuần tự 6 cấp Hewland": ["Hewland 6-speed sequential", "Hewland 6速シーケンシャル", "Hewland 6 速序列式", "Hewland 6단 시퀀셜", "Séquentielle Hewland 6 rapports", "Hewland secuencial de 6 velocidades"],
    "Khoảng 1.250 kg": ["About 1,250 kg", "約1,250 kg", "约 1,250 千克", "약 1,250kg", "Environ 1 250 kg", "Unos 1.250 kg"],
    "Monocoque sợi carbon (khoảng 105 kg)": ["Carbon-fibre monocoque (about 105 kg)", "カーボンファイバー製モノコック（約105 kg）", "碳纤维单体壳（约 105 千克）", "카본 파이버 모노코크 (약 105kg)", "Monocoque en fibre de carbone (environ 105 kg)", "Monocasco de fibra de carbono (unos 105 kg)"],
    "Hơn 1.350 kg ở 300 km/h": ["More than 1,350 kg at 300 km/h", "300 km/hで1,350 kg超", "300 公里/小时下超过 1,350 千克", "300 km/h에서 1,350kg 이상", "Plus de 1 350 kg à 300 km/h", "Más de 1.350 kg a 300 km/h"],
    "GÓC TRÊN": ["TOP VIEW", "俯瞰", "俯视", "상단 뷰", "VUE DE DESSUS", "VISTA SUPERIOR"],
    "Apollo Intensa Emozione có giá công bố khi ra mắt khoảng €2,3 triệu (xấp xỉ 64,58 tỷ đồng), chưa gồm thuế.": ["The Apollo Intensa Emozione was announced at about €2.3 million (approx. VND 64.58 billion), excluding taxes.", "Apollo Intensa Emozioneの発表価格は約230万ユーロ（約64.58十億ドン）から（税別）。", "Apollo Intensa Emozione 发布价约 230 万欧元（约 645.8 亿越南盾），不含税。", "Apollo Intensa Emozione의 발표 가격은 약 230만 유로(약 645.8억 동)이며 세금은 별도입니다.", "L'Apollo Intensa Emozione a été annoncée à environ 2,3 millions d'€ (environ 64,58 milliards de dongs), hors taxes.", "El Apollo Intensa Emozione se anunció por unos 2,3 millones de € (aprox. 64,58 mil millones de dongs), sin impuestos."],
    "BMW M4 Competition có giá niêm yết tại Đức từ khoảng €104.700 (xấp xỉ 2,94 tỷ đồng), đã gồm VAT.": ["The BMW M4 Competition is listed in Germany from about €104,700 (approx. VND 2.94 billion), VAT included.", "BMW M4 Competitionのドイツ価格は約 €104,700（約29.4億ドン）から（VAT込み）。", "BMW M4 Competition 在德国起售价约 €104,700（约 29.4 亿越南盾），含增值税。", "BMW M4 Competition의 독일 정가는 약 €104,700(약 29.4억 동)부터이며 VAT가 포함됩니다.", "La BMW M4 Competition est affichée en Allemagne à partir d'environ 104 700 € (environ 2,94 milliards de dongs), TVA incluse.", "El BMW M4 Competition se ofrece en Alemania desde unos €104.700 (aprox. 2,94 mil millones de dongs), IVA incluido."],
    "Xem thông số Ferrari FXX-K Evo": ["View Ferrari FXX-K Evo specifications", "Ferrari FXX-K Evoの仕様を見る", "查看法拉利 FXX-K Evo 参数", "페라리 FXX-K Evo 제원 보기", "Voir les caractéristiques de la Ferrari FXX-K Evo", "Ver datos del Ferrari FXX-K Evo"],
    "Ferrari FXX-K Evo màu trắng nhìn chéo từ phía trước trên đường đua": ["White Ferrari FXX-K Evo, front three-quarter view on a racetrack", "白いFerrari FXX-K Evo、サーキットでの斜め前方からの眺め", "白色法拉利 FXX-K Evo，赛道上的前侧视角", "흰색 페라리 FXX-K Evo, 트랙에서의 전측면 모습", "Ferrari FXX-K Evo blanche, vue de trois quarts avant sur circuit", "Ferrari FXX-K Evo blanco, vista tres cuartos delantera en circuito"],
    "V12 · 1.050 CV": ["V12 · 1,050 CV", "V12 · 1,050 CV", "V12 · 1,050 CV", "V12 · 1,050 CV", "V12 · 1 050 ch", "V12 · 1.050 CV"],
    "FERRARI · V12 HY-KERS": ["FERRARI · V12 HY-KERS", "FERRARI · V12 HY-KERS", "FERRARI · V12 HY-KERS", "FERRARI · V12 HY-KERS", "FERRARI · V12 HY-KERS", "FERRARI · V12 HY-KERS"],
    "Siêu xe đường đua V12 1.050 mã lực của chương trình XX, lực ép khí động học tăng 23% so với FXX-K.": ["A 1,050 hp V12 track car from the XX programme, with 23% more downforce than the FXX-K.", "XXプログラムのための1,050馬力V12サーキットカー。FXX-Kより23%多くのダウンフォースを生みます。", "XX 项目中的 1,050 马力 V12 赛道车型，下压力比 FXX-K 提升 23%。", "XX 프로그램의 1,050마력 V12 트랙 카로, FXX-K보다 다운포스가 23% 증가했습니다.", "Une voiture de circuit V12 de 1 050 ch du programme XX, avec 23 % d'appui aérodynamique en plus que la FXX-K.", "Un coche de circuito V12 de 1.050 CV del programa XX, con un 23 % más de carga aerodinámica que el FXX-K."],
    "Nguồn chính thức: Ferrari Corse Clienti": ["Official source: Ferrari Corse Clienti", "公式情報: Ferrari Corse Clienti", "官方资料：法拉利 Corse Clienti", "공식 출처: 페라리 코르세 클리엔티", "Source officielle : Ferrari Corse Clienti", "Fuente oficial: Ferrari Corse Clienti"],
    "Chưa công bố chính thức": ["Not officially announced", "公式には未発表", "官方尚未公布", "공식적으로 미공개", "Non communiqué officiellement", "No anunciado oficialmente"],
    "V12 65° + hybrid HY-KERS": ["65° V12 + HY-KERS hybrid", "65度V12＋HY-KERSハイブリッド", "65 度 V12 + HY-KERS 混合动力", "65도 V12 + HY-KERS 하이브리드", "V12 à 65° + hybride HY-KERS", "V12 a 65° + híbrido HY-KERS"],
    "1.050 CV": ["1,050 CV", "1,050 CV", "1,050 CV", "1,050 CV", "1 050 ch", "1.050 CV"],
    "6.262 cc": ["6,262 cc", "6,262 cc", "6,262 cc", "6,262 cc", "6 262 cm³", "6.262 cc"],
    "900 Nm": ["900 Nm", "900 Nm", "900 Nm", "900 Nm", "900 Nm", "900 Nm"],
    "Ly hợp kép 7 cấp kiểu F1": ["7-speed F1-style dual-clutch", "F1タイプ7速デュアルクラッチ", "F1 风格 7 速双离合", "F1 방식 7단 듀얼 클러치", "Double embrayage 7 rapports type F1", "Doble embrague 7 velocidades tipo F1"],
    "640 kg ở 200 km/h (tăng 23% so với FXX-K)": ["640 kg at 200 km/h (23% more than the FXX-K)", "200 km/hで640 kg（FXX-K比23%増）", "200 公里/小时下 640 千克（比 FXX-K 提升 23%）", "200 km/h에서 640kg (FXX-K 대비 23% 증가)", "640 kg à 200 km/h (23 % de plus que la FXX-K)", "640 kg a 200 km/h (23 % más que el FXX-K)"],
    "2.665 mm": ["2,665 mm", "2,665 mm", "2,665 mm", "2,665 mm", "2 665 mm", "2.665 mm"],
    "1.116 mm": ["1,116 mm", "1,116 mm", "1,116 mm", "1,116 mm", "1 116 mm", "1.116 mm"],
    "285/650 R19 trước · 345/725 R20 sau": ["285/650 R19 front · 345/725 R20 rear", "フロント 285/650 R19・リヤ 345/725 R20", "前轮 285/650 R19 · 后轮 345/725 R20", "앞 285/650 R19 · 뒤 345/725 R20", "285/650 R19 avant · 345/725 R20 arrière", "285/650 R19 delante · 345/725 R20 detrás"],
    "Má phanh carbon-ceramic 398 × 223 × 36 mm trước · 380 × 253 × 34 mm sau": ["Carbon-ceramic discs 398 × 223 × 36 mm front · 380 × 253 × 34 mm rear", "カーボンセラミックディスク フロント 398 × 223 × 36 mm・リヤ 380 × 253 × 34 mm", "碳陶刹车盘 前 398 × 223 × 36 mm · 后 380 × 253 × 34 mm", "카본 세라믹 디스크 앞 398 × 223 × 36 mm · 뒤 380 × 253 × 34 mm", "Disques carbone-céramique 398 × 223 × 36 mm à l'avant · 380 × 253 × 34 mm à l'arrière", "Discos carbono-cerámicos 398 × 223 × 36 mm delante · 380 × 253 × 34 mm detrás"],
    "Khoảng 60 chiếc (FXX-K và FXX-K Evo)": ["About 60 cars (FXX-K and FXX-K Evo)", "約60台（FXX-KおよびFXX-K Evo）", "约 60 辆（FXX-K 与 FXX-K Evo）", "약 60대 (FXX-K 및 FXX-K Evo)", "Environ 60 exemplaires (FXX-K et FXX-K Evo)", "Unos 60 ejemplares (FXX-K y FXX-K Evo)"],
    "Chỉ dành cho đường đua (chương trình XX)": ["Track use only (XX programme)", "サーキット専用（XXプログラム）", "仅限赛道使用（XX 项目）", "트랙 전용 (XX 프로그램)", "Réservé à la piste (programme XX)", "Solo para circuito (programa XX)"],
    "Ferrari không công bố giá bán; xe chỉ dành cho chương trình XX của Corse Clienti": ["Ferrari does not publish a price; the car is reserved for Corse Clienti's XX programme", "Ferrariは価格を公表しておらず、本車はCorse ClientiのXXプログラム専用です", "法拉利未公布售价；该车仅供 Corse Clienti 的 XX 项目使用", "페라리 가격을 공개하지 않으며, 이 차량은 코르세 클리엔티 XX 프로그램 전용입니다", "Ferrari ne publie pas de prix ; la voiture est réservée au programme XX de Corse Clienti", "Ferrari no publica un precio; el coche está reservado al programa XX de Corse Clienti"],
    "350+": ["350+", "350+", "350+", "350+", "350+", "350+"],
    "Ferrari": ["Ferrari", "Ferrari", "法拉利", "페라리", "Ferrari", "Ferrari"],
    "Ferrari FXX-K Evo": ["Ferrari FXX-K Evo", "Ferrari FXX-K Evo", "法拉利 FXX-K Evo", "페라리 FXX-K Evo", "Ferrari FXX-K Evo", "Ferrari FXX-K Evo"],
    "Bugatti Divo": ["Bugatti Divo", "Bugatti Divo", "布加迪 Divo", "부가티 디보", "Bugatti Divo", "Bugatti Divo"],
    "Xem thông số Bugatti Divo": ["View Bugatti Divo specifications", "Bugatti Divoの仕様を見る", "查看布加迪 Divo 参数", "부가티 디보 제원 보기", "Voir les caractéristiques de la Bugatti Divo", "Ver datos del Bugatti Divo"],
    "Bugatti Divo màu hồng nhìn từ phía trước": ["Pink Bugatti Divo, front view", "ピンクのBugatti Divo、フロントビュー", "粉色布加迪 Divo 正面图", "분홍색 부가티 디보, 정면 모습", "Bugatti Divo rose, vue de face", "Bugatti Divo rosa, vista frontal"],
    "W16 QUAD-TURBO": ["W16 QUAD-TURBO", "W16クアッドターボ", "W16 四涡轮", "W16 쿼드 터보", "W16 QUADRI-TURBO", "W16 CUATRITURBO"],
    "BUGATTI · W16 QUAD-TURBO": ["BUGATTI · W16 QUAD-TURBO", "BUGATTI · W16クアッドターボ", "BUGATTI · W16 四涡轮", "BUGATTI · W16 쿼드 터보", "BUGATTI · W16 QUADRI-TURBO", "BUGATTI · W16 CUATRITURBO"],
    "Phiên bản giới hạn 40 chiếc với động cơ W16 1.500 mã lực, khí động học và hệ thống treo tinh chỉnh cho đường đua.": ["A limited run of 40 cars with a 1,500 PS W16, aerodynamics and suspension tuned for the track.", "1,500馬力のW16エンジンを搭載し、サーキット向けに空力とサスペンションを熟成した40台限定モデル。", "限量 40 辆，搭载 1,500 马力 W16 发动机，空气动力学与悬挂专为赛道调校。", "1,500마력 W16 엔진을 탑재하고 트랙을 위해 공기역학과 서스펜션을 다듬은 40대 한정 모델.", "Série limitée à 40 exemplaires dotée d'un W16 de 1 500 ch, d'une aérodynamique et de suspensions réglées pour la piste.", "Serie limitada a 40 unidades con un W16 de 1.500 CV, aerodinámica y suspensión puestas a punto para circuito."],
    "Nguồn chính thức: Bugatti Divo": ["Official source: Bugatti Divo", "公式情報: Bugatti Divo", "官方资料：布加迪 Divo", "공식 출처: 부가티 디보", "Source officielle : Bugatti Divo", "Fuente oficial: Bugatti Divo"],
    "KM/H · GIỚI HẠN ĐIỆN TỬ": ["KM/H · ELECTRONICALLY LIMITED", "km/h · 電子制御リミッター", "公里/小时 · 电子限速", "km/h · 전자 제한", "KM/H · LIMITÉE ÉLECTRONIQUEMENT", "KM/H · LIMITADA ELECTRÓNICAMENTE"],
    "1.500 PS": ["1,500 PS", "1,500 PS", "1,500 PS", "1,500 PS", "1 500 ch", "1.500 PS"],
    "2,4 giây": ["2.4 seconds", "2.4秒", "2.4 秒", "2.4초", "2,4 secondes", "2,4 segundos"],
    "380 km/h (giới hạn điện tử)": ["380 km/h (electronically limited)", "380 km/h（電子制御リミッター）", "380 公里/小时（电子限速）", "380 km/h (전자 제한)", "380 km/h (limitée électroniquement)", "380 km/h (limitada electrónicamente)"],
    "7.993 cc": ["7,993 cc", "7,993 cc", "7,993 cc", "7,993 cc", "7 993 cm³", "7.993 cc"],
    "1.500 PS tại 6.700 vòng/phút": ["1,500 PS at 6,700 rpm", "6,700 rpmで1,500 PS", "6,700 转/分时 1,500 PS", "6,700rpm에서 1,500 PS", "1 500 ch à 6 700 tr/min", "1.500 PS a 6.700 rpm"],
    "1.600 Nm tại 2.000–6.000 vòng/phút": ["1,600 Nm at 2,000–6,000 rpm", "2,000–6,000 rpmで1,600 Nm", "2,000–6,000 转/分时 1,600 Nm", "2,000–6,000rpm에서 1,600 Nm", "1 600 Nm de 2 000 à 6 000 tr/min", "1.600 Nm de 2.000 a 6.000 rpm"],
    "Khoảng 1.995 kg (DIN)": ["About 1,995 kg (DIN)", "約1,995 kg（DIN）", "约 1,995 千克（DIN）", "약 1,995kg (DIN)", "Environ 1 995 kg (DIN)", "Unos 1.995 kg (DIN)"],
    "4.641 × 2.018 × 1.212 mm": ["4,641 × 2,018 × 1,212 mm", "4,641 × 2,018 × 1,212 mm", "4,641 × 2,018 × 1,212 毫米", "4,641 × 2,018 × 1,212mm", "4 641 × 2 018 × 1 212 mm", "4.641 × 2.018 × 1.212 mm"],
    "2.711 mm": ["2,711 mm", "2,711 mm", "2,711 mm", "2,711 mm", "2 711 mm", "2.711 mm"],
    "456 kg (nhiều hơn 90 kg so với Chiron)": ["456 kg (90 kg more than the Chiron)", "456 kg（Chiron比90 kg増）", "456 千克（比 Chiron 多 90 千克）", "456kg (시론보다 90kg 증가)", "456 kg (90 kg de plus que la Chiron)", "456 kg (90 kg más que el Chiron)"],
    "1,6 g (chế độ Handling)": ["1.6 g (Handling mode)", "1.6 G（ハンドリングモード）", "1.6 g（Handling 模式）", "1.6g (핸들링 모드)", "1,6 g (mode Handling)", "1,6 g (modo Handling)"],
    "Đĩa 420 mm trước · 400 mm sau": ["420 mm discs front · 400 mm rear", "フロント 420 mm・リヤ 400 mmディスク", "前 420 mm · 后 400 mm 刹车盘", "앞 420mm · 뒤 400mm 디스크", "Disques 420 mm à l'avant · 400 mm à l'arrière", "Discos 420 mm delante · 400 mm detrás"],
    "285/30 R20 trước · 355/25 R21 sau": ["285/30 R20 front · 355/25 R21 rear", "フロント 285/30 R20・リヤ 355/25 R21", "前 285/30 R20 · 后 355/25 R21", "앞 285/30 R20 · 뒤 355/25 R21", "285/30 R20 avant · 355/25 R21 arrière", "285/30 R20 delante · 355/25 R21 detrás"],
    "Giới hạn 40 chiếc": ["Limited to 40 units", "40台限定", "限量 40 辆", "40대 한정", "Limité à 40 exemplaires", "Limitado a 40 unidades"],
    "Bugatti Divo có giá công bố ban đầu khoảng €5 triệu (xấp xỉ 140,4 tỷ đồng), chưa gồm thuế.": ["The Bugatti Divo was announced at about €5 million (approx. VND 140.4 billion), excluding taxes.", "Bugatti Divoの発表価格は約500万ユーロ（約140.4十億ドン）で、税別です。", "布加迪 Divo 公布价格约 500 万欧元（约 1,404 亿越南盾），不含税。", "부가티 디보의 발표 가격은 약 500만 유로(약 1,404억 동)이며 세금은 별도입니다.", "La Bugatti Divo a été annoncée à environ 5 millions d'€ (environ 140,4 milliards de dongs), hors taxes.", "El Bugatti Divo se anunció por unos 5 millones de € (aprox. 140,4 mil millones de dongs), sin impuestos."],
    "Ferrari FXX-K Evo chưa có giá công bố công khai để so khớp ngân sách.": ["The Ferrari FXX-K Evo has no publicly announced price to match against this budget.", "Ferrari FXX-K Evoは公開価格がないため、予算と照合できません。", "法拉利 FXX-K Evo 未公布公开价格，无法与预算进行匹配。", "페라리 FXX-K Evo는 공개된 가격이 없어 예산과 비교할 수 없습니다.", "La Ferrari FXX-K Evo n'a pas de prix public permettant de la comparer à ce budget.", "El Ferrari FXX-K Evo no tiene un precio público para compararlo con este presupuesto."],
    "Ferrari FXX-K Evo ra mắt cuối năm 2017 trong chương trình XX của Ferrari Corse Clienti, dành cho những chủ xe tham gia các ngày chạy trên đường đua do Ferrari tổ chức. Xe phát triển từ FXX-K với động cơ V12 65 độ 6.262 cc kết hợp hệ hybrid HY-KERS, đạt 1.050 mã lực và mô-men xoắn 900 Nm theo công bố của Ferrari. Gói nâng cấp Evo bổ sung cánh gió sau cố định, bộ chia gió trước và sàn xe mới, giúp tăng 23% lực ép khí động học so với FXX-K và 75% so với LaFerrari, đạt 640 kg ở 200 km/h. Xe không được thiết kế để chạy trên đường công cộng.": ["The Ferrari FXX-K Evo was unveiled in late 2017 under Ferrari Corse Clienti's XX programme, created for owners who take part in Ferrari-organised track days. It is developed from the FXX-K, with a 65-degree, 6,262 cc V12 combined with the HY-KERS hybrid system, producing 1,050 hp and 900 Nm of torque according to Ferrari. The Evo upgrade adds a fixed rear wing, a new front splitter and an updated underbody, raising downforce by 23% over the FXX-K and by 75% over the LaFerrari, for 640 kg at 200 km/h. The car was not designed for use on public roads.", "Ferrari FXX-K Evoは2017年末、Ferrari Corse ClientiのXXプログラム向けに発表されました。Ferrariが主催するサーキットデーに参加するオーナー向けのモデルです。FXX-Kをベースに、65度のV12 6,262 ccエンジンとハイブリッドシステムHY-KERSを組み合わせ、Ferrariの発表によると1,050馬力、900 Nmを発生します。Evoアップグレードでは固定式リヤウイング、新しいフロントスプリッター、床下構造を追加し、ダウンフォースはFXX-K比で23%、LaFerrari比で75%増加し、200 km/hで640 kgを生みます。公道走行を前提に設計された車ではありません。", "法拉利 FXX-K Evo 于 2017 年底在法拉利 Corse Clienti 的 XX 项目下发布，专为参加法拉利组织的赛道日活动的车主打造。它在 FXX-K 基础上开发，搭载 65 度夹角 6,262 cc V12 发动机并搭配 HY-KERS 混合动力系统，据法拉利公布可输出 1,050 马力和 900 牛·米扭矩。Evo 升级套件新增固定式尾翼、全新前分流器和底部空气动力学结构，使下压力比 FXX-K 提升 23%、比 LaFerrari 提升 75%，在 200 公里/小时下达到 640 千克。该车并非为公共道路行驶而设计。", "페라리 FXX-K Evo는 2017년 말 페라리 코르세 클리엔티의 XX 프로그램으로 공개되었으며, 페라리가 주최하는 트랙 데이에 참가하는 오너를 위해 만들어졌습니다. FXX-K를 기반으로 65도 V12 6,262cc 엔진과 HY-KERS 하이브리드 시스템을 결합해 페라리 발표 기준 1,050마력, 900Nm를 발휘합니다. Evo 업그레이드는 고정식 리어 윙, 새로운 프론트 스플리터, 개선된 언더바디를 추가해 다운포스를 FXX-K 대비 23%, 라페라리 대비 75% 높여 200 km/h에서 640kg을 생성합니다. 공도 주행을 위해 설계된 차량은 아닙니다.", "La Ferrari FXX-K Evo a été dévoilée fin 2017 dans le cadre du programme XX de Ferrari Corse Clienti, destiné aux propriétaires participant aux journées circuit organisées par Ferrari. Développée à partir de la FXX-K, elle associe un V12 de 65° de 6 262 cm³ au système hybride HY-KERS, pour 1 050 ch et 900 Nm de couple selon Ferrari. Le kit Evo ajoute un aileron arrière fixe, un nouveau séparateur avant et un fond plat retravaillé, portant l'appui aérodynamique à +23 % par rapport à la FXX-K et +75 % par rapport à la LaFerrari, soit 640 kg à 200 km/h. La voiture n'a pas été conçue pour circuler sur route ouverte.", "El Ferrari FXX-K Evo se presentó a finales de 2017 dentro del programa XX de Ferrari Corse Clienti, pensado para propietarios que participan en los track days organizados por Ferrari. Desarrollado a partir del FXX-K, combina un V12 de 65° y 6.262 cc con el sistema híbrido HY-KERS, con 1.050 CV y 900 Nm de par según Ferrari. El paquete Evo añade un alerón trasero fijo, un nuevo splitter delantero y un fondo revisado, elevando la carga aerodinámica un 23 % respecto al FXX-K y un 75 % respecto al LaFerrari, hasta 640 kg a 200 km/h. El coche no fue diseñado para circular por carretera abierta."],
    "Bugatti Divo là mẫu xe thân thể rời (coach-built) đầu tiên của Bugatti trong thế kỷ 21, ra mắt tháng 8 năm 2018 tại Pebble Beach và mang tên phi công Albert Divo, người từng ba lần vô địch Targa Florio cùng Bugatti. Trên nền tảng Chiron, Divo giữ nguyên động cơ W16 8.0 lít bốn bộ tăng áp 1.500 PS và hộp số ly hợp kép 7 cấp, dẫn động bốn bánh toàn thời gian, nhưng được thiết kế lại khí động học với cánh gió sau cố định, bộ chia gió trước mới và hệ thống treo cứng hơn, giúp tăng 90 kg lực ép so với Chiron. Bugatti chỉ sản xuất 40 chiếc với giá công bố ban đầu khoảng 5 triệu euro (chưa gồm thuế), toàn bộ đã bán hết.": ["The Bugatti Divo is Bugatti's first coach-built hyper sports car of the 21st century. Unveiled in August 2018 at Pebble Beach, it is named after Albert Divo, the French-Italian racing driver who won the Targa Florio three times with Bugatti. Based on the Chiron, the Divo keeps the 8.0-litre quad-turbo W16 producing 1,500 PS, the 7-speed dual-clutch gearbox and permanent all-wheel drive, but its aerodynamics were redesigned with a fixed rear wing, a new front splitter and stiffer suspension, adding 90 kg of downforce over the Chiron. Bugatti built only 40 cars at an announced price of about €5 million (before taxes), all of which sold out.", "Bugatti Divoは、21世紀におけるBugatti初のコーチビルト・ハイパースポーツカーです。2018年8月にペブルビーチで発表され、Bugattiでタルガ・フローリオを3度制したフランス系イタリア人ドライバー、アルベール・ディヴォにちなんで名付けられました。Chironをベースに、8.0リッター4ターボW16（1,500 PS）、7速デュアルクラッチ、フルタイム四輪駆動を維持しつつ、固定式リヤウイングや新しいフロントスプリッター、硬いサスペンションで空力を再設計し、Chiron比で90 kgのダウンフォース増を実現しています。生産は40台のみで、発表価格は約500万ユーロ（税別）、すべて完売しました。", "布加迪 Divo 是布加迪在 21 世纪推出的首款车身定制（coach-built）超级跑车。它于 2018 年 8 月在圆石滩首发，以曾与布加迪三度赢得塔加·弗洛里奥大赛的法意车手阿尔伯特·迪沃命名。Divo 基于 Chiron 打造，保留 8.0 升四涡轮 W16 发动机（1,500 马力）、7 速双离合变速箱和全时四轮驱动，但重新设计了空气动力学，配备固定式尾翼、全新前分流器和更硬的悬挂，下压力比 Chiron 增加 90 千克。布加迪仅生产 40 辆，公布起始价约 500 万欧元（不含税），现已全部售罄。", "부가티 디보는 21세기 부가티 최초의 코치빌트 하이퍼 스포츠카입니다. 2018년 8월 페블 비치에서 공개되었으며, 부가티와 탈가 플로리오에서 세 차례 우승한 프랑스계 이탈리아 드라이버 알베르 디보의 이름을 따 명명되었습니다. 시론을 기반으로 8.0리터 쿼드 터보 W16(1,500PS), 7단 듀얼 클러치 변속기, 상시 사륜구동을 유지하면서 고정식 리어 윙, 새로운 프론트 스플리터, 더 단단한 서스펜션으로 공기역학을 재설계해 시론보다 다운포스를 90kg 높였습니다. 부가티는 40대만 생산했으며 발표 가격은 약 500만 유로(세금 별도)로 전량 판매되었습니다.", "La Bugatti Divo est la première hyper sportive coach-built de Bugatti au XXIe siècle. Dévoilée en août 2018 à Pebble Beach, elle rend hommage à Albert Divo, pilote franco-italien triple vainqueur de la Targa Florio avec Bugatti. Basée sur la Chiron, la Divo conserve le W16 de 8,0 litres à quatre turbos de 1 500 ch, la boîte double embrayage à 7 rapports et la transmission intégrale permanente, mais son aérodynamique a été repensée avec un aileron arrière fixe, un nouveau séparateur avant et des suspensions plus fermes, ajoutant 90 kg d'appui par rapport à la Chiron. Bugatti n'en a produit que 40 exemplaires, annoncés à environ 5 millions d'euros (hors taxes), tous vendus.", "El Bugatti Divo es el primer hiperdeportivo coach-built de Bugatti en el siglo XXI. Presentado en agosto de 2018 en Pebble Beach, rinde homenaje a Albert Divo, piloto francoitaliano que ganó tres veces la Targa Florio con Bugatti. Basado en el Chiron, el Divo conserva el W16 de 8,0 litros con cuatro turbos y 1.500 CV, la caja de doble embrague de 7 velocidades y la tracción total permanente, pero rediseña su aerodinámica con un alerón trasero fijo, un nuevo splitter delantero y una suspensión más firme, añadiendo 90 kg de carga aerodinámica respecto al Chiron. Bugatti solo fabricó 40 unidades a un precio anunciado de unos 5 millones de euros (sin impuestos), todas vendidas."],
    "Bộ ảnh Ferrari FXX-K Evo và Bugatti Divo do người dùng gửi là ảnh chụp màn hình từ trò chơi điện tử (Forza Horizon), mang tính minh họa.": ["The Ferrari FXX-K Evo and Bugatti Divo galleries were supplied by the user as video-game screenshots (Forza Horizon) and are illustrative only.", "Ferrari FXX-K EvoとBugatti Divoの画像は、ユーザー提供のゲーム画面（Forza Horizon）のスクリーンショットで、イメージ用です。", "法拉利 FXX-K Evo 与布加迪 Divo 的图集由用户提供，为电子游戏（Forza Horizon）截图，仅作示意。", "페라리 FXX-K Evo와 부가티 디보 갤러리는 사용자가 보낸 비디오 게임(Forza Horizon) 스크린샷으로, 예시용입니다.", "Les galeries Ferrari FXX-K Evo et Bugatti Divo ont été fournies par l'utilisateur sous forme de captures de jeu vidéo (Forza Horizon), à titre illustratif.", "Las galerías del Ferrari FXX-K Evo y Bugatti Divo fueron facilitadas por el usuario como capturas de videojuego (Forza Horizon), solo a modo ilustrativo."],
    "Chiều cao": ["Height", "全高", "高度", "높이", "Hauteur", "Altura"],
    "Lốp": ["Tyres", "タイヤ", "轮胎", "타이어", "Pneus", "Neumáticos"],
    "Phanh": ["Brakes", "ブレーキ", "刹车", "브레이크", "Freins", "Frenos"],
    "FXX-K Evo": ["FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo"],
    "Divo": ["Divo", "Divo", "Divo", "Divo", "Divo", "Divo"],
    "380": ["380", "380", "380", "380", "380", "380"],
};

var banDichDacThu = {
    en: "en-US",
    ja: "ja-JP",
    zh: "zh-CN",
    ko: "ko-KR",
    fr: "fr-FR",
    es: "es-ES",
    vi: "vi-VN"
};
var ngonNguLuu = "apexMotorsLanguage";
var nutChonNgonNgu = document.getElementById("chon-ngon-ngu");
var vanBanGoc = [];
var thuocTinhGoc = [];
var tieuDeGoc = document.title;
var moTaGoc = document.querySelector('meta[name="description"]');
var moTaTrangGoc = moTaGoc ? moTaGoc.content : "";

function layBanDich(vanBan, giaTri) {
    var dong = banDich[vanBan];
    var ketQua = dong && ngonNguHienTai !== "vi"
        ? dong[viTriBanDich[ngonNguHienTai]]
        : vanBan;

    if (giaTri) {
        Object.keys(giaTri).forEach(function (khoa) {
            ketQua = ketQua.replace(new RegExp("\\{" + khoa + "\\}", "g"), giaTri[khoa]);
        });
    }

    return ketQua;
}

function layVanBanDaDich(nguon) {
    var vanBan = nguon.trim();
    if (!vanBan) {
        return nguon;
    }

    var ketQua = layBanDich(vanBan);
    if (ketQua === vanBan) {
        return nguon;
    }

    var dau = nguon.indexOf(vanBan);
    return nguon.slice(0, dau) + ketQua + nguon.slice(dau + vanBan.length);
}

function thuThapNoiDungGoc() {
    var boLoc = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var nutVanBan;
    while ((nutVanBan = boLoc.nextNode())) {
        if (nutVanBan.parentElement.closest("script, style")) {
            continue;
        }
        vanBanGoc.push({ nut: nutVanBan, vanBan: nutVanBan.nodeValue });
    }

    document.querySelectorAll("[aria-label], [alt], [placeholder], [title]").forEach(function (phanTu) {
        ["aria-label", "alt", "placeholder", "title"].forEach(function (tenThuocTinh) {
            if (phanTu.hasAttribute(tenThuocTinh)) {
                thuocTinhGoc.push({
                    phanTu: phanTu,
                    ten: tenThuocTinh,
                    giaTri: phanTu.getAttribute(tenThuocTinh)
                });
            }
        });
    });
}

function apDungNgonNgu(ma) {
    if (!Object.prototype.hasOwnProperty.call(maNgonNgu, ma)) {
        console.error("Unsupported APEX Motors language:", ma);
        return;
    }

    ngonNguHienTai = ma;
    document.documentElement.lang = maNgonNgu[ma];
    document.title = layVanBanDaDich(tieuDeGoc);
    if (moTaGoc) {
        moTaGoc.content = layVanBanDaDich(moTaTrangGoc);
    }

    vanBanGoc.forEach(function (muc) {
        if (muc.nut.isConnected) {
            muc.nut.nodeValue = layVanBanDaDich(muc.vanBan);
        }
    });
    thuocTinhGoc.forEach(function (muc) {
        if (muc.phanTu.isConnected) {
            muc.phanTu.setAttribute(muc.ten, layVanBanDaDich(muc.giaTri));
        }
    });

    if (nutChonNgonNgu) {
        nutChonNgonNgu.value = ma;
    }

    document.dispatchEvent(new CustomEvent("apexLanguageChanged", {
        detail: { language: ma }
    }));
}

function doiNgonNgu(ma) {
    if (!Object.prototype.hasOwnProperty.call(maNgonNgu, ma)) {
        console.error("Unsupported APEX Motors language:", ma);
        return;
    }

    try {
        localStorage.setItem(ngonNguLuu, ma);
    } catch (error) {
        console.error("Could not save the selected APEX Motors language.", error);
    }
    apDungNgonNgu(ma);
}

thuThapNoiDungGoc();

var ngonNguDaLuu = "vi";
try {
    var ngonNguDaChon = localStorage.getItem(ngonNguLuu);
    if (ngonNguDaChon && Object.prototype.hasOwnProperty.call(maNgonNgu, ngonNguDaChon)) {
        ngonNguDaLuu = ngonNguDaChon;
    }
} catch (error) {
    console.error("Could not load the saved APEX Motors language.", error);
}

if (nutChonNgonNgu) {
    nutChonNgonNgu.addEventListener("change", function () {
        doiNgonNgu(nutChonNgonNgu.value);
    });
}

window.apexTranslate = layBanDich;
window.apexSetLanguage = doiNgonNgu;
window.apexGetLanguage = function () {
    return ngonNguHienTai;
};

apDungNgonNgu(ngonNguDaLuu);
