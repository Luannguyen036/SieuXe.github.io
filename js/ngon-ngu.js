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
    "Đây là trang giới thiệu thông tin và hình ảnh siêu xe, không phải cửa hàng bán xe. Chọn một mẫu để xem thông số; mở trang sản phẩm để khám phá toàn bộ 17 mẫu xe.": ["This site showcases supercars; it is not a car dealership. Select a model to view its specifications, or visit the models page to explore all 17 models.", "このサイトはスーパーカーの紹介サイトであり、販売店ではありません。車を選ぶと仕様を確認でき、モデル一覧では全17台をご覧いただけます。", "本网站用于介绍超级跑车，并非汽车经销商。选择车型可查看参数，也可前往车型页面浏览全部 17 款车。", "이 사이트는 슈퍼카 소개 페이지이며 판매점이 아닙니다. 차량을 선택해 제원을 확인하거나 모델 페이지에서 전체 17대를 둘러보세요.", "Ce site présente des supercars et ne vend pas de véhicules. Sélectionnez un modèle pour voir ses caractéristiques ou consultez la page des modèles pour découvrir les 17 modèles.", "Este sitio presenta superdeportivos; no es un concesionario. Selecciona un modelo para ver sus datos o visita la página de modelos para explorar los 17 modelos."],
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
    "CORVETTE · C8": ["CORVETTE · C8", "コルベット · C8", "科尔维特 · C8", "코르벳 · C8", "CORVETTE · C8", "CORVETTE · C8"],
    "CHEVROLET · CORVETTE": ["CHEVROLET · CORVETTE", "シボレー · コルベット", "雪佛兰 · 科尔维特", "쉐보레 · 코르벳", "CHEVROLET · CORVETTE", "CHEVROLET · CORVETTE"],
    "MERCEDES-AMG · V8 BITURBO": ["MERCEDES-AMG · V8 BITURBO", "メルセデスAMG · V8ビターボ", "梅赛德斯-AMG · V8 双涡轮", "메르세데스-AMG · V8 바이터보", "MERCEDES-AMG · V8 BITURBO", "MERCEDES-AMG · V8 BITURBO"],
    "LAMBORGHINI · V10": ["LAMBORGHINI · V10", "ランボルギーニ · V10", "兰博基尼 · V10", "람보르기니 · V10", "LAMBORGHINI · V10", "LAMBORGHINI · V10"],
    "AMG GT BLACK SERIES": ["AMG GT BLACK SERIES", "AMG GT ブラックシリーズ", "AMG GT Black Series", "AMG GT 블랙 시리즈", "AMG GT BLACK SERIES", "AMG GT BLACK SERIES"],
    "V10 · TRACK-FOCUSED": ["V10 · TRACK-FOCUSED", "V10 · サーキット重視", "V10 · 赛道取向", "V10 · 트랙 중심", "V10 · ORIENTÉ CIRCUIT", "V10 · ENFOCADO A CIRCUITO"],
    "Thông số cần xác nhận phiên bản": ["Specifications need model confirmation", "仕様はモデル確認が必要です", "参数需确认具体车型", "세부 모델 확인이 필요합니다", "Caractéristiques à confirmer", "Hay que confirmar la versión"],
    "Thông số tham khảo": ["Reference specifications", "参考仕様", "参考参数", "참고 제원", "Caractéristiques indicatives", "Especificaciones orientativas"],
    "Corvette động cơ đặt giữa với ngoại hình đường đua; phiên bản nhận diện sơ bộ từ ảnh người dùng gửi.": ["Mid-engine Corvette with track-inspired styling; model variant tentatively identified from the user's photos.", "ミッドシップのコルベット。ユーザー提供画像から車種を暫定的に判別しています。", "中置发动机 Corvette，采用赛道风格外观；车型根据用户图片初步识别。", "미드십 Corvette로, 사용자가 제공한 사진을 바탕으로 모델을 잠정 식별했습니다.", "Corvette à moteur central au style piste ; version identifiée provisoirement à partir des photos fournies.", "Corvette de motor central con estilo de circuito; versión identificada provisionalmente a partir de las fotos."],
    "Phiên bản AMG GT thiên về đường đua, nổi bật với cánh gió lớn và thân xe khí động học.": ["Track-focused AMG GT, distinguished by its large wing and aerodynamic bodywork.", "大型ウイングと空力ボディを備えた、サーキット志向のAMG GTです。", "这款 AMG GT 面向赛道，配有大型尾翼和空气动力学车身。", "대형 윙과 공기역학 차체를 갖춘 트랙 중심 AMG GT입니다.", "AMG GT orientée piste, avec grand aileron et carrosserie aérodynamique.", "AMG GT enfocada a circuito, con gran alerón y carrocería aerodinámica."],
    "Bản Huracán tập trung cho đường đua với cánh gió lớn và thiết kế khí động học.": ["Track-focused Huracán with a large rear wing and aerodynamic design.", "大型リヤウイングと空力設計を備えた、サーキット志向のウラカンです。", "这款 Huracán 面向赛道，配有大型尾翼和空气动力学设计。", "대형 리어 윙과 공기역학 설계를 갖춘 트랙 중심 Huracán입니다.", "Huracán orientée piste, avec grand aileron arrière et conception aérodynamique.", "Huracán enfocada a circuito, con gran alerón trasero y diseño aerodinámico."],
    "Aventador SVJ · Đen xanh": ["Aventador SVJ · Black and Blue", "アヴェンタドール SVJ · ブラック／ブルー", "Aventador SVJ · 黑蓝", "아벤타도르 SVJ · 블랙/블루", "Aventador SVJ · Noir et bleu", "Aventador SVJ · Negro y azul"],
    "MỐC KHÍ ĐỘNG HỌC": ["AERODYNAMIC REFERENCE", "空力性能の目安", "空气动力学参考值", "공기역학 참고 지표", "REPÈRE AÉRODYNAMIQUE", "REFERENCIA AERODINÁMICA"],
    "LỰC ÉP 2.100 KG": ["2,100 KG OF DOWNFORCE", "ダウンフォース 2,100 KG", "下压力 2,100 千克", "다운포스 2,100kg", "2 100 KG D'APPUI", "2.100 KG DE CARGA AERODINÁMICA"],
    "SPEED KEY": ["WITH SPEED KEY", "スピードキー使用時", "使用 Speed Key 时", "스피드 키 사용 시", "AVEC SPEED KEY", "CON SPEED KEY"],
    "BẢN TIÊU CHUẨN": ["STANDARD VERSION", "標準仕様", "标准版本", "표준 사양", "VERSION STANDARD", "VERSIÓN ESTÁNDAR"],
    "THÔNG SỐ CÔNG BỐ": ["PUBLISHED SPECIFICATIONS", "公表仕様", "公布参数", "공개 제원", "DONNÉES PUBLIÉES", "DATOS PUBLICADOS"],
    "GIỚI HẠN ĐIỆN TỬ": ["ELECTRONICALLY LIMITED", "電子制限", "电子限速", "전자 제한", "LIMITATION ÉLECTRONIQUE", "LIMITADO ELECTRÓNICAMENTE"],
    "THAM KHẢO · ZR1": ["ZR1 REFERENCE", "ZR1参考値", "ZR1参考数据", "ZR1 참고값", "RÉFÉRENCE ZR1", "REFERENCIA ZR1"],
    "THAM KHẢO · STO": ["STO REFERENCE", "STO参考値", "STO参考数据", "STO 참고값", "RÉFÉRENCE STO", "REFERENCIA STO"],
    "Corvette C8 ZR1 · Đen": ["Corvette C8 ZR1 · Black", "コルベット C8 ZR1 · ブラック", "科尔维特 C8 ZR1 · 黑色", "코르벳 C8 ZR1 · 블랙", "Corvette C8 ZR1 · Noir", "Corvette C8 ZR1 · Negro"],
    "AMG GT Black Series · Đen trắng": ["AMG GT Black Series · Black and White", "AMG GT ブラックシリーズ · ブラック／ホワイト", "AMG GT Black Series · 黑白", "AMG GT 블랙 시리즈 · 블랙/화이트", "AMG GT Black Series · Noir et blanc", "AMG GT Black Series · Blanco y negro"],
    "Aventador SVJ · Đen xanh": ["Aventador SVJ · Black and Blue", "アヴェンタドール SVJ · ブラック／ブルー", "Aventador SVJ · 黑蓝", "아벤타도르 SVJ · 블랙/블루", "Aventador SVJ · Noir et bleu", "Aventador SVJ · Negro y azul"],
    "Corvette C8 ZR1": ["Corvette C8 ZR1", "コルベット C8 ZR1", "科尔维特 C8 ZR1", "코르벳 C8 ZR1", "Corvette C8 ZR1", "Corvette C8 ZR1"],
    "AMG GT Black Series": ["AMG GT Black Series", "AMG GT ブラックシリーズ", "AMG GT Black Series", "AMG GT 블랙 시리즈", "AMG GT Black Series", "AMG GT Black Series"],
    "XEM TOÀN BỘ 19 MẪU XE": ["EXPLORE ALL 19 MODELS", "全19モデルを見る", "查看全部 19 款车型", "전체 19개 모델 보기", "DÉCOUVRIR LES 19 MODÈLES", "VER LOS 19 MODELOS"],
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
    "Bộ ảnh McLaren 720S màu trắng, được thêm riêng theo yêu cầu; thông số dùng chung với bản 720S tiêu chuẩn.": [
        "A set of images of a white McLaren 720S, added separately at the user's request; it shares the standard 720S specifications.",
        "ユーザーの依頼により個別に追加された白いMcLaren 720Sの画像セットです。仕様は標準の720Sと共通です。",
        "应用户要求单独添加的白色 McLaren 720S 图片集；其参数与标准版 720S 相同。",
        "사용자 요청으로 별도로 추가한 흰색 McLaren 720S 이미지 모음이며, 제원은 기본 720S와 동일합니다.",
        "Un ensemble d'images d'une McLaren 720S blanche, ajouté séparément à la demande de l'utilisateur ; ses caractéristiques sont celles de la 720S standard.",
        "Un conjunto de imágenes de un McLaren 720S blanco, añadido por separado a petición del usuario; comparte las especificaciones del 720S estándar."
    ],
    "Bộ ảnh Aventador SVJ màu đen xanh, được thêm riêng theo yêu cầu bên cạnh mục xe hiện có.": [
        "A set of images of a black-and-blue Aventador SVJ, added separately at the user's request alongside the existing car entry.",
        "既存の車両項目に加え、ユーザーの依頼により個別に追加された黒と青のAventador SVJの画像セットです。",
        "应用户要求，在现有车型条目旁单独添加的黑蓝配色 Aventador SVJ 图片集。",
        "기존 차량 항목과 함께 사용자 요청으로 별도 추가한 검정·파랑 Aventador SVJ 이미지 모음입니다.",
        "Un ensemble d'images d'une Aventador SVJ noire et bleue, ajouté séparément à la demande de l'utilisateur à côté de la fiche existante.",
        "Un conjunto de imágenes de un Aventador SVJ negro y azul, añadido por separado a petición del usuario junto a la ficha existente."
    ],
    "Ảnh màn chào, bộ ảnh Chevrolet Corvette, McLaren 765LT, Lamborghini Aventador SVJ đen xanh, Mercedes-AMG GT Black Series đen trắng và Lamborghini Revuelto, cùng ảnh các mẫu Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail và La Rose Noire Droptail do người dùng cung cấp. Các ảnh xe còn lại là tư liệu minh họa trong dự án; hãy xác minh quyền sử dụng và bổ sung đúng tác giả trước khi công khai website.": ["Ảnh màn chào, bộ ảnh Chevrolet Corvette, McLaren 765LT, Lamborghini Aventador SVJ đen xanh, Mercedes-AMG GT Black Series đen trắng và Lamborghini Revuelto, cùng ảnh các mẫu Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail, and La Rose Noire Droptail, were provided by the user. The remaining car images are illustrative materials for this project; verify usage rights and add the correct creator credits before making the website public.", "ウェルカム画面の画像、およびChevrolet Corvette、McLaren 765LT、黒と青のLamborghini Aventador SVJ、黒と白のMercedes-AMG GT Black Series、Lamborghini Revueltoの画像セットに加え、各種車両画像はユーザー提供です。その他の車両画像は本プロジェクトの参考資料です。公開前に使用権を確認し、正確な作者名を記載してください。", "欢迎页图片，以及 Chevrolet Corvette、McLaren 765LT、黑蓝色 Lamborghini Aventador SVJ、黑白色 Mercedes-AMG GT Black Series 和 Lamborghini Revuelto 图片集，以及其他所列车辆图片均由用户提供。其余车辆图片是本项目的示意资料；网站公开前请核实使用权并补充正确作者信息。", "환영 화면 이미지와 Chevrolet Corvette, McLaren 765LT, 검정·파랑 Lamborghini Aventador SVJ, 검정·흰색 Mercedes-AMG GT Black Series, Lamborghini Revuelto 이미지 세트는 사용자가 제공했습니다. 나머지 차량 이미지는 참고 자료이며 공개 전에 사용 권한과 제작자 표기를 확인하세요.", "L’image d’accueil et les ensembles d’images de Chevrolet Corvette, McLaren 765LT, Lamborghini Aventador SVJ noir et bleu, Mercedes-AMG GT Black Series noir et blanc et Lamborghini Revuelto ont été fournis par l’utilisateur. Les autres images sont illustratives ; vérifiez les droits et les crédits avant publication.", "El usuario proporcionó la imagen de bienvenida y los conjuntos de Chevrolet Corvette, McLaren 765LT, Lamborghini Aventador SVJ negro y azul, Mercedes-AMG GT Black Series blanco y negro y Lamborghini Revuelto. Las demás imágenes son ilustrativas; verifica los derechos y créditos antes de publicar el sitio."],
    "Ảnh màn chào, bộ ảnh Chevrolet Corvette, McLaren 720S trắng, Lamborghini Aventador SVJ đen xanh, Mercedes-AMG GT Black Series đen trắng và Lamborghini Huracán STO đen, cùng ảnh các mẫu Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail và La Rose Noire Droptail do người dùng cung cấp. Các ảnh xe còn lại là tư liệu minh họa trong dự án; hãy xác minh quyền sử dụng và bổ sung đúng tác giả trước khi công khai website.": [
        "The welcome-screen image and image sets of a Chevrolet Corvette, white McLaren 720S, black-and-blue Lamborghini Aventador SVJ, black-and-white Mercedes-AMG GT Black Series, and black Lamborghini Huracán STO, along with images of the Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail, and La Rose Noire Droptail, were provided by the user. The remaining car images are illustrative materials for this project; verify usage rights and add the correct creator credits before making the website public.",
        "ウェルカム画面の画像、およびChevrolet Corvette、白いMcLaren 720S、黒と青のLamborghini Aventador SVJ、黒と白のMercedes-AMG GT Black Series、黒いLamborghini Huracán STOの画像セットに加え、Pagani Huayra Imola、Bugatti Centodieci、Chiron Profilée、La Voiture Noire、Maybach Exelero、Pagani Codalunga、SP Automotive Chaos、Rolls-Royce Sweptail、Boat Tail、La Rose Noire Droptailの画像はユーザー提供です。その他の車両画像は本プロジェクトの参考資料です。ウェブサイトを公開する前に、使用権を確認し、正確な作者名を記載してください。",
        "欢迎页图片，以及 Chevrolet Corvette、白色 McLaren 720S、黑蓝色 Lamborghini Aventador SVJ、黑白色 Mercedes-AMG GT Black Series、黑色 Lamborghini Huracán STO 的图片集，还有 Pagani Huayra Imola、Bugatti Centodieci、Chiron Profilée、La Voiture Noire、Maybach Exelero、Pagani Codalunga、SP Automotive Chaos、Rolls-Royce Sweptail、Boat Tail 和 La Rose Noire Droptail 的图片均由用户提供。其余车辆图片是本项目的示意资料；网站公开前请核实使用权并补充正确的作者信息。",
        "환영 화면 이미지와 Chevrolet Corvette, 흰색 McLaren 720S, 검정·파랑 Lamborghini Aventador SVJ, 검정·흰색 Mercedes-AMG GT Black Series, 검정 Lamborghini Huracán STO 이미지 세트, 그리고 Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail, La Rose Noire Droptail 이미지는 사용자가 제공했습니다. 나머지 차량 이미지는 프로젝트의 참고 자료입니다. 웹사이트를 공개하기 전에 사용 권한을 확인하고 정확한 제작자 표기를 추가하세요.",
        "L'image de l'écran d'accueil, les ensembles d'images d'une Chevrolet Corvette, d'une McLaren 720S blanche, d'une Lamborghini Aventador SVJ noire et bleue, d'une Mercedes-AMG GT Black Series noire et blanche et d'une Lamborghini Huracán STO noire, ainsi que les images des Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail et La Rose Noire Droptail, ont été fournis par l'utilisateur. Les autres images de voitures sont des illustrations pour ce projet ; vérifiez les droits d'utilisation et ajoutez les crédits exacts avant toute publication du site.",
        "El usuario proporcionó la imagen de bienvenida, los conjuntos de imágenes de un Chevrolet Corvette, un McLaren 720S blanco, un Lamborghini Aventador SVJ negro y azul, un Mercedes-AMG GT Black Series blanco y negro y un Lamborghini Huracán STO negro, además de imágenes de los Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail y La Rose Noire Droptail. Las demás imágenes de coches son material ilustrativo del proyecto; antes de publicar el sitio, verifica los derechos de uso y añade los créditos correctos."
    ],
    "Một số ảnh siêu xe là ảnh chụp màn hình hoặc ảnh dựng theo phong cách trò chơi đua xe; chỉ dùng để minh họa và cần xác minh cấu hình thực tế.": [
        "Some supercar images are screenshots or renders styled like racing games; they are for illustration only, and the actual vehicle specifications should be verified.",
        "一部のスーパーカー画像は、レースゲーム風のスクリーンショットまたはレンダーです。参考用としてのみ使用し、実車の仕様は確認してください。",
        "部分超级跑车图片是赛车游戏风格的截图或渲染图，仅供示意；实际车型配置仍需核实。",
        "일부 슈퍼카 이미지는 레이싱 게임 스타일의 스크린샷 또는 렌더링 이미지입니다. 참고용으로만 사용하고 실제 차량 사양은 확인해야 합니다.",
        "Certaines images de supercars sont des captures d'écran ou des rendus de style jeu de course ; elles sont uniquement illustratives et les caractéristiques réelles du véhicule doivent être vérifiées.",
        "Algunas imágenes de superdeportivos son capturas de pantalla o recreaciones con estilo de videojuego de carreras; son solo ilustrativas y deben verificarse las especificaciones reales del vehículo."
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
    "Hãng xe": ["Brand", "メーカー", "品牌", "브랜드", "Marque", "Marca"],
    "Tất cả hãng xe": ["All brands", "すべてのメーカー", "全部品牌", "전체 브랜드", "Toutes les marques", "Todas las marcas"],
    "Tất cả": ["All", "すべて", "全部", "전체", "Toutes", "Todas"],
    "Lamborghini": ["Lamborghini", "Lamborghini", "兰博基尼", "람보르기니", "Lamborghini", "Lamborghini"],
    "Bugatti": ["Bugatti", "Bugatti", "布加迪", "부가티", "Bugatti", "Bugatti"],
    "Pagani": ["Pagani", "Pagani", "帕加尼", "파가니", "Pagani", "Pagani"],
    "McLaren": ["McLaren", "McLaren", "迈凯伦", "맥라렌", "McLaren", "McLaren"],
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
    "Nguồn thông tin và ảnh": ["Information and image sources", "情報・画像の出典", "信息与图片来源", "정보 및 이미지 출처", "Sources des informations et des images", "Fuentes de información e imágenes"],
    "Thông tin xe tham khảo từ các trang chính thức của": [
        "Vehicle information is referenced from the official websites of",
        "車両情報は各メーカーの公式サイトを参考にしています:",
        "车辆信息参考自以下品牌官方网站：",
        "차량 정보는 다음 제조사의 공식 웹사이트를 참고했습니다:",
        "Les informations sur les véhicules proviennent des sites officiels de",
        "La información de los vehículos se basa en los sitios oficiales de"
    ],
    "Ảnh Lamborghini ở màn chào và ảnh các mẫu Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail và La Rose Noire Droptail do người dùng cung cấp. Các ảnh xe còn lại là tư liệu minh họa trong dự án; hãy xác minh quyền sử dụng và bổ sung đúng tác giả trước khi công khai website.": ["The user supplied the Lamborghini welcome image and photos of the Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail, and La Rose Noire Droptail. Other car images are project illustrations; verify usage rights and credit the correct creators before publishing.", "ウェルカム画面のLamborghini画像と、Pagani Huayra Imola、Bugatti Centodieci、Chiron Profilée、La Voiture Noire、Maybach Exelero、Pagani Codalunga、SP Automotive Chaos、Rolls-Royce Sweptail、Boat Tail、La Rose Noire Droptailの写真はユーザー提供です。その他の車両画像はプロジェクト用素材です。公開前に利用権を確認し、正しい作者を記載してください。", "欢迎页的兰博基尼图片以及 Pagani Huayra Imola、布加迪 Centodieci、Chiron Profilée、La Voiture Noire、迈巴赫 Exelero、Pagani Codalunga、SP Automotive Chaos、劳斯莱斯 Sweptail、Boat Tail、La Rose Noire Droptail 的图片由用户提供。其他车辆图片为项目示意素材；公开网站前请核实使用权并注明正确作者。", "시작 화면의 람보르기니 이미지와 파가니 와이라 이몰라, 부가티 센토디에치, 시론 프로필레, 라 부아튀르 누아르, 마이바흐 엑셀레로, 파가니 코달룽가, SP 오토모티브 카오스, 롤스로이스 스웹테일, 보트 테일, 라 로즈 누아르 드롭테일 사진은 사용자가 제공했습니다. 나머지 차량 이미지는 프로젝트용 자료입니다. 공개 전 사용 권한을 확인하고 올바른 제작자를 표기하세요.", "L'image Lamborghini de l'écran d'accueil ainsi que les photos des Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail et La Rose Noire Droptail ont été fournies par l'utilisateur. Les autres images sont illustratives ; vérifiez les droits et ajoutez les crédits exacts avant publication.", "El usuario proporcionó la imagen de bienvenida de Lamborghini y las fotos del Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail y La Rose Noire Droptail. Las demás imágenes son ilustrativas; verifica los derechos y añade los créditos correctos antes de publicar."],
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
    "APEX Motors là nền tảng nội dung độc lập, không phải đại lý và không đại diện cho bất kỳ hãng xe nào. Nội dung tập trung khám phá thiết kế, kỹ thuật và câu chuyện phía sau mỗi mẫu xe.": [
        "APEX Motors is an independent editorial platform about supercars—not a dealership or a representative of any marque. We explore the design, engineering, and stories behind each car.",
        "APEX Motorsはスーパーカーを扱う独立した編集プラットフォームです。販売店でも、いずれかの自動車ブランドの代理でもありません。各モデルのデザイン、技術、背景にあるストーリーを探ります。",
        "APEX Motors 是一个独立的超级跑车内容平台，并非经销商，也不代表任何汽车品牌。我们关注每款车型背后的设计、工程技术与故事。",
        "APEX Motors는 슈퍼카를 다루는 독립 콘텐츠 플랫폼이며, 딜러나 어떤 브랜드의 대리인도 아닙니다. 각 모델의 디자인, 엔지니어링, 그 뒤에 담긴 이야기를 살펴봅니다.",
        "APEX Motors est une plateforme éditoriale indépendante consacrée aux supercars : ni concessionnaire ni représentante d'une marque. Elle explore le design, l'ingénierie et les récits derrière chaque modèle.",
        "APEX Motors es una plataforma editorial independiente sobre superdeportivos; no es un concesionario ni representa a ninguna marca. Explora el diseño, la ingeniería y las historias detrás de cada modelo."
    ],
    "NGUYÊN TẮC BIÊN TẬP": ["EDITORIAL PRINCIPLES", "編集方針", "编辑原则", "편집 원칙", "PRINCIPES ÉDITORIAUX", "PRINCIPIOS EDITORIALES"],
    "Thông tin có nguồn, giới hạn rõ ràng.": [
        "Sources in view. Clear limits.",
        "出典を明示し、情報の範囲を明確に。",
        "注明来源，清晰界定信息范围。",
        "출처를 밝히고 정보의 범위를 명확히 합니다.",
        "Des sources explicites, des limites claires.",
        "Fuentes claras, límites bien definidos."
    ],
    "APEX ưu tiên cách trình bày có căn cứ, phân biệt thông tin tham khảo với điều đã được xác nhận.": [
        "APEX favors evidence-led storytelling, distinguishing reference material from information that has been confirmed.",
        "APEXは根拠に基づく表現を重視し、参考情報と確認済みの情報を区別します。",
        "APEX 注重以依据为基础的呈现，并区分参考信息与已确认的信息。",
        "APEX는 근거에 기반한 표현을 지향하며 참고 정보와 확인된 사실을 구분합니다.",
        "APEX privilégie une présentation étayée, en distinguant les éléments indicatifs des informations confirmées.",
        "APEX prioriza una presentación fundamentada y distingue la información de referencia de la que ha sido confirmada."
    ],
    "Ưu tiên nguồn đáng tin cậy": ["Reliable sources first", "信頼できる情報源を優先", "优先采用可靠来源", "신뢰할 수 있는 출처 우선", "Privilégier les sources fiables", "Prioridad a las fuentes fiables"],
    "APEX ưu tiên đối chiếu thông tin kỹ thuật với nguồn có thể kiểm tra và ghi rõ khi thông tin chỉ mang tính tham khảo.": [
        "APEX prioritizes checking technical information against verifiable sources and clearly identifying details that are for reference only.",
        "APEXは技術情報を確認可能な情報源と照合することを重視し、参考情報にとどまる内容はその旨を明記します。",
        "APEX 优先将技术信息与可核查来源进行比对，并明确标注仅供参考的内容。",
        "APEX는 기술 정보를 확인 가능한 출처와 대조하고, 참고용 정보는 그 점을 명확히 밝히는 것을 우선합니다.",
        "APEX privilégie le recoupement des informations techniques avec des sources vérifiables et signale clairement les éléments donnés à titre indicatif.",
        "APEX prioriza contrastar la información técnica con fuentes verificables e indicar claramente qué datos son solo orientativos."
    ],
    "Ghi rõ ngữ cảnh": ["Context matters", "背景・条件を明記", "注明适用背景", "적용 맥락을 명확히", "Préciser le contexte", "Aclarar el contexto"],
    "Thông số và giá có thể khác theo phiên bản, thời điểm và thị trường; nội dung cần nêu rõ tính chất tham khảo.": [
        "Specifications and prices may vary by version, date, and market; content should make clear when figures are indicative.",
        "仕様や価格はモデル、時期、市場によって異なる場合があります。数値が参考情報である場合は、その旨を明確にします。",
        "参数和价格可能因版本、时间和市场而异；对于参考数据，应明确说明其性质。",
        "제원과 가격은 모델, 시점, 시장에 따라 달라질 수 있으므로 참고용 수치임을 분명히 표시합니다.",
        "Les caractéristiques et les prix peuvent varier selon la version, la période et le marché ; leur caractère indicatif doit être précisé.",
        "Las especificaciones y los precios pueden variar según la versión, la fecha y el mercado; debe indicarse claramente cuándo son orientativos."
    ],
    "Không suy diễn": ["No unsupported claims", "根拠のない断定をしない", "不作无依据的推断", "근거 없는 단정을 하지 않습니다", "Éviter toute affirmation sans fondement", "No hacer afirmaciones sin fundamento"],
    "Khi dữ liệu chưa đủ căn cứ, APEX không trình bày giả định như sự thật và không tự nhận quan hệ với hãng xe.": [
        "When evidence is insufficient, APEX does not present assumptions as facts or imply an affiliation with any marque.",
        "十分な根拠がない場合、APEXは推測を事実として示さず、自動車ブランドとの関係を装うこともありません。",
        "当依据不足时，APEX 不会将推测表述为事实，也不会暗示与任何汽车品牌存在关联。",
        "근거가 충분하지 않으면 추정을 사실처럼 제시하지 않으며, 어떤 자동차 브랜드와의 관계도 암시하지 않습니다.",
        "Lorsque les éléments sont insuffisants, APEX ne présente pas une supposition comme un fait et ne laisse entendre aucune affiliation avec une marque.",
        "Cuando las pruebas son insuficientes, APEX no presenta suposiciones como hechos ni insinúa vínculos con ninguna marca."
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
    "Từ V12 hút khí tự nhiên, V12 tăng áp kép đến V16 hybrid và W16 bốn tăng áp.": ["From naturally aspirated V12s and twin-turbo V12s to V16 hybrids and quad-turbo W16s.", "自然吸気V12やツインターボV12から、V16ハイブリッド、4ターボW16まで。", "从自然吸气 V12、双涡轮 V12 到 V16 混合动力和四涡轮 W16。", "자연흡기 V12와 트윈터보 V12부터 V16 하이브리드, 쿼드터보 W16까지.", "Des V12 atmosphériques et V12 biturbo aux V16 hybrides et W16 quadriturbo.", "Desde V12 atmosféricos y V12 biturbo hasta V16 híbridos y W16 cuádruple turbo."],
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
    "Khoảng €7 triệu theo giá công bố": ["About €7 million at the announced price", "公表価格は約700万ユーロ", "公布价约 700 万欧元", "공개 가격 약 700만 유로", "Environ 7 millions d'euros au prix annoncé", "Unos 7 millones de euros al precio anunciado"],
    "Từ khoảng €3,8 triệu trước thuế": ["From about €3.8 million before tax", "税別約380万ユーロから", "税前约 380 万欧元起", "세전 약 380만 유로부터", "À partir d'environ 3,8 millions d'euros hors taxes", "Desde unos 3,8 millones de euros antes de impuestos"],
    "Khoảng €5 triệu (giá công bố ban đầu)": ["About €5 million (original announced price)", "約500万ユーロ（当初公表価格）", "约 500 万欧元（最初公布价）", "약 500만 유로 (최초 공개 가격)", "Environ 5 millions d'euros (prix annoncé à l'origine)", "Unos 5 millones de euros (precio anunciado inicialmente)"],
    "Giá xe sưu tầm hiện tại tùy tình trạng và thị trường": ["Current collector-car prices vary by condition and market", "現在のコレクター価格は状態と市場によって異なります", "目前收藏车价格因车况和市场而异", "현재 수집가 차량 가격은 상태와 시장에 따라 다릅니다", "Le prix actuel d'une voiture de collection dépend de son état et du marché", "El precio actual para coleccionistas depende del estado y del mercado"],
    "Giá bản tùy biến này chưa được công bố": ["The price of this bespoke version has not been announced", "この特注仕様の価格は未公表です", "该定制版本价格尚未公布", "이 맞춤 사양의 가격은 공개되지 않았습니다", "Le prix de cette version personnalisée n'a pas été annoncé", "No se ha anunciado el precio de esta versión personalizada"],
    "Liên hệ để nhận báo giá": ["Contact for a quote", "価格はお問い合わせください", "联系获取报价", "견적 문의", "Nous contacter pour un devis", "Contactar para solicitar precio"],
    "Khoảng €5 triệu tại thời điểm ra mắt": ["About €5 million at launch", "発売当時約500万ユーロ", "上市时约 500 万欧元", "출시 당시 약 500만 유로", "Environ 5 millions d'euros au lancement", "Unos 5 millones de euros en su lanzamiento"],
    "Giá: Liên hệ báo giá": ["Price: contact for a quote", "価格: お問い合わせください", "价格：请联系询价", "가격: 문의", "Prix : nous contacter", "Precio: consultar"],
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
    "777 Hypercar nhìn từ phía trước": ["777 Hypercar, front view", "777 Hypercarのフロントビュー", "777 Hypercar 正面图", "777 Hypercar 정면 모습", "777 Hypercar, vue de face", "777 Hypercar, vista frontal"],
    "Bugatti Tourbillon trên nền tối": ["Bugatti Tourbillon against a dark background", "暗い背景のBugatti Tourbillon", "深色背景下的布加迪 Tourbillon", "어두운 배경의 부가티 투르비용", "Bugatti Tourbillon sur fond sombre", "Bugatti Tourbillon sobre fondo oscuro"],
    "Bugatti W16 Mistral Sur Mesure nhìn từ phía trước": ["Bugatti W16 Mistral Sur Mesure, front view", "Bugatti W16 Mistral Sur Mesureのフロントビュー", "布加迪 W16 Mistral Sur Mesure 正面图", "부가티 W16 미스트랄 Sur Mesure 정면 모습", "Bugatti W16 Mistral Sur Mesure, vue de face", "Bugatti W16 Mistral Sur Mesure, vista frontal"],
    "Pagani Huayra Imola màu đen cam nhìn chéo phía trước": ["Pagani Huayra Imola in black and orange, front three-quarter view", "黒とオレンジのPagani Huayra Imola、斜め前方", "黑橙配色帕加尼 Huayra Imola 前侧视图", "블랙과 오렌지 색상의 파가니 와이라 이몰라 전면 사선 모습", "Pagani Huayra Imola noir et orange, vue avant trois-quarts", "Pagani Huayra Imola negra y naranja, vista frontal de tres cuartos"],
    "Lamborghini Aventador SVJ nhìn từ phía trước": ["Lamborghini Aventador SVJ, front view", "Lamborghini Aventador SVJのフロントビュー", "兰博基尼 Aventador SVJ 正面图", "람보르기니 아벤타도르 SVJ 정면 모습", "Lamborghini Aventador SVJ, vue de face", "Lamborghini Aventador SVJ, vista frontal"],
    "Lamborghini Veneno Roadster nhìn từ phía trước": ["Lamborghini Veneno Roadster, front view", "Lamborghini Veneno Roadsterのフロントビュー", "兰博基尼 Veneno Roadster 正面图", "람보르기니 베네노 로드스터 정면 모습", "Lamborghini Veneno Roadster, vue de face", "Lamborghini Veneno Roadster, vista frontal"],
    "Không tải được ảnh góc xe: {source}": ["Could not load car view image: {source}", "車両アングル画像を読み込めません: {source}", "无法加载车辆视角图片：{source}", "차량 각도 이미지를 불러오지 못했습니다: {source}", "Impossible de charger l'image de l'angle : {source}", "No se pudo cargar la imagen del ángulo: {source}"],
    "Chọn góc nhìn của {name}": ["Choose a view of {name}", "{name}のビューを選択", "选择 {name} 的视角", "{name} 보기 선택", "Choisir un angle de vue de {name}", "Elige una vista de {name}"],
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
    "Ferrari FXX-K Evo ra mắt cuối năm 2017 trong chương trình XX của Ferrari Corse Clienti, dành cho những chủ xe tham gia các ngày chạy trên đường đua do Ferrari tổ chức. Xe phát triển từ FXX-K với động cơ V12 65 độ 6.262 cc kết hợp hệ hybrid HY-KERS, đạt 1.050 mã lực và mô-men xoắn 900 Nm theo công bố của Ferrari. Gói nâng cấp Evo bổ sung cánh gió sau cố định, bộ chia gió trước và sàn xe mới, giúp tăng 23% lực ép khí động học so với FXX-K và 75% so với LaFerrari, đạt 640 kg ở 200 km/h. Xe không được thiết kế để chạy trên đường công cộng.": ["The Ferrari FXX-K Evo was unveiled in late 2017 under Ferrari Corse Clienti's XX programme, created for owners who take part in Ferrari-organised track days. It is developed from the FXX-K, with a 65-degree, 6,262 cc V12 combined with the HY-KERS hybrid system, producing 1,050 hp and 900 Nm of torque according to Ferrari. The Evo upgrade adds a fixed rear wing, a new front splitter and an updated underbody, raising downforce by 23% over the FXX-K and by 75% over the LaFerrari, for 640 kg at 200 km/h. The car was not designed for use on public roads.", "Ferrari FXX-K Evoは2017年末、Ferrari Corse ClientiのXXプログラム向けに発表されました。Ferrariが主催するサーキットデーに参加するオーナー向けのモデルです。FXX-Kをベースに、65度のV12 6,262 ccエンジンとハイブリッドシステムHY-KERSを組み合わせ、Ferrariの発表によると1,050馬力、900 Nmを発生します。Evoアップグレードでは固定式リヤウイング、新しいフロントスプリッター、床下構造を追加し、ダウンフォースはFXX-K比で23%、LaFerrari比で75%増加し、200 km/hで640 kgを生みます。公道走行を前提に設計された車ではありません。", "法拉利 FXX-K Evo 于 2017 年底在法拉利 Corse Clienti 的 XX 项目下发布，专为参加法拉利组织的赛道日活动的车主打造。它在 FXX-K 基础上开发，搭载 65 度夹角 6,262 cc V12 发动机并搭配 HY-KERS 混合动力系统，据法拉利公布可输出 1,050 马力和 900 牛·米扭矩。Evo 升级套件新增固定式尾翼、全新前分流器和底部空气动力学结构，使下压力比 FXX-K 提升 23%、比 LaFerrari 提升 75%，在 200 公里/小时下达到 640 千克。该车并非为公共道路行驶而设计。", "페라리 FXX-K Evo는 2017년 말 페라리 코르세 클리엔티의 XX 프로그램으로 공개되었으며, 페라리가 주최하는 트랙 데이에 참가하는 오너를 위해 만들어졌습니다. FXX-K를 기반으로 65도 V12 6,262cc 엔진과 HY-KERS 하이브리드 시스템을 결합해 페라리 발표 기준 1,050마력, 900Nm를 발휘합니다. Evo 업그레이드는 고정식 리어 윙, 새로운 프론트 스플리터, 개선된 언더바디를 추가해 다운포스를 FXX-K 대비 23%, 라페라리 대비 75% 높여 200 km/h에서 640kg을 생성합니다. 공도 주행을 위해 설계된 차량은 아닙니다.", "La Ferrari FXX-K Evo a été dévoilée fin 2017 dans le cadre du programme XX de Ferrari Corse Clienti, destiné aux propriétaires participant aux journées circuit organisées par Ferrari. Développée à partir de la FXX-K, elle associe un V12 de 65° de 6 262 cm³ au système hybride HY-KERS, pour 1 050 ch et 900 Nm de couple selon Ferrari. Le kit Evo ajoute un aileron arrière fixe, un nouveau séparateur avant et un fond plat retravaillé, portant l'appui aérodynamique à +23 % par rapport à la FXX-K et +75 % par rapport à la LaFerrari, soit 640 kg à 200 km/h. La voiture n'a pas été conçue pour circuler sur route ouverte.", "El Ferrari FXX-K Evo se presentó a finales de 2017 dentro del programa XX de Ferrari Corse Clienti, pensado para propietarios que participan en los track days organizados por Ferrari. Desarrollado a partir del FXX-K, combina un V12 de 65° y 6.262 cc con el sistema híbrido HY-KERS, con 1.050 CV y 900 Nm de par según Ferrari. El paquete Evo añade un alerón trasero fijo, un nuevo splitter delantero y un fondo revisado, elevando la carga aerodinámica un 23 % respecto al FXX-K y un 75 % respecto al LaFerrari, hasta 640 kg a 200 km/h. El coche no fue diseñado para circular por carretera abierta."],
    "Bugatti Divo là mẫu xe thân thể rời (coach-built) đầu tiên của Bugatti trong thế kỷ 21, ra mắt tháng 8 năm 2018 tại Pebble Beach và mang tên phi công Albert Divo, người từng ba lần vô địch Targa Florio cùng Bugatti. Trên nền tảng Chiron, Divo giữ nguyên động cơ W16 8.0 lít bốn bộ tăng áp 1.500 PS và hộp số ly hợp kép 7 cấp, dẫn động bốn bánh toàn thời gian, nhưng được thiết kế lại khí động học với cánh gió sau cố định, bộ chia gió trước mới và hệ thống treo cứng hơn, giúp tăng 90 kg lực ép so với Chiron. Bugatti chỉ sản xuất 40 chiếc với giá công bố ban đầu khoảng 5 triệu euro (chưa gồm thuế), toàn bộ đã bán hết.": ["The Bugatti Divo is Bugatti's first coach-built hyper sports car of the 21st century. Unveiled in August 2018 at Pebble Beach, it is named after Albert Divo, the French-Italian racing driver who won the Targa Florio three times with Bugatti. Based on the Chiron, the Divo keeps the 8.0-litre quad-turbo W16 producing 1,500 PS, the 7-speed dual-clutch gearbox and permanent all-wheel drive, but its aerodynamics were redesigned with a fixed rear wing, a new front splitter and stiffer suspension, adding 90 kg of downforce over the Chiron. Bugatti built only 40 cars at an announced price of about €5 million (before taxes), all of which sold out.", "Bugatti Divoは、21世紀におけるBugatti初のコーチビルト・ハイパースポーツカーです。2018年8月にペブルビーチで発表され、Bugattiでタルガ・フローリオを3度制したフランス系イタリア人ドライバー、アルベール・ディヴォにちなんで名付けられました。Chironをベースに、8.0リッター4ターボW16（1,500 PS）、7速デュアルクラッチ、フルタイム四輪駆動を維持しつつ、固定式リヤウイングや新しいフロントスプリッター、硬いサスペンションで空力を再設計し、Chiron比で90 kgのダウンフォース増を実現しています。生産は40台のみで、発表価格は約500万ユーロ（税別）、すべて完売しました。", "布加迪 Divo 是布加迪在 21 世纪推出的首款车身定制（coach-built）超级跑车。它于 2018 年 8 月在圆石滩首发，以曾与布加迪三度赢得塔加·弗洛里奥大赛的法意车手阿尔伯特·迪沃命名。Divo 基于 Chiron 打造，保留 8.0 升四涡轮 W16 发动机（1,500 马力）、7 速双离合变速箱和全时四轮驱动，但重新设计了空气动力学，配备固定式尾翼、全新前分流器和更硬的悬挂，下压力比 Chiron 增加 90 千克。布加迪仅生产 40 辆，公布起始价约 500 万欧元（不含税），现已全部售罄。", "부가티 디보는 21세기 부가티 최초의 코치빌트 하이퍼 스포츠카입니다. 2018년 8월 페블 비치에서 공개되었으며, 부가티와 탈가 플로리오에서 세 차례 우승한 프랑스계 이탈리아 드라이버 알베르 디보의 이름을 따 명명되었습니다. 시론을 기반으로 8.0리터 쿼드 터보 W16(1,500PS), 7단 듀얼 클러치 변속기, 상시 사륜구동을 유지하면서 고정식 리어 윙, 새로운 프론트 스플리터, 더 단단한 서스펜션으로 공기역학을 재설계해 시론보다 다운포스를 90kg 높였습니다. 부가티는 40대만 생산했으며 발표 가격은 약 500만 유로(세금 별도)로 전량 판매되었습니다.", "La Bugatti Divo est la première hyper sportive coach-built de Bugatti au XXIe siècle. Dévoilée en août 2018 à Pebble Beach, elle rend hommage à Albert Divo, pilote franco-italien triple vainqueur de la Targa Florio avec Bugatti. Basée sur la Chiron, la Divo conserve le W16 de 8,0 litres à quatre turbos de 1 500 ch, la boîte double embrayage à 7 rapports et la transmission intégrale permanente, mais son aérodynamique a été repensée avec un aileron arrière fixe, un nouveau séparateur avant et des suspensions plus fermes, ajoutant 90 kg d'appui par rapport à la Chiron. Bugatti n'en a produit que 40 exemplaires, annoncés à environ 5 millions d'euros (hors taxes), tous vendus.", "El Bugatti Divo es el primer hiperdeportivo coach-built de Bugatti en el siglo XXI. Presentado en agosto de 2018 en Pebble Beach, rinde homenaje a Albert Divo, piloto francoitaliano que ganó tres veces la Targa Florio con Bugatti. Basado en el Chiron, el Divo conserva el W16 de 8,0 litros con cuatro turbos y 1.500 CV, la caja de doble embrague de 7 velocidades y la tracción total permanente, pero rediseña su aerodinámica con un alerón trasero fijo, un nuevo splitter delantero y una suspensión más firme, añadiendo 90 kg de carga aerodinámica respecto al Chiron. Bugatti solo fabricó 40 unidades a un precio anunciado de unos 5 millones de euros (sin impuestos), todas vendidas."],
    "Bộ ảnh Ferrari FXX-K Evo và Bugatti Divo do người dùng gửi là ảnh chụp màn hình từ trò chơi điện tử (Forza Horizon), mang tính minh họa.": ["The Ferrari FXX-K Evo and Bugatti Divo galleries were supplied by the user as video-game screenshots (Forza Horizon) and are illustrative only.", "Ferrari FXX-K EvoとBugatti Divoの画像は、ユーザー提供のゲーム画面（Forza Horizon）のスクリーンショットで、イメージ用です。", "法拉利 FXX-K Evo 与布加迪 Divo 的图集由用户提供，为电子游戏（Forza Horizon）截图，仅作示意。", "페라리 FXX-K Evo와 부가티 디보 갤러리는 사용자가 보낸 비디오 게임(Forza Horizon) 스크린샷으로, 예시용입니다.", "Les galeries Ferrari FXX-K Evo et Bugatti Divo ont été fournies par l'utilisateur sous forme de captures de jeu vidéo (Forza Horizon), à titre illustratif.", "Las galerías del Ferrari FXX-K Evo y Bugatti Divo fueron facilitadas por el usuario como capturas de videojuego (Forza Horizon), solo a modo ilustrativo."],
    "Chiều cao": ["Height", "全高", "高度", "높이", "Hauteur", "Altura"],
    "Lốp": ["Tyres", "タイヤ", "轮胎", "타이어", "Pneus", "Neumáticos"],
    "Phanh": ["Brakes", "ブレーキ", "刹车", "브레이크", "Freins", "Frenos"],
    "FXX-K Evo": ["FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo", "FXX-K Evo"],
    "Divo": ["Divo", "Divo", "Divo", "Divo", "Divo", "Divo"],
    "380": ["380", "380", "380", "380", "380", "380"],
    "5.980 cc": ["5,980 cc", "5,980 cc", "5,980 cc", "5,980 cc", "5 980 cm³", "5.980 cc"],
    "V12": ["V12", "V12", "V12", "V12", "V12", "V12"],
    "420": ["420", "420", "420", "420", "420", "420"],
    "420 km/h (tham khảo)": ["420 km/h (reference)", "420 km/h（参考値）", "420 公里/小时（参考）", "420km/h (참고)", "420 km/h (indicatif)", "420 km/h (orientativo)"],
    "1.500 PS tại 6.900 vòng/phút": ["1,500 PS at 6,900 rpm", "6,900 rpmで1,500 PS", "6,900 转/分时 1,500 PS", "6,900rpm에서 1,500 PS", "1 500 ch à 6 900 tr/min", "1.500 PS a 6.900 rpm"],
    "4.912 × 2.280 × 1.174 mm": ["4,912 × 2,280 × 1,174 mm", "4,912 × 2,280 × 1,174 mm", "4,912 × 2,280 × 1,174 毫米", "4,912 × 2,280 × 1,174mm", "4 912 × 2 280 × 1 174 mm", "4.912 × 2.280 × 1.174 mm"],
    "351": ["351", "351", "351", "351", "351", "351"],
    "370": ["370", "370", "370", "370", "370", "370"],
    "500+": ["500+", "500+", "500+", "500+", "500+", "500+"],
    "241": ["241", "241", "241", "241", "241", "241"],
    "250": ["250", "250", "250", "250", "250", "250"],
    "3.065 HP": ["3,065 HP", "3,065 HP", "3,065 HP", "3,065 HP", "3 065 ch", "3.065 HP"],
    "1.603 mảnh gỗ ghép hình cánh hoa": ["1,603 wood veneer pieces arranged as petals", "花びらのように配置された1,603枚の突き板", "1,603 片木皮拼成花瓣", "꽃잎처럼 배열한 1,603개 베니어 조각", "1 603 pièces de placage disposées en pétales", "1.603 piezas de chapa dispuestas como pétalos"],
    "Chọn hãng xe": ["Choose a brand", "メーカーを選択", "选择品牌", "브랜드 선택", "Choisir une marque", "Elegir una marca"],
    "Chọn một hãng để xem tất cả mẫu xe của hãng đó.": ["Choose a brand to see all of its models.", "メーカーを選ぶと、そのメーカーのモデルをすべて表示します。", "选择品牌即可查看该品牌的所有车型。", "브랜드를 선택하면 해당 브랜드의 모든 차량을 볼 수 있습니다.", "Choisissez une marque pour voir tous ses modèles.", "Elige una marca para ver todos sus modelos."],
    "{brand} · {count} mẫu xe": ["{brand} · {count} models", "{brand} · {count}台", "{brand} · {count} 款车型", "{brand} · {count}개 모델", "{brand} · {count} modèles", "{brand} · {count} modelos"],
    "Tất cả hãng xe · {count} mẫu xe": ["All brands · {count} models", "すべてのメーカー · {count}台", "全部品牌 · {count} 款车型", "전체 브랜드 · {count}개 모델", "Toutes les marques · {count} modèles", "Todas las marcas · {count} modelos"],
    "777 Motors": ["777 Motors", "777 Motors", "777 Motors", "777 Motors", "777 Motors", "777 Motors"],
    "BMW": ["BMW", "BMW", "BMW", "BMW", "BMW", "BMW"],
    "Maybach": ["Maybach", "マイバッハ", "迈巴赫", "마이바흐", "Maybach", "Maybach"],
    "Rolls-Royce": ["Rolls-Royce", "ロールス・ロイス", "劳斯莱斯", "롤스로이스", "Rolls-Royce", "Rolls-Royce"],
    "SP Automotive": ["SP Automotive", "SP Automotive", "SP Automotive", "SP Automotive", "SP Automotive", "SP Automotive"],
    "Bugatti Newsroom": ["Bugatti Newsroom", "Bugatti Newsroom", "布加迪新闻中心", "부가티 뉴스룸", "Bugatti Newsroom", "Bugatti Newsroom"],
    "Pagani Automobili": ["Pagani Automobili", "Pagani Automobili", "Pagani Automobili", "파가니 오토모빌리", "Pagani Automobili", "Pagani Automobili"],
    "BMW M": ["BMW M", "BMW M", "BMW M", "BMW M", "BMW M", "BMW M"],
    "Apollo Automobil": ["Apollo Automobil", "Apollo Automobil", "Apollo Automobil", "아폴로 오토모빌", "Apollo Automobil", "Apollo Automobil"],
    "Ferrari Corse Clienti": ["Ferrari Corse Clienti", "Ferrari Corse Clienti", "法拉利 Corse Clienti", "페라리 코르세 클리엔티", "Ferrari Corse Clienti", "Ferrari Corse Clienti"],
    "Mercedes-Benz Public Archive": ["Mercedes-Benz Public Archive", "メルセデス・ベンツ パブリックアーカイブ", "梅赛德斯-奔驰公共档案馆", "메르세데스-벤츠 퍼블릭 아카이브", "Archives publiques Mercedes-Benz", "Archivo público de Mercedes-Benz"],
    "Rolls-Royce Newsroom": ["Rolls-Royce Newsroom", "ロールス・ロイス ニュースルーム", "劳斯莱斯新闻中心", "롤스로이스 뉴스룸", "Rolls-Royce Newsroom", "Rolls-Royce Newsroom"],
    "Tăng tốc 0–200 km/h": ["0–200 km/h acceleration", "0–200 km/h加速", "0–200 公里/小时加速", "0–200 km/h 가속", "Accélération de 0 à 200 km/h", "Aceleración de 0 a 200 km/h"],
    "Tăng tốc 0–300 km/h": ["0–300 km/h acceleration", "0–300 km/h加速", "0–300 公里/小时加速", "0–300 km/h 가속", "Accélération de 0 à 300 km/h", "Aceleración de 0 a 300 km/h"],
    "Vòng tua tối đa": ["Redline", "最高回転数", "红线转速", "최고 회전수", "Régime maxi", "Régimen máximo"],
    "Thân xe": ["Body", "ボディ", "车身", "바디", "Carrosserie", "Carrocería"],
    "Chiều dài": ["Length", "全長", "长度", "길이", "Longueur", "Longitud"],
    "Chiều rộng": ["Width", "全幅", "宽度", "너비", "Largeur", "Anchura"],
    "Chi tiết đặt riêng": ["Bespoke parts", "専用パーツ", "定制部件", "맞춤 부품", "Pièces sur mesure", "Piezas a medida"],
    "Ống xả": ["Exhaust", "エキゾースト", "排气", "배기", "Échappement", "Escape"],
    "Centodieci": ["Centodieci", "Centodieci", "Centodieci", "Centodieci", "Centodieci", "Centodieci"],
    "Xem thông số Bugatti Centodieci": ["View Bugatti Centodieci specifications", "Bugatti Centodieciの仕様を見る", "查看布加迪 Centodieci 参数", "부가티 센토디에치 제원 보기", "Voir les caractéristiques de la Bugatti Centodieci", "Ver datos del Bugatti Centodieci"],
    "Bugatti Centodieci màu xám chạy trên đường đua": ["Grey Bugatti Centodieci driving on a racetrack", "グレーのBugatti Centodieciがサーキットを走行", "灰色布加迪 Centodieci 在赛道上行驶", "회색 부가티 센토디에치가 트랙을 주행하는 모습", "Bugatti Centodieci grise sur circuit", "Bugatti Centodieci gris circulando en circuito"],
    "W16 · 1.600 PS": ["W16 · 1,600 PS", "W16 · 1,600 PS", "W16 · 1,600 PS", "W16 · 1,600 PS", "W16 · 1 600 ch", "W16 · 1.600 PS"],
    "Phiên bản giới hạn 10 chiếc tri ân EB110, động cơ W16 1.600 mã lực và nhẹ hơn Chiron 20 kg.": ["A 10-car limited edition paying tribute to the EB110, with a 1,600 PS W16 and 20 kg less weight than the Chiron.", "EB110へのオマージュとして10台限定で造られたモデル。1,600馬力のW16を搭載し、Chironより20 kg軽量です。", "限量 10 辆、向 EB110 致敬的特别版本，搭载 1,600 马力 W16 发动机，比 Chiron 轻 20 千克。", "EB110을 기리는 10대 한정 모델로, 1,600마력 W16 엔진을 얹고 시론보다 20kg 가볍습니다.", "Série limitée à 10 exemplaires en hommage à l'EB110, dotée d'un W16 de 1 600 ch et 20 kg plus légère que la Chiron.", "Edición limitada a 10 unidades en homenaje al EB110, con un W16 de 1.600 CV y 20 kg menos que el Chiron."],
    "Bugatti Centodieci (tiếng Ý: “110”) ra mắt ngày 16/8/2019 tại The Quail nhân kỷ niệm 110 năm thành lập Bugatti, là lời tri ân mẫu siêu xe EB110 thập niên 1990. Xe dựa trên nền Chiron nhưng có thân xe mới hoàn toàn, thấp hơn và nhẹ hơn Chiron khoảng 20 kg. Động cơ W16 8.0L tăng áp kép bốn tầng cho 1.600 PS tại 7.050 vòng/phút và 1.600 Nm từ 2.250 đến 7.000 vòng/phút, kết hợp hộp số ly hợp kép 7 cấp và dẫn động bốn bánh. Xe tăng tốc 0–100 km/h trong 2,4 giây và bị giới hạn điện tử ở 380 km/h. Chỉ 10 chiếc được chế tạo thủ công tại Molsheim với giá khoảng €8 triệu chưa gồm thuế, giao xe từ năm 2022.": ["The Bugatti Centodieci (Italian for “110”) debuted on 16 August 2019 at The Quail to mark Bugatti's 110th anniversary, paying tribute to the 1990s EB110 supercar. It is built on the Chiron's underpinnings but wears an entirely new body that sits lower and weighs about 20 kg less. Its 8.0-litre quad-turbo W16 produces 1,600 PS at 7,050 rpm and 1,600 Nm from 2,250 to 7,000 rpm, paired with a 7-speed dual-clutch gearbox and all-wheel drive. It reaches 100 km/h in 2.4 seconds, with top speed electronically limited to 380 km/h. Just 10 cars were hand-built in Molsheim at about €8 million before taxes, with deliveries starting in 2022.", "Bugatti Centodieci（イタリア語で「110」）は、Bugatti創立110周年を記念して2019年8月16日にThe Quailで発表された、1990年代のEB110へのオマージュモデルです。Chironの車台をベースに、より低く約20 kg軽い専用ボディをまとっています。8.0リッター4ターボのW16は7,050 rpmで1,600 PS、2,250〜7,000 rpmで1,600 Nmを発揮し、7速デュアルクラッチと四輪駆動を組み合わせます。0–100 km/hは2.4秒、最高速度は380 km/hで電子制限されます。Molsheimで10台のみ手作業で生産され、価格は税別約800万ユーロ、2022年から納車が始まりました。", "布加迪 Centodieci（意大利语意为“110”）于 2019 年 8 月 16 日在 The Quail 亮相，纪念布加迪成立 110 周年，向 1990 年代的 EB110 超级跑车致敬。它基于 Chiron 平台打造，但采用全新车身，高度更低，重量减轻约 20 千克。8.0 升四涡轮 W16 发动机在 7,050 转/分时输出 1,600 PS，在 2,250 至 7,000 转/分时输出 1,600 Nm，匹配 7 速双离合变速箱和四轮驱动。0–100 公里/小时加速 2.4 秒，最高时速电子限速 380 公里/小时。该车在 Molsheim 手工打造仅 10 辆，税前售价约 800 万欧元，2022 年起交付。", "부가티 센토디에치(이탈리아어로 ‘110’)는 부가티 창립 110주년을 기념해 2019년 8월 16일 The Quail에서 공개된 모델로, 1990년대 EB110 슈퍼카에 바치는 헌정작입니다. 시론의 기반을 쓰지만 높이를 낮추고 약 20kg 가벼워진 완전히 새로운 차체를 입었습니다. 8.0리터 쿼드 터보 W16 엔진은 7,050rpm에서 1,600PS, 2,250~7,000rpm에서 1,600Nm를 발휘하며 7단 듀얼 클러치와 사륜구동을 조합합니다. 0–100km/h 2.4초, 최고 속도는 380km/h로 전자 제한됩니다. 몰스하임에서 10대만 수작업으로 제작되어 세전 약 800만 유로에 판매됐고 2022년부터 인도가 시작됐습니다.", "La Bugatti Centodieci (italien pour « 110 ») a été dévoilée le 16 août 2019 à The Quail pour les 110 ans de Bugatti, en hommage à la supercar EB110 des années 1990. Elle reprend la base de la Chiron mais reçoit une carrosserie entièrement nouvelle, plus basse et allégée d'environ 20 kg. Son W16 8,0 litres quadri-turbo développe 1 600 ch à 7 050 tr/min et 1 600 Nm de 2 250 à 7 000 tr/min, avec boîte double embrayage 7 rapports et transmission intégrale. Elle abat le 0 à 100 km/h en 2,4 s, avec une vitesse limitée électroniquement à 380 km/h. Seulement 10 exemplaires ont été assemblés à la main à Molsheim pour environ 8 millions d'euros hors taxes, livrés à partir de 2022.", "El Bugatti Centodieci (italiano para “110”) se presentó el 16 de agosto de 2019 en The Quail por el 110.º aniversario de Bugatti, como homenaje al superdeportivo EB110 de los años 1990. Parte de la base del Chiron pero estrena una carrocería completamente nueva, más baja y unos 20 kg más ligera. Su W16 de 8,0 litros con cuatro turbos entrega 1.600 PS a 7.050 rpm y 1.600 Nm entre 2.250 y 7.000 rpm, con cambio de doble embrague de 7 velocidades y tracción total. Acelera de 0 a 100 km/h en 2,4 s, con velocidad limitada electrónicamente a 380 km/h. Solo se fabricaron 10 unidades a mano en Molsheim por unos 8 millones de euros antes de impuestos, entregadas desde 2022."],
    "Nguồn chính thức: Bugatti Centodieci": ["Official source: Bugatti Centodieci", "公式情報: Bugatti Centodieci", "官方资料：布加迪 Centodieci", "공식 출처: 부가티 센토디에치", "Source officielle : Bugatti Centodieci", "Fuente oficial: Bugatti Centodieci"],
    "Khoảng €8 triệu (giá công bố ban đầu)": ["About €8 million (original announced price)", "約800万ユーロ（当初公表価格）", "约 800 万欧元（最初公布价）", "약 800만 유로 (최초 공개 가격)", "Environ 8 millions d'euros (prix annoncé à l'origine)", "Unos 8 millones de euros (precio anunciado inicialmente)"],
    "1.600 PS tại 7.050 vòng/phút": ["1,600 PS at 7,050 rpm", "7,050 rpmで1,600 PS", "7,050 转/分时 1,600 PS", "7,050rpm에서 1,600 PS", "1 600 ch à 7 050 tr/min", "1.600 PS a 7.050 rpm"],
    "1.600 Nm tại 2.250–7.000 vòng/phút": ["1,600 Nm at 2,250–7,000 rpm", "2,250–7,000 rpmで1,600 Nm", "2,250–7,000 转/分时 1,600 Nm", "2,250–7,000rpm에서 1,600 Nm", "1 600 Nm de 2 250 à 7 000 tr/min", "1.600 Nm de 2.250 a 7.000 rpm"],
    "4.665 × 2.020,5 × 1.215,5 mm": ["4,665 × 2,020.5 × 1,215.5 mm", "4,665 × 2,020.5 × 1,215.5 mm", "4,665 × 2,020.5 × 1,215.5 毫米", "4,665 × 2,020.5 × 1,215.5mm", "4 665 × 2 020,5 × 1 215,5 mm", "4.665 × 2.020,5 × 1.215,5 mm"],
    "Chiron Profilée": ["Chiron Profilée", "Chiron Profilée", "Chiron Profilée", "Chiron Profilée", "Chiron Profilée", "Chiron Profilée"],
    "Xem thông số Bugatti Chiron Profilée": ["View Bugatti Chiron Profilée specifications", "Bugatti Chiron Profiléeの仕様を見る", "查看布加迪 Chiron Profilée 参数", "부가티 시론 프로필레 제원 보기", "Voir les caractéristiques de la Bugatti Chiron Profilée", "Ver datos del Bugatti Chiron Profilée"],
    "Bugatti Chiron Profilée màu xanh nhạt trưng bày trên bục": ["Pale blue Bugatti Chiron Profilée on a display platform", "淡いブルーのBugatti Chiron Profiléeが展示台に載った様子", "浅蓝色布加迪 Chiron Profilée 陈列在展台上", "연한 파란색 부가티 시론 프로필레가 전시대에 놓인 모습", "Bugatti Chiron Profilée bleu clair sur un présentoir", "Bugatti Chiron Profilée azul claro sobre una plataforma de exhibición"],
    "W16 · 1.500 PS": ["W16 · 1,500 PS", "W16 · 1,500 PS", "W16 · 1,500 PS", "W16 · 1,500 PS", "W16 · 1 500 ch", "W16 · 1.500 PS"],
    "Phiên bản độc bản với đuôi vịt cố định, động cơ W16 1.500 mã lực, từng được bán đấu giá gần 9,79 triệu euro.": ["A one-off with a fixed ducktail spoiler and a 1,500 PS W16, once auctioned for almost €9.79 million.", "固定式ダックテールを備えたワンオフモデル。1,500馬力のW16を搭載し、約979万ユーロで落札されました。", "采用固定式鸭尾扰流板与 1,500 马力 W16 发动机的独一无二车型，曾以近 979 万欧元拍出。", "고정식 덕테일 스포일러와 1,500마력 W16 엔진을 갖춘 단 한 대의 모델로, 약 979만 유로에 낙찰됐습니다.", "Exemplaire unique à becquet ducktail fixe et W16 de 1 500 ch, adjugé près de 9,79 millions d'euros aux enchères.", "Unidad única con alerón ducktail fijo y W16 de 1.500 CV, subastada por casi 9,79 millones de euros."],
    "Chiron Profilée là mẫu xe độc bản được Bugatti hoàn thiện như một phương án nằm giữa Chiron Pur Sport và Chiron Super Sport, công bố cuối năm 2022. Xe dùng động cơ W16 8.0L tăng áp kép 1.500 PS, hộp số ly hợp kép 7 cấp với tỷ số truyền ngắn hơn 15% và đạt vòng tua 6.900 vòng/phút. Cánh gió sau cố định hoà vào thân xe cùng màu sơn Argent Atlantique chỉ dùng riêng cho chiếc xe này, nội thất lần đầu bọc da dệt trên một chiếc Chiron. Ngày 1/2/2023 tại RM Sotheby's Paris, Chiron Profilée được bán với giá 9.792.500 euro, trở thành xe mới có giá trị nhất từng được bán đấu giá.": ["The Chiron Profilée is a one-off Bugatti built as a proposal slotting between the Chiron Pur Sport and the Chiron Super Sport, revealed in late 2022. It uses the 1,500 PS version of the 8.0-litre quad-turbo W16, a 7-speed dual-clutch gearbox with 15% shorter ratios and a 6,900 rpm rev limit. A fixed rear wing is integrated into the body finished in Argent Atlantique, a colour used exclusively on this car, while the interior is the first Chiron trimmed with woven leather. On 1 February 2023 at RM Sotheby's Paris, the Chiron Profilée sold for €9,792,500, becoming the most valuable new car ever sold at auction.", "Chiron Profiléeは、Chiron Pur SportとChiron Super Sportの中間に位置する提案としてBugattiが仕上げたワンオフモデルで、2022年末に公開されました。8.0リッター4ターボW16の1,500 PS仕様に、15%クロスレシオ化された7速デュアルクラッチ、6,900 rpmのレブリミットを組み合わせます。固定式リヤウイングはボディに一体化され、この車だけの専用色Argent Atlantiqueで塗装。内装にはChironで初めて織物レザーが使われました。2023年2月1日、RM Sotheby's Parisで9,792,500ユーロで落札され、オークションで売られた新車として最高額となりました。", "布加迪 Chiron Profilée 是一款独一无二的定制车型，作为介于 Chiron Pur Sport 与 Chiron Super Sport 之间的方案于 2022 年底公布。它搭载 1,500 PS 版本的 8.0 升四涡轮 W16 发动机，匹配齿比缩短 15% 的 7 速双离合变速箱，转速可达 6,900 转/分。固定式尾翼与车身融为一体，专属车漆 Argent Atlantique 仅用于这一辆车，内饰也是 Chiron 上首次采用编织皮革。2023 年 2 月 1 日，该车在巴黎 RM Sotheby's 以 9,792,500 欧元成交，成为拍卖史上最贵的新车。", "시론 프로필레는 시론 퍼 스포츠와 시론 슈퍼 스포츠 사이를 잇는 제안으로 부가티가 완성한 단 한 대의 모델로, 2022년 말 공개됐습니다. 8.0리터 쿼드 터보 W16의 1,500PS 버전에 기어비를 15% 짧게 조정한 7단 듀얼 클러치와 6,900rpm의 회전 한계를 조합했습니다. 고정식 리어 윙은 차체와 일체형이며, 이 차에만 쓰인 전용 색상 아르장 아틀랑티크로 도장됐고 실내에는 시론 최초로 직조 가죽이 사용됐습니다. 2023년 2월 1일 파리 RM 소더비 경매에서 9,792,500유로에 낙찰되며 경매에 나온 신차 중 최고가를 기록했습니다.", "La Chiron Profilée est une Bugatti unique réalisée comme proposition entre la Chiron Pur Sport et la Chiron Super Sport, dévoilée fin 2022. Elle reprend le W16 8,0 litres quadri-turbo de 1 500 ch, une boîte double embrayage 7 rapports aux rapports raccourcis de 15 % et une zone rouge à 6 900 tr/min. Son aileron arrière fixe est intégré à la carrosserie peinte en Argent Atlantique, une teinte réservée à cet exemplaire, et l'habitacle est le premier Chiron habillé de cuir tissé. Le 1er février 2023 chez RM Sotheby's à Paris, la Chiron Profilée a été adjugée 9 792 500 euros, devenant la voiture neuve la plus chère jamais vendue aux enchères.", "El Chiron Profilée es un Bugatti único concebido como propuesta intermedia entre el Chiron Pur Sport y el Chiron Super Sport, presentado a finales de 2022. Usa la versión de 1.500 PS del W16 de 8,0 litros con cuatro turbos, un cambio de doble embrague de 7 velocidades con relaciones un 15% más cortas y un régimen máximo de 6.900 rpm. El alerón trasero fijo se integra en la carrocería pintada en Argent Atlantique, un color exclusivo de esta unidad, y el interior es el primer Chiron con cuero tejido. El 1 de febrero de 2023, en RM Sotheby's París, se vendió por 9.792.500 euros, convirtiéndose en el coche nuevo más valioso subastado jamás."],
    "Khoảng €9,79 triệu (giá đấu giá)": ["About €9.79 million (auction price)", "約979万ユーロ（落札価格）", "约 979 万欧元（拍卖成交价）", "약 979만 유로 (경매 낙찰가)", "Environ 9,79 millions d'euros (prix aux enchères)", "Unos 9,79 millones de euros (precio de subasta)"],
    "Giá trúng đấu giá tại RM Sotheby's Paris tháng 2/2023": ["Hammer price at RM Sotheby's Paris in February 2023", "2023年2月、RM Sotheby's Parisでの落札価格", "2023 年 2 月巴黎 RM Sotheby's 拍卖成交价", "2023년 2월 파리 RM 소더비 경매 낙찰가", "Prix d'adjudication chez RM Sotheby's Paris en février 2023", "Precio de adjudicación en RM Sotheby's París en febrero de 2023"],
    "2,3 giây": ["2.3 seconds", "2.3秒", "2.3 秒", "2.3초", "2,3 secondes", "2,3 segundos"],
    "5,5 giây": ["5.5 seconds", "5.5秒", "5.5 秒", "5.5초", "5,5 secondes", "5,5 segundos"],
    "12,4 giây": ["12.4 seconds", "12.4秒", "12.4 秒", "12.4초", "12,4 secondes", "12,4 segundos"],
    "Duy nhất 1 chiếc": ["One of one", "世界に1台", "全球唯一", "단 1대", "Exemplaire unique", "Unidad única"],
    "La Voiture Noire": ["La Voiture Noire", "La Voiture Noire", "La Voiture Noire", "La Voiture Noire", "La Voiture Noire", "La Voiture Noire"],
    "Xem thông số Bugatti La Voiture Noire": ["View Bugatti La Voiture Noire specifications", "Bugatti La Voiture Noireの仕様を見る", "查看布加迪 La Voiture Noire 参数", "부가티 라 부아튀르 누아르 제원 보기", "Voir les caractéristiques de la Bugatti La Voiture Noire", "Ver datos del Bugatti La Voiture Noire"],
    "Bugatti La Voiture Noire màu đen đỗ trước tòa nhà": ["Black Bugatti La Voiture Noire parked in front of a building", "建物の前で佇む黒いBugatti La Voiture Noire", "黑色布加迪 La Voiture Noire 停在大楼前", "건물 앞에 주차된 검은색 부가티 라 부아튀르 누아르", "Bugatti La Voiture Noire noire stationnée devant un bâtiment", "Bugatti La Voiture Noire negro estacionado frente a un edificio"],
    "Mẫu xe độc bản tri ân Type 57 SC Atlantic của Jean Bugatti, động cơ W16 1.500 mã lực và 6 ống xả.": ["A one-off tribute to Jean Bugatti's Type 57 SC Atlantic, with a 1,500 PS W16 and six exhausts.", "Jean BugattiのType 57 SC Atlanticに捧げるワンオフモデル。1,500馬力のW16と6本のエキゾーストを備えます。", "向 Jean Bugatti 的 Type 57 SC Atlantic 致敬的独一无二车型，搭载 1,500 马力 W16 发动机和六根排气管。", "장 부가티의 타입 57 SC 애틀랜틱에 바치는 단 한 대의 헌정 모델로, 1,500마력 W16과 여섯 개의 배기구를 갖췄습니다.", "Hommage unique à la Type 57 SC Atlantic de Jean Bugatti, avec un W16 de 1 500 ch et six échappements.", "Homenaje único al Type 57 SC Atlantic de Jean Bugatti, con un W16 de 1.500 CV y seis escapes."],
    "La Voiture Noire (“chiếc xe màu đen” trong tiếng Pháp) được Bugatti giới thiệu tại Geneva Motor Show 2019 nhân kỷ niệm 110 năm thành lập hãng, là mẫu xe độc bản kế thừa tên gọi của chiếc Type 57 SC Atlantic huyền thoại mà Jean Bugatti từng sở hữu. Thân xe kéo dài về phía sau với đường sống lưng chạy dọc như bản gốc, cụm đèn trước chế tác thủ công, cửa kính một mảnh và sáu ống xả xếp giữa. Động cơ W16 8.0L tăng áp kép cho công suất 1.500 PS và mô-men xoắn 1.600 Nm, kết hợp hộp số ly hợp kép 7 cấp cùng dẫn động bốn bánh. Giá công bố khi ra mắt là €11 triệu trước thuế; xe thuộc bộ sưu tập tư nhân và không được bán công khai.": ["La Voiture Noire (“the black car” in French) was unveiled at the 2019 Geneva Motor Show to celebrate Bugatti's 110th anniversary, a one-off that carries on the name of the legendary Type 57 SC Atlantic once owned by Jean Bugatti. Its elongated body ends in a dorsal seam running down the spine as on the original, with hand-crafted headlights, a single-piece glasshouse and six exhausts stacked in the centre. The 8.0-litre quad-turbo W16 delivers 1,500 PS and 1,600 Nm through a 7-speed dual-clutch gearbox and all-wheel drive. Its announced launch price was €11 million before taxes; the car belongs to a private collection and has never been offered publicly.", "La Voiture Noire（フランス語で「黒い車」）は、Bugatti創立110周年を記念して2019年ジュネーブモーターショーで発表されたワンオフモデルで、Jean Bugattiが所有していた伝説のType 57 SC Atlanticの名を継ぎます。後方へ長く伸びるボディにはオリジナルと同じ背骨状のラインが走り、手作りのヘッドライト、一枚ガラスのキャビン、中央に積まれた6本のエキゾーストを備えます。8.0リッター4ターボW16は1,500 PSと1,600 Nmを発揮し、7速デュアルクラッチと四輪駆動を組み合わせます。発表価格は税別1,100万ユーロ。個人コレクションに収まり、一般には販売されていません。", "La Voiture Noire（法语意为“黑色之车”）于 2019 年日内瓦车展亮相，纪念布加迪成立 110 周年，其名字继承自 Jean Bugatti 曾拥有的传奇车型 Type 57 SC Atlantic。修长的车身后部有一条贯穿脊线的背缝，致敬原作，并配有手工打造的前灯、一整块玻璃座舱以及居中叠放的六根排气管。8.0 升四涡轮 W16 发动机输出 1,500 PS 和 1,600 Nm，匹配 7 速双离合变速箱和四轮驱动。公布售价为 1,100 万欧元（税前）；该车现属私人收藏，从未公开出售。", "라 부아튀르 누아르(프랑스어로 ‘검은 차’)는 부가티 창립 110주년을 기념해 2019년 제네바 모터쇼에서 공개된 단 한 대의 모델로, 장 부가티가 소유했던 전설적인 타입 57 SC 애틀랜틱의 이름을 이어받았습니다. 뒤로 길게 뻗은 차체에는 원본처럼 등줄기를 따라 이어지는 센터 라인이 있고, 수작업 헤드램프, 한 장의 유리 캐빈, 가운데에 쌓아 올린 여섯 개의 배기구를 갖췄습니다. 8.0리터 쿼드 터보 W16은 1,500PS와 1,600Nm를 내며 7단 듀얼 클러치와 사륜구동을 조합합니다. 발표 가격은 세전 1,100만 유로였고, 이 차는 개인 컬렉션에 있어 공개적으로 판매된 적이 없습니다.", "La Voiture Noire (« la voiture noire » en français) a été dévoilée au Salon de Genève 2019 pour les 110 ans de Bugatti : un exemplaire unique qui reprend le nom de la légendaire Type 57 SC Atlantic ayant appartenu à Jean Bugatti. Sa carrosserie étirée se termine par une arête dorsale courant sur toute la ligne de toit, avec des phares façonnés à la main, une verrière d'une seule pièce et six sorties d'échappement empilées au centre. Le W16 8,0 litres quadri-turbo délivre 1 500 ch et 1 600 Nm via une boîte double embrayage 7 rapports et une transmission intégrale. Son prix annoncé était de 11 millions d'euros hors taxes ; la voiture appartient à une collection privée et n'a jamais été proposée publiquement.", "El La Voiture Noire (“el coche negro” en francés) se presentó en el Salón de Ginebra de 2019 por el 110.º aniversario de Bugatti: una unidad única que hereda el nombre del legendario Type 57 SC Atlantic que perteneció a Jean Bugatti. Su carrocería alargada termina en una costura dorsal que recorre la línea central como en el original, con faros hechos a mano, una cúpula de una sola pieza y seis escapes apilados en el centro. El W16 de 8,0 litros con cuatro turbos entrega 1.500 PS y 1.600 Nm mediante un cambio de doble embrague de 7 velocidades y tracción total. Su precio anunciado fue de 11 millones de euros antes de impuestos; pertenece a una colección privada y nunca se ha ofrecido públicamente."],
    "Khoảng €11 triệu trước thuế": ["About €11 million before tax", "税別約1,100万ユーロ", "税前约 1,100 万欧元", "세전 약 1,100만 유로", "Environ 11 millions d'euros hors taxes", "Unos 11 millones de euros antes de impuestos"],
    "Độc bản, lấy cảm hứng từ Type 57 SC Atlantic": ["One-off body inspired by the Type 57 SC Atlantic", "Type 57 SC Atlanticに着想を得たワンオフボディ", "以 Type 57 SC Atlantic 为灵感的独一无二车身", "타입 57 SC 애틀랜틱에서 영감을 받은 단 한 대의 차체", "Carrosserie unique inspirée de la Type 57 SC Atlantic", "Carrocería única inspirada en el Type 57 SC Atlantic"],
    "6 ống xả đặt giữa": ["Six centrally stacked exhausts", "中央に積まれた6本のエキゾースト", "居中叠放的六根排气管", "가운데에 쌓아 올린 여섯 개의 배기구", "Six sorties d'échappement empilées au centre", "Seis escapes apilados en el centro"],
    "MAYBACH · V12 TWIN-TURBO": ["MAYBACH · V12 TWIN-TURBO", "MAYBACH · V12ツインターボ", "MAYBACH · V12 双涡轮", "MAYBACH · V12 트윈 터보", "MAYBACH · V12 BITURBO", "MAYBACH · V12 BITURBO"],
    "Exelero": ["Exelero", "Exelero", "Exelero", "Exelero", "Exelero", "Exelero"],
    "Xem thông số Maybach Exelero": ["View Maybach Exelero specifications", "Maybach Exeleroの仕様を見る", "查看迈巴赫 Exelero 参数", "마이바흐 엑셀레로 제원 보기", "Voir les caractéristiques de la Maybach Exelero", "Ver datos del Maybach Exelero"],
    "Maybach Exelero màu đen đỗ trước cổng tòa nhà": ["Black Maybach Exelero parked in front of a landmark building", "歴史的建造物の前で佇む黒いMaybach Exelero", "黑色迈巴赫 Exelero 停在地标建筑前", "역사적 건물 앞에 주차된 검은색 마이바흐 엑셀레로", "Maybach Exelero noire stationnée devant un bâtiment emblématique", "Maybach Exelero negro estacionado frente a un edificio emblemático"],
    "V12 · 700 PS": ["V12 · 700 PS", "V12 · 700 PS", "V12 · 700 PS", "V12 · 700 PS", "V12 · 700 ch", "V12 · 700 PS"],
    "Coupé độc bản hợp tác cùng Fulda năm 2005, động cơ V12 700 mã lực từng đạt 351,45 km/h tại Nardò.": ["A one-off coupé built with tyre maker Fulda in 2005, whose 700 hp V12 once hit 351.45 km/h at Nardò.", "2005年にタイヤメーカーFuldaと共同で造られたワンオフクーペ。700馬力のV12でNardòにて351.45 km/hを記録しました。", "2005 年与轮胎厂商 Fulda 合作打造的唯一双门轿跑，700 马力 V12 发动机曾在 Nardò 跑出 351.45 公里/小时。", "2005년 타이어 업체 풀다와 함께 만든 단 한 대의 쿠페로, 700마력 V12 엔진으로 나르도에서 351.45km/h를 기록했습니다.", "Coupé unique réalisé avec le pneumaticien Fulda en 2005, dont le V12 de 700 ch a atteint 351,45 km/h à Nardò.", "Cupé único desarrollado junto al fabricante de neumáticos Fulda en 2005, cuyo V12 de 700 CV alcanzó 351,45 km/h en Nardò."],
    "Maybach Exelero là mẫu coupé hai chỗ độc bản do Maybach (DaimlerChrysler) hợp tác cùng hãng lốp Fulda thực hiện năm 2005, dựa trên nền Maybach 57 và được hãng Stola tại Torino chế tạo. Xe sinh ra để thử nghiệm dòng lốp tốc độ cao Fulda Carat Exelero 315/25 ZR23. Động cơ V12 5.9L tăng áp kép phát ra 700 PS và 1.020 Nm, đi kèm hộp số tự động 5 cấp dẫn động cầu sau. Ngày 1/5/2005, tay đua Klaus Ludwig lái Exelero đạt 351,45 km/h trên vòng thử nghiệm cao tốc Nardò, lập kỷ lục cho xe limousine trên lốp tiêu chuẩn. Hiện xe thuộc bộ sưu tập tư nhân và không có giá bán chính thức.": ["The Maybach Exelero is a one-off two-seat coupé created in 2005 by Maybach (DaimlerChrysler) together with tyre maker Fulda, based on the Maybach 57 and built by coachbuilder Stola of Turin. It was made to test the high-speed Fulda Carat Exelero 315/25 ZR23 tyres. Its 5.9-litre twin-turbo V12 produces 700 PS and 1,020 Nm through a 5-speed automatic to the rear wheels. On 1 May 2005 driver Klaus Ludwig reached 351.45 km/h at the Nardò high-speed ring, setting a record for limousines on standard tyres. The car is now in private hands and has no official sale price.", "Maybach Exeleroは、2005年にMaybach（DaimlerChrysler）がタイヤメーカーFuldaと共同で制作した2シーターのワンオフクーペで、Maybach 57をベースにトリノのStolaが仕上げました。高速タイヤFulda Carat Exelero 315/25 ZR23のテスト用に生まれました。5.9リッターのツインターボV12は700 PSと1,020 Nmを発し、5速ATで後輪を駆動します。2005年5月1日、ドライバーのKlaus LudwigがNardòの高速テストコースで351.45 km/hを記録し、標準タイヤを履くリムジンの世界記録を樹立しました。現在は個人のコレクションに収まり、公式な販売価格はありません。", "迈巴赫 Exelero 是 2005 年由迈巴赫（戴姆勒克莱斯勒）与轮胎厂商 Fulda 合作打造的双座唯一双门轿跑，基于迈巴赫 57，由都灵的 Stola 制造。它专为测试高速轮胎 Fulda Carat Exelero 315/25 ZR23 而生。5.9 升双涡轮 V12 发动机输出 700 PS 和 1,020 Nm，匹配 5 速自动变速箱驱动后轮。2005 年 5 月 1 日，车手 Klaus Ludwig 在 Nardò 高速测试场跑出 351.45 公里/小时，创下使用标准轮胎的豪华轿车纪录。该车现属私人收藏，没有官方售价。", "마이바흐 엑셀레로는 2005년 마이바흐(다임러크라이슬러)가 타이어 업체 풀다와 함께 만든 2인승 단 한 대의 쿠페로, 마이바흐 57을 기반으로 토리노의 스톨라가 제작했습니다. 고속 타이어 풀다 카라트 엑셀레로 315/25 ZR23을 시험하기 위해 태어났습니다. 5.9리터 트윈 터보 V12는 700PS와 1,020Nm를 내며 5단 자동변속기로 뒷바퀴를 굴립니다. 2005년 5월 1일 드라이버 클라우스 루트비히가 나르도 고속 시험장에서 351.45km/h를 기록해 표준 타이어를 낀 리무진 최고 속도 기록을 세웠습니다. 현재 개인 소장품이며 공식 판매 가격은 없습니다.", "La Maybach Exelero est un coupé deux places unique créé en 2005 par Maybach (DaimlerChrysler) avec le pneumaticien Fulda, sur base de Maybach 57 et construit par le carrossier Stola de Turin. Elle a été conçue pour tester les pneus haute vitesse Fulda Carat Exelero 315/25 ZR23. Son V12 5,9 litres biturbo développe 700 ch et 1 020 Nm, transmis aux roues arrière par une boîte automatique à 5 rapports. Le 1er mai 2005, le pilote Klaus Ludwig a atteint 351,45 km/h sur l'anneau de Nardò, établissant un record pour berlines chaussées de pneus de série. La voiture appartient aujourd'hui à une collection privée et n'a pas de prix de vente officiel.", "El Maybach Exelero es un cupé biplaza único creado en 2005 por Maybach (DaimlerChrysler) junto al fabricante de neumáticos Fulda, sobre la base del Maybach 57 y construido por el carrocero Stola de Turín. Nació para probar los neumáticos de alta velocidad Fulda Carat Exelero 315/25 ZR23. Su V12 de 5,9 litros biturbo entrega 700 PS y 1.020 Nm a través de un cambio automático de 5 velocidades hacia las ruedas traseras. El 1 de mayo de 2005, el piloto Klaus Ludwig alcanzó 351,45 km/h en el anillo de Nardò, logrando un récord para limusinas con neumáticos de serie. Hoy pertenece a una colección privada y no tiene precio de venta oficial."],
    "Nguồn chính thức: Mercedes-Benz Public Archive": ["Official source: Mercedes-Benz Public Archive", "公式情報: メルセデス・ベンツ パブリックアーカイブ", "官方资料：梅赛德斯-奔驰公共档案馆", "공식 출처: 메르세데스-벤츠 퍼블릭 아카이브", "Source officielle : Archives publiques Mercedes-Benz", "Fuente oficial: Archivo público de Mercedes-Benz"],
    "Xe độc bản; không có giá bán chính thức được công bố": ["One-off car; no official sale price has been announced", "ワンオフモデルのため公式な販売価格は公表されていません", "独一无二的车型，未公布官方售价", "단 한 대의 모델로 공식 판매 가격이 공개되지 않았습니다", "Voiture unique ; aucun prix de vente officiel n'a été annoncé", "Vehículo único; no se ha anunciado un precio de venta oficial"],
    "KM/H · KỶ LỤC TẠI NARDÒ (2005)": ["KM/H · RECORD SET AT NARDÒ (2005)", "km/h · Nardòでの記録（2005年）", "公里/小时 · 2005 年 Nardò 纪录", "km/h · 나르도 기록 (2005년)", "KM/H · RECORD ÉTABLI À NARDÒ (2005)", "KM/H · RÉCORD EN NARDÒ (2005)"],
    "700 PS": ["700 PS", "700 PS", "700 PS", "700 PS", "700 ch", "700 PS"],
    "4,4 giây": ["4.4 seconds", "4.4秒", "4.4 秒", "4.4초", "4,4 secondes", "4,4 segundos"],
    "V12 5.9L tăng áp kép": ["5.9L twin-turbo V12", "5.9L V12ツインターボ", "5.9 升双涡轮 V12", "5.9L V12 트윈 터보", "V12 5,9 L biturbo", "V12 5,9 L biturbo"],
    "5.908 cc": ["5,908 cc", "5,908 cc", "5,908 cc", "5,908 cc", "5 908 cm³", "5.908 cc"],
    "700 PS tại 5.000 vòng/phút": ["700 PS at 5,000 rpm", "5,000 rpmで700 PS", "5,000 转/分时 700 PS", "5,000rpm에서 700 PS", "700 ch à 5 000 tr/min", "700 PS a 5.000 rpm"],
    "1.020 Nm tại 2.500 vòng/phút": ["1,020 Nm at 2,500 rpm", "2,500 rpmで1,020 Nm", "2,500 转/分时 1,020 Nm", "2,500rpm에서 1,020 Nm", "1 020 Nm à 2 500 tr/min", "1.020 Nm a 2.500 rpm"],
    "Tự động 5 cấp": ["5-speed automatic", "5速AT", "5 速自动变速箱", "5단 자동변속기", "Automatique 5 rapports", "Automático de 5 velocidades"],
    "351,45 km/h tại Nardò (2005)": ["351.45 km/h at Nardò (2005)", "Nardòで351.45 km/h（2005年）", "2005 年在 Nardò 跑出 351.45 公里/小时", "나르도에서 351.45km/h (2005년)", "351,45 km/h à Nardò (2005)", "351,45 km/h en Nardò (2005)"],
    "Khoảng 2.665 kg": ["About 2,665 kg", "約2,665 kg", "约 2,665 千克", "약 2,665kg", "Environ 2 665 kg", "Unos 2.665 kg"],
    "5.890 × 2.140 × 1.390 mm": ["5,890 × 2,140 × 1,390 mm", "5,890 × 2,140 × 1,390 mm", "5,890 × 2,140 × 1,390 毫米", "5,890 × 2,140 × 1,390mm", "5 890 × 2 140 × 1 390 mm", "5.890 × 2.140 × 1.390 mm"],
    "3.390 mm": ["3,390 mm", "3,390 mm", "3,390 mm", "3,390 mm", "3 390 mm", "3.390 mm"],
    "Fulda Carat Exelero 315/25 ZR23": ["Fulda Carat Exelero 315/25 ZR23", "Fulda Carat Exelero 315/25 ZR23", "Fulda Carat Exelero 315/25 ZR23", "Fulda Carat Exelero 315/25 ZR23", "Fulda Carat Exelero 315/25 ZR23", "Fulda Carat Exelero 315/25 ZR23"],
    "Huayra Codalunga": ["Huayra Codalunga", "Huayra Codalunga", "Huayra Codalunga", "Huayra Codalunga", "Huayra Codalunga", "Huayra Codalunga"],
    "Xem thông số Pagani Huayra Codalunga": ["View Pagani Huayra Codalunga specifications", "Pagani Huayra Codalungaの仕様を見る", "查看帕加尼 Huayra Codalunga 参数", "파가니 와이라 코달룽가 제원 보기", "Voir les caractéristiques de la Pagani Huayra Codalunga", "Ver datos del Pagani Huayra Codalunga"],
    "Pagani Huayra Codalunga màu xanh bạc trong studio": ["Silver-blue Pagani Huayra Codalunga in a studio", "スタジオに佇むシルバーブルーのPagani Huayra Codalunga", "银蓝色帕加尼 Huayra Codalunga 在摄影棚中", "스튜디오에 있는 은청색 파가니 와이라 코달룽가", "Pagani Huayra Codalunga bleu argent dans un studio", "Pagani Huayra Codalunga azul plata en un estudio"],
    "V12 · 840 CV": ["V12 · 840 CV", "V12 · 840 CV", "V12 · 840 CV", "V12 · 840 CV", "V12 · 840 ch", "V12 · 840 CV"],
    "Phiên bản đuôi dài giới hạn 5 chiếc của Grandi Complicazioni, động cơ V12 tăng áp kép 840 mã lực.": ["A longtail limited to five units from Grandi Complicazioni, with an 840 CV twin-turbo V12.", "Grandi Complicazioniによる5台限定のロングテールモデル。840 CVのツインターボV12を搭載します。", "由 Grandi Complicazioni 打造的 5 辆限量长尾版本，搭载 840 CV 双涡轮 V12 发动机。", "그란디 콤플리카치오니가 만든 5대 한정 롱테일 모델로, 840CV 트윈 터보 V12 엔진을 갖췄습니다.", "Version longtail limitée à cinq exemplaires par Grandi Complicazioni, avec un V12 biturbo de 840 ch.", "Versión longtail limitada a cinco unidades por Grandi Complicazioni, con un V12 biturbo de 840 CV."],
    "Huayra Codalunga (tiếng Ý: “đuôi dài”) được Pagani giới thiệu tháng 6/2022 thông qua bộ phận Grandi Complicazioni, phát triển theo yêu cầu của hai khách hàng sưu tầm từ năm 2018. Lấy cảm hứng từ những xe đua đuôi dài tại Le Mans thập niên 1960, thân xe dài hơn Huayra Coupé 360 mm, nắp động cơ rộng hơn 3,7 m² và hệ thống xả bằng titan chỉ nặng 4,4 kg. Động cơ V12 6.0L tăng áp kép cho 840 CV và 1.100 Nm, hộp số tuần tự 7 cấp đặt ngang do Xtrac chế tạo. Chỉ 5 chiếc được sản xuất và đã bán hết, giá khởi điểm từ €7 triệu.": ["The Huayra Codalunga (“longtail” in Italian) was revealed by Pagani in June 2022 through its Grandi Complicazioni division, developed at the request of two collector clients from 2018. Inspired by Le Mans longtail racers of the 1960s, its body is 360 mm longer than the Huayra Coupé, the engine cover spans more than 3.7 m² and the titanium exhaust weighs just 4.4 kg. The 6.0-litre twin-turbo V12 produces 840 CV and 1,100 Nm, driving through a transverse 7-speed sequential gearbox by Xtrac. Only five were built, all sold, with prices starting from €7 million.", "Huayra Codalunga（イタリア語で「ロングテール」）は、Paganiが2022年6月にGrandi Complicazioni部門から発表したモデルで、2018年から2人のコレクター顧客の要望を受けて開発されました。1960年代のル・マン用ロングテールレーサーに着想を得て、ボディはHuayra Coupéより360 mm長く、エンジンカバーは3.7 m²超、チタン製エキゾーストはわずか4.4 kgです。6.0リッターのツインターボV12は840 CVと1,100 Nmを発し、Xtrac製の横置き7速シーケンシャルを組み合わせます。5台のみ生産され完売、価格は700万ユーロからでした。", "帕加尼 Huayra Codalunga（意大利语意为“长尾”）于 2022 年 6 月由 Grandi Complicazioni 部门推出，自 2018 年起应两位收藏家客户的要求开发。它灵感来自 1960 年代勒芒长尾赛车，车身比 Huayra Coupé 长 360 毫米，发动机盖面积超过 3.7 平方米，钛合金排气仅重 4.4 千克。6.0 升双涡轮 V12 发动机输出 840 CV 和 1,100 Nm，匹配 Xtrac 横置 7 速序列式变速箱。全球仅生产 5 辆并全部售罄，起价 700 万欧元。", "와이라 코달룽가(이탈리아어로 ‘롱테일’)는 파가니가 2022년 6월 그란디 콤플리카치오니 부문을 통해 공개한 모델로, 2018년부터 두 수집가 고객의 요청으로 개발됐습니다. 1960년대 르망 롱테일 레이서에서 영감을 받아 차체가 와이라 쿠페보다 360mm 길고, 엔진 커버 면적은 3.7㎡를 넘으며 티타늄 배기 시스템은 4.4kg에 불과합니다. 6.0리터 트윈 터보 V12는 840CV와 1,100Nm를 내고 Xtrac의 가로 배치 7단 시퀀셜 변속기를 씁니다. 단 5대만 제작되어 모두 팔렸고 가격은 700만 유로부터였습니다.", "La Huayra Codalunga (« longue queue » en italien) a été présentée par Pagani en juin 2022 via sa division Grandi Complicazioni, développée à la demande de deux clients collectionneurs depuis 2018. Inspirée des longtails du Mans des années 1960, sa carrosserie dépasse de 360 mm celle de la Huayra Coupé, le capot moteur couvre plus de 3,7 m² et l'échappement en titane ne pèse que 4,4 kg. Le V12 6,0 litres biturbo développe 840 ch et 1 100 Nm, transmis par une boîte séquentielle transversale à 7 rapports signée Xtrac. Cinq exemplaires seulement ont été produits, tous vendus, à partir de 7 millions d'euros.", "El Huayra Codalunga (“cola larga” en italiano) fue presentado por Pagani en junio de 2022 a través de su división Grandi Complicazioni, desarrollado a petición de dos clientes coleccionistas desde 2018. Inspirado en los longtail de Le Mans de los años 1960, su carrocería es 360 mm más larga que la del Huayra Coupé, el capó motor supera los 3,7 m² y el escape de titanio pesa solo 4,4 kg. El V12 de 6,0 litros biturbo entrega 840 CV y 1.100 Nm mediante una caja secuencial transversal de 7 velocidades de Xtrac. Solo se fabricaron cinco unidades, todas vendidas, desde 7 millones de euros."],
    "Từ khoảng €7 triệu (giá khởi điểm)": ["From about €7 million (starting price)", "約700万ユーロから（開始価格）", "约 700 万欧元起（起售价）", "약 700만 유로부터 (시작 가격)", "À partir d'environ 7 millions d'euros (prix de départ)", "Desde unos 7 millones de euros (precio de partida)"],
    "840 CV": ["840 CV", "840 CV", "840 CV", "840 CV", "840 ch", "840 CV"],
    "840 CV tại 5.900 vòng/phút": ["840 CV at 5,900 rpm", "5,900 rpmで840 CV", "5,900 转/分时 840 CV", "5,900rpm에서 840 CV", "840 ch à 5 900 tr/min", "840 CV a 5.900 rpm"],
    "1.100 Nm tại 2.000–5.600 vòng/phút": ["1,100 Nm at 2,000–5,600 rpm", "2,000–5,600 rpmで1,100 Nm", "2,000–5,600 转/分时 1,100 Nm", "2,000–5,600rpm에서 1,100 Nm", "1 100 Nm de 2 000 à 5 600 tr/min", "1.100 Nm de 2.000 a 5.600 rpm"],
    "Tuần tự 7 cấp Xtrac": ["7-speed Xtrac sequential", "Xtrac 7速シーケンシャル", "Xtrac 7 速序列式", "Xtrac 7단 시퀀셜", "Séquentielle Xtrac 7 rapports", "Secuencial Xtrac de 7 velocidades"],
    "Khoảng 1.280 kg": ["About 1,280 kg", "約1,280 kg", "约 1,280 千克", "약 1,280kg", "Environ 1 280 kg", "Unos 1.280 kg"],
    "2.795 mm": ["2,795 mm", "2,795 mm", "2,795 mm", "2,795 mm", "2 795 mm", "2.795 mm"],
    "SP AUTOMOTIVE · V10 TWIN-TURBO": ["SP AUTOMOTIVE · V10 TWIN-TURBO", "SP AUTOMOTIVE · V10ツインターボ", "SP AUTOMOTIVE · V10 双涡轮", "SP AUTOMOTIVE · V10 트윈 터보", "SP AUTOMOTIVE · V10 BITURBO", "SP AUTOMOTIVE · V10 BITURBO"],
    "Chaos": ["Chaos", "Chaos", "Chaos", "Chaos", "Chaos", "Chaos"],
    "Xem thông số SP Automotive Chaos": ["View SP Automotive Chaos specifications", "SP Automotive Chaosの仕様を見る", "查看 SP Automotive Chaos 参数", "SP 오토모티브 카오스 제원 보기", "Voir les caractéristiques de la SP Automotive Chaos", "Ver datos del SP Automotive Chaos"],
    "SP Automotive Chaos màu xám trong nhà xưởng": ["Grey SP Automotive Chaos inside a workshop", "工場内に佇むグレーのSP Automotive Chaos", "灰色 SP Automotive Chaos 在车间内", "작업장 안에 있는 회색 SP 오토모티브 카오스", "SP Automotive Chaos grise dans un atelier", "SP Automotive Chaos gris dentro de un taller"],
    "V10 · 3.065 HP": ["V10 · 3,065 HP", "V10 · 3,065 HP", "V10 · 3,065 HP", "V10 · 3,065 HP", "V10 · 3 065 ch", "V10 · 3.065 HP"],
    "Siêu xe “ultracar” của Hy Lạp với động cơ V10 tăng áp kép, bản Zero Gravity công bố tới 3.065 mã lực.": ["A Greek “ultracar” with a twin-turbo V10; the Zero Gravity version claims up to 3,065 hp.", "ツインターボV10を積むギリシャの「ウルトラカー」。Zero Gravity仕様は3,065馬力を公表しています。", "搭载双涡轮 V10 的希腊“超跑”，Zero Gravity 版本公布最高 3,065 马力。", "트윈 터보 V10을 얹은 그리스의 ‘울트라카’로, 제로 그래비티 버전은 최고 3,065마력을 공개했습니다.", "Une « ultracar » grecque à V10 biturbo ; la version Zero Gravity annonce jusqu'à 3 065 ch.", "Un “ultracoche” griego con V10 biturbo; la versión Zero Gravity anuncia hasta 3.065 hp."],
    "SP Automotive Chaos do Spyros Panopoulos Automotive (Athens, Hy Lạp) giới thiệu ngày 1/11/2021, hướng tới vai trò “ultracar” đầu tiên của Hy Lạp. Xe dùng động cơ V10 4.0L tăng áp kép với hai phiên bản: Earth công bố khoảng 2.049 mã lực, Zero Gravity bổ sung hệ hybrid và công bố tới 3.065 mã lực, vòng tua tối đa 12.200 vòng/phút. Thân xe bằng carbon, Zylon và kevlar, khung liền khối Zylon cùng nhiều chi tiết in 3D. Hãng công bố tăng tốc 0–100 km/h trong 1,55 giây (bản Zero Gravity) và tốc độ trên 500 km/h, giá từ €5,5 triệu đến €12,4 triệu. Các con số này do hãng công bố và chưa được kiểm chứng độc lập.": ["The SP Automotive Chaos was unveiled on 1 November 2021 by Spyros Panopoulos Automotive (Athens, Greece), aiming to be Greece's first “ultracar”. It uses a 4.0-litre twin-turbo V10 in two versions: Earth, claimed at about 2,049 hp, and Zero Gravity, which adds hybrid assistance and claims up to 3,065 hp with a 12,200 rpm redline. The body combines carbon, Zylon and Kevlar around a Zylon monocoque, with many 3D-printed parts. The company claims 0–100 km/h in 1.55 seconds (Zero Gravity) and a top speed above 500 km/h, with prices from €5.5 million to €12.4 million. These figures are manufacturer claims and have not been independently verified.", "SP Automotive Chaosは、Spyros Panopoulos Automotive（ギリシャ・アテネ）が2021年11月1日に発表した、ギリシャ初の「ウルトラカー」を目指すモデルです。4.0リッターのツインターボV10を搭載し、約2,049馬力を公表するEarthと、ハイブリッドを追加して最大3,065馬力・最高回転数12,200 rpmを公表するZero Gravityの2仕様があります。ボディはカーボン、Zylon、ケブラーで構成され、Zylon製モノコックに3Dプリント部品を多数採用。0–100 km/hは1.55秒（Zero Gravity）、最高速度は500 km/h超と公表され、価格は550万〜1,240万ユーロです。これらの数値はメーカー公表値であり、独立した検証はされていません。", "SP Automotive Chaos 由 Spyros Panopoulos Automotive（希腊雅典）于 2021 年 11 月 1 日发布，目标是成为希腊首款“超跑”。它搭载 4.0 升双涡轮 V10 发动机，分为两个版本：Earth 公布约 2,049 马力；Zero Gravity 增加混合动力辅助，公布最高 3,065 马力，红线转速 12,200 转/分。车身由碳纤维、Zylon 和凯夫拉构成，采用 Zylon 单体壳并大量使用 3D 打印部件。厂方公布 0–100 公里/小时加速 1.55 秒（Zero Gravity），最高时速超过 500 公里/小时，售价 550 万至 1,240 万欧元。这些数据均为厂方公布，尚未经过独立验证。", "SP 오토모티브 카오스는 스파이로스 파노풀루스 오토모티브(그리스 아테네)가 2021년 11월 1일 공개한 모델로, 그리스 최초의 ‘울트라카’를 목표로 합니다. 4.0리터 트윈 터보 V10 엔진을 쓰며, 약 2,049마력을 공개한 Earth와 하이브리드 보조를 더해 최고 3,065마력, 12,200rpm의 회전 한계를 공개한 Zero Gravity 두 가지 버전이 있습니다. 차체는 카본, 자일론, 케블라로 구성되고 자일론 모노코크에 3D 프린팅 부품을 다수 사용합니다. 제조사는 0–100km/h 1.55초(제로 그래비티), 최고 속도 500km/h 초과를 공개했으며 가격은 550만~1,240만 유로입니다. 이 수치들은 제조사 발표치로 독립 검증을 거치지 않았습니다.", "L'SP Automotive Chaos a été dévoilée le 1er novembre 2021 par Spyros Panopoulos Automotive (Athènes, Grèce), avec l'ambition d'être la première « ultracar » grecque. Elle utilise un V10 4,0 litres biturbo en deux versions : Earth, annoncée à environ 2 049 ch, et Zero Gravity, qui ajoute une assistance hybride et annonce jusqu'à 3 065 ch avec une zone rouge à 12 200 tr/min. La carrosserie associe carbone, Zylon et Kevlar autour d'une monocoque en Zylon, avec de nombreuses pièces imprimées en 3D. Le constructeur annonce un 0 à 100 km/h en 1,55 s (Zero Gravity) et plus de 500 km/h en pointe, pour un prix de 5,5 à 12,4 millions d'euros. Ces chiffres sont des déclarations du constructeur, non vérifiées indépendamment.", "El SP Automotive Chaos se presentó el 1 de noviembre de 2021 por Spyros Panopoulos Automotive (Atenas, Grecia), con la ambición de ser el primer “ultracoche” griego. Utiliza un V10 de 4,0 litros biturbo en dos versiones: Earth, anunciada en unos 2.049 hp, y Zero Gravity, que añade asistencia híbrida y anuncia hasta 3.065 hp con un régimen máximo de 12.200 rpm. La carrocería combina carbono, Zylon y Kevlar sobre un monocasco de Zylon, con numerosas piezas impresas en 3D. La marca anuncia de 0 a 100 km/h en 1,55 s (Zero Gravity) y más de 500 km/h de velocidad punta, con precios de 5,5 a 12,4 millones de euros. Estas cifras son declaraciones del fabricante y no han sido verificadas de forma independiente."],
    "Nguồn chính thức: SP Automotive": ["Official source: SP Automotive", "公式情報: SP Automotive", "官方资料：SP Automotive", "공식 출처: SP Automotive", "Source officielle : SP Automotive", "Fuente oficial: SP Automotive"],
    "Từ khoảng €5,5 triệu (bản Earth)": ["From about €5.5 million (Earth version)", "約550万ユーロから（Earth仕様）", "约 550 万欧元起（Earth 版本）", "약 550만 유로부터 (Earth 버전)", "À partir d'environ 5,5 millions d'euros (version Earth)", "Desde unos 5,5 millones de euros (versión Earth)"],
    "Giá hãng công bố: bản Zero Gravity lên tới €12,4 triệu": ["Manufacturer price: the Zero Gravity version reaches €12.4 million", "メーカー公表価格：Zero Gravity仕様は最大1,240万ユーロ", "厂方售价：Zero Gravity 版本高达 1,240 万欧元", "제조사 가격: 제로 그래비티 버전은 최대 1,240만 유로", "Prix constructeur : la version Zero Gravity atteint 12,4 millions d'euros", "Precio del fabricante: la versión Zero Gravity llega a 12,4 millones de euros"],
    "KM/H · HÃNG CÔNG BỐ, CHƯA KIỂM CHỨNG": ["KM/H · MANUFACTURER CLAIM, UNVERIFIED", "km/h · メーカー公表値（未検証）", "公里/小时 · 厂方公布，未经独立验证", "km/h · 제조사 발표, 미검증", "KM/H · DONNÉE CONSTRUCTEUR NON VÉRIFIÉE", "KM/H · DATO DEL FABRICANTE SIN VERIFICAR"],
    "2.049 HP (Earth) · 3.065 HP (Zero Gravity)": ["2,049 HP (Earth) · 3,065 HP (Zero Gravity)", "2,049 HP（Earth）· 3,065 HP（Zero Gravity）", "2,049 HP（Earth）· 3,065 HP（Zero Gravity）", "2,049 HP (Earth) · 3,065 HP (Zero Gravity)", "2 049 ch (Earth) · 3 065 ch (Zero Gravity)", "2.049 hp (Earth) · 3.065 hp (Zero Gravity)"],
    "1,9 giây (hãng công bố)": ["1.9 seconds (manufacturer claim)", "1.9秒（メーカー公表）", "1.9 秒（厂方公布）", "1.9초 (제조사 발표)", "1,9 s (données constructeur)", "1,9 s (dato del fabricante)"],
    "V10 4.0L tăng áp kép": ["4.0L twin-turbo V10", "4.0L V10ツインターボ", "4.0 升双涡轮 V10", "4.0L V10 트윈 터보", "V10 4,0 L biturbo", "V10 4,0 L biturbo"],
    "3.956 cc": ["3,956 cc", "3,956 cc", "3,956 cc", "3,956 cc", "3 956 cm³", "3.956 cc"],
    "1.389 Nm (Earth) · 1.984 Nm (Zero Gravity)": ["1,389 Nm (Earth) · 1,984 Nm (Zero Gravity)", "1,389 Nm（Earth）· 1,984 Nm（Zero Gravity）", "1,389 Nm（Earth）· 1,984 Nm（Zero Gravity）", "1,389 Nm (Earth) · 1,984 Nm (Zero Gravity)", "1 389 Nm (Earth) · 1 984 Nm (Zero Gravity)", "1.389 Nm (Earth) · 1.984 Nm (Zero Gravity)"],
    "12.200 vòng/phút (Zero Gravity)": ["12,200 rpm (Zero Gravity)", "12,200 rpm（Zero Gravity）", "12,200 转/分（Zero Gravity）", "12,200rpm (Zero Gravity)", "12 200 tr/min (Zero Gravity)", "12.200 rpm (Zero Gravity)"],
    "Ly hợp kép 7 cấp (Earth) · 8 cấp (Zero Gravity)": ["7-speed dual-clutch (Earth) · 8-speed (Zero Gravity)", "7速デュアルクラッチ（Earth）· 8速（Zero Gravity）", "7 速双离合（Earth）· 8 速（Zero Gravity）", "7단 듀얼 클러치 (Earth) · 8단 (Zero Gravity)", "Double embrayage 7 rapports (Earth) · 8 rapports (Zero Gravity)", "Doble embrague de 7 velocidades (Earth) · 8 velocidades (Zero Gravity)"],
    "1,9 giây (Earth) · 1,55 giây (Zero Gravity)": ["1.9 seconds (Earth) · 1.55 seconds (Zero Gravity)", "1.9秒（Earth）· 1.55秒（Zero Gravity）", "1.9 秒（Earth）· 1.55 秒（Zero Gravity）", "1.9초 (Earth) · 1.55초 (Zero Gravity)", "1,9 s (Earth) · 1,55 s (Zero Gravity)", "1,9 s (Earth) · 1,55 s (Zero Gravity)"],
    "Trên 500 km/h (hãng công bố)": ["Over 500 km/h (manufacturer claim)", "500 km/h超（メーカー公表）", "超过 500 公里/小时（厂方公布）", "500km/h 초과 (제조사 발표)", "Plus de 500 km/h (données constructeur)", "Más de 500 km/h (dato del fabricante)"],
    "Khoảng 1.388 kg (Earth) · 1.272 kg (Zero Gravity)": ["About 1,388 kg (Earth) · 1,272 kg (Zero Gravity)", "約1,388 kg（Earth）· 1,272 kg（Zero Gravity）", "约 1,388 千克（Earth）· 1,272 千克（Zero Gravity）", "약 1,388kg (Earth) · 1,272kg (Zero Gravity)", "Environ 1 388 kg (Earth) · 1 272 kg (Zero Gravity)", "Unos 1.388 kg (Earth) · 1.272 kg (Zero Gravity)"],
    "5.053 × 2.068 × 1.121 mm": ["5,053 × 2,068 × 1,121 mm", "5,053 × 2,068 × 1,121 mm", "5,053 × 2,068 × 1,121 毫米", "5,053 × 2,068 × 1,121mm", "5 053 × 2 068 × 1 121 mm", "5.053 × 2.068 × 1.121 mm"],
    "2.854 mm": ["2,854 mm", "2,854 mm", "2,854 mm", "2,854 mm", "2 854 mm", "2.854 mm"],
    "Tối đa 100 chiếc (dự kiến)": ["Up to 100 units (planned)", "最大100台（予定）", "最多 100 辆（计划）", "최대 100대 (예정)", "Jusqu'à 100 exemplaires (prévu)", "Hasta 100 unidades (previsto)"],
    "Thông số do hãng công bố, chưa được kiểm chứng độc lập": ["Manufacturer-claimed figures, not independently verified", "メーカー公表値であり、独立した検証はされていません", "厂方公布数据，尚未经过独立验证", "제조사 발표 수치이며 독립 검증되지 않았습니다", "Données constructeur non vérifiées indépendamment", "Datos del fabricante no verificados de forma independiente"],
    "ROLLS-ROYCE · V12": ["ROLLS-ROYCE · V12", "ROLLS-ROYCE · V12", "ROLLS-ROYCE · V12", "ROLLS-ROYCE · V12", "ROLLS-ROYCE · V12", "ROLLS-ROYCE · V12"],
    "Sweptail": ["Sweptail", "Sweptail", "Sweptail", "Sweptail", "Sweptail", "Sweptail"],
    "Xem thông số Rolls-Royce Sweptail": ["View Rolls-Royce Sweptail specifications", "Rolls-Royce Sweptailの仕様を見る", "查看劳斯莱斯 Sweptail 参数", "롤스로이스 스웹테일 제원 보기", "Voir les caractéristiques de la Rolls-Royce Sweptail", "Ver datos del Rolls-Royce Sweptail"],
    "Rolls-Royce Sweptail màu xanh đen trên đường đá": ["Dark blue Rolls-Royce Sweptail on a cobbled road", "石畳の道に佇む濃紺のRolls-Royce Sweptail", "深蓝色劳斯莱斯 Sweptail 停在石板路上", "자갈길에 있는 짙은 파란색 롤스로이스 스웹테일", "Rolls-Royce Sweptail bleu foncé sur une route pavée", "Rolls-Royce Sweptail azul oscuro sobre un camino adoquinado"],
    "V12 · 453 HP": ["V12 · 453 bhp", "V12 · 453 bhp", "V12 · 453 马力", "V12 · 453마력", "V12 · 453 ch", "V12 · 453 hp"],
    "Coupé coachbuilt độc bản dựa trên Phantom Coupé, ra mắt tại Villa d'Este 2017 với mui kính toàn cảnh.": ["A one-off coachbuilt coupé based on the Phantom Coupé, unveiled at Villa d'Este in 2017 with a panoramic glass roof.", "Phantom Coupéをベースにしたワンオフのコーチビルトクーペ。2017年にVilla d'Esteで発表され、全面ガラスルーフを備えます。", "基于 Phantom Coupé 打造的独一无二定制双门轿跑，2017 年在 Villa d'Este 亮相，配有全景玻璃车顶。", "팬텀 쿠페를 기반으로 한 단 한 대의 코치빌트 쿠페로, 2017년 빌라 데스테에서 파노라마 유리 루프와 함께 공개됐습니다.", "Coupé coachbuilt unique basé sur la Phantom Coupé, dévoilé à Villa d'Este en 2017 avec un toit vitré panoramique.", "Cupé coachbuilt único basado en el Phantom Coupé, presentado en Villa d'Este en 2017 con techo de cristal panorámico."],
    "Rolls-Royce Sweptail là mẫu xe coachbuilt trọn gói đầu tiên của hãng trong khoảng 70 năm, được một khách hàng đặt từ năm 2013 và hoàn thiện sau bốn năm. Xe ra mắt tại Concorso d'Eleganza Villa d'Este ngày 27/5/2017, dựa trên nền Phantom Coupé với động cơ V12 6.75L hút khí tự nhiên 453 mã lực và hộp số tự động 8 cấp ZF. Thiết kế lấy cảm hứng từ xe coachbuilt thập niên 1920–1930 và du thuyền đua: mui kính toàn cảnh, đuôi vuốt dài “swept tail” và thân xe phủ kín xuống gầm. Rolls-Royce không công bố giá; báo chí ước tính khoảng 10 triệu bảng Anh.": ["The Rolls-Royce Sweptail is the marque's first full coachbuilt car in around 70 years, commissioned by a client in 2013 and completed four years later. It was unveiled at the Concorso d'Eleganza Villa d'Este on 27 May 2017, based on the Phantom Coupé with a naturally aspirated 6.75-litre V12 of 453 bhp and a ZF 8-speed automatic. Its design draws on 1920s–1930s coachbuilt Rolls-Royces and racing yachts: a panoramic glass roof, a long swept tail and bodywork wrapping under the car. Rolls-Royce has not published a price; media reports estimate around £10 million.", "Rolls-Royce Sweptailは、同社が約70年ぶりに手がけたフルコーチビルトモデルで、2013年に顧客から依頼を受けて4年がかりで完成しました。2017年5月27日にConcorso d'Eleganza Villa d'Esteで発表され、Phantom Coupéをベースに自然吸気6.75リッターV12（453 bhp）とZF製8速ATを搭載します。デザインは1920〜30年代のコーチビルトRolls-Royceとレーシングヨットに着想を得て、パノラマガラスルーフ、長く伸びるスウェプトテール、車体下部まで回り込むボディが特徴です。価格は非公表で、報道では約1,000万ポンドと推定されています。", "劳斯莱斯 Sweptail 是该品牌约 70 年来首款完整定制（coachbuilt）车型，2013 年由一位客户委托，历时四年完成。它于 2017 年 5 月 27 日在 Concorso d'Eleganza Villa d'Este 亮相，基于 Phantom Coupé，搭载 453 bhp 的 6.75 升自然吸气 V12 发动机和 ZF 8 速自动变速箱。设计灵感来自 1920–1930 年代的定制劳斯莱斯与竞速游艇：全景玻璃车顶、修长下扫的车尾，以及包覆至车底的流畅车身。劳斯莱斯未公布价格，媒体估计约 1,000 万英镑。", "롤스로이스 스웹테일은 약 70년 만에 브랜드가 선보인 완전한 코치빌트 모델로, 2013년 한 고객의 의뢰로 시작해 4년 만에 완성됐습니다. 2017년 5월 27일 콘코르소 델레간차 빌라 데스테에서 공개됐으며, 팬텀 쿠페를 기반으로 453bhp의 6.75리터 자연흡기 V12와 ZF 8단 자동변속기를 탑재했습니다. 디자인은 1920~30년대 코치빌트 롤스로이스와 레이싱 요트에서 영감을 받아 파노라마 유리 루프, 길게 뻗은 스웹트 테일, 차체 아래까지 감싸는 바디를 갖췄습니다. 가격은 공개되지 않았고 언론은 약 1,000만 파운드로 추정합니다.", "La Rolls-Royce Sweptail est la première voiture entièrement coachbuilt de la marque depuis environ 70 ans, commandée par un client en 2013 et achevée quatre ans plus tard. Elle a été dévoilée au Concorso d'Eleganza Villa d'Este le 27 mai 2017, sur base de Phantom Coupé avec un V12 6,75 litres atmosphérique de 453 ch et une boîte automatique ZF à 8 rapports. Son design s'inspire des Rolls-Royce coachbuilt des années 1920-1930 et des yachts de course : toit vitré panoramique, longue queue filante et carrosserie enveloppant le soubassement. Rolls-Royce n'a pas publié de prix ; la presse évoque environ 10 millions de livres.", "El Rolls-Royce Sweptail es el primer coche completamente coachbuilt de la marca en unos 70 años, encargado por un cliente en 2013 y terminado cuatro años después. Se presentó en el Concorso d'Eleganza Villa d'Este el 27 de mayo de 2017, basado en el Phantom Coupé con un V12 de 6,75 litros atmosférico de 453 hp y un cambio automático ZF de 8 velocidades. Su diseño se inspira en los Rolls-Royce coachbuilt de los años 1920-1930 y en los yates de regata: techo panorámico de cristal, una larga cola barrida y carrocería que envuelve hasta los bajos. Rolls-Royce no ha publicado precio; la prensa estima unos 10 millones de libras."],
    "Nguồn chính thức: Rolls-Royce Newsroom": ["Official source: Rolls-Royce Newsroom", "公式情報: Rolls-Royce Newsroom", "官方资料：劳斯莱斯新闻中心", "공식 출처: 롤스로이스 뉴스룸", "Source officielle : Rolls-Royce Newsroom", "Fuente oficial: Rolls-Royce Newsroom"],
    "Xe độc bản; giá báo chí ước tính khoảng £10 triệu": ["One-off car; media reports estimate around £10 million", "ワンオフモデル。報道では約1,000万ポンドと推定", "独一无二的车型；媒体估计约 1,000 万英镑", "단 한 대의 모델로 언론은 약 1,000만 파운드로 추정", "Voiture unique ; la presse estime environ 10 millions de livres", "Vehículo único; la prensa estima unos 10 millones de libras"],
    "453 mã lực": ["453 bhp", "453 bhp", "453 马力", "453마력", "453 ch", "453 hp"],
    "V12 6.75L hút khí tự nhiên": ["6.75L naturally aspirated V12", "6.75L自然吸気V12", "6.75 升自然吸气 V12", "6.75L 자연흡기 V12", "V12 6,75 L atmosphérique", "V12 6,75 L atmosférico"],
    "6.749 cc": ["6,749 cc", "6,749 cc", "6,749 cc", "6,749 cc", "6 749 cm³", "6.749 cc"],
    "720 Nm": ["720 Nm", "720 Nm", "720 Nm", "720 Nm", "720 Nm", "720 Nm"],
    "Tự động 8 cấp ZF": ["ZF 8-speed automatic", "ZF製8速AT", "ZF 8 速自动变速箱", "ZF 8단 자동변속기", "Automatique ZF 8 rapports", "Automático ZF de 8 velocidades"],
    "Khoảng 241 km/h (giới hạn)": ["About 241 km/h (limited)", "約241 km/h（リミッター）", "约 241 公里/小时（限速）", "약 241km/h (제한)", "Environ 241 km/h (bridée)", "Unos 241 km/h (limitada)"],
    "Coupé coachbuilt 2 chỗ, mui kính toàn cảnh": ["Two-seat coachbuilt coupé with a panoramic glass roof", "2シーターのコーチビルトクーペ、パノラマガラスルーフ", "双座定制双门轿跑，全景玻璃车顶", "2인승 코치빌트 쿠페, 파노라마 유리 루프", "Coupé coachbuilt deux places à toit vitré panoramique", "Cupé coachbuilt biplaza con techo panorámico de cristal"],
    "Rolls-Royce Phantom Coupé": ["Rolls-Royce Phantom Coupé", "Rolls-Royce Phantom Coupé", "Rolls-Royce Phantom Coupé", "Rolls-Royce Phantom Coupé", "Rolls-Royce Phantom Coupé", "Rolls-Royce Phantom Coupé"],
    "ROLLS-ROYCE · V12 TWIN-TURBO": ["ROLLS-ROYCE · V12 TWIN-TURBO", "ROLLS-ROYCE · V12ツインターボ", "ROLLS-ROYCE · V12 双涡轮", "ROLLS-ROYCE · V12 트윈 터보", "ROLLS-ROYCE · V12 BITURBO", "ROLLS-ROYCE · V12 BITURBO"],
    "Boat Tail": ["Boat Tail", "Boat Tail", "Boat Tail", "Boat Tail", "Boat Tail", "Boat Tail"],
    "Xem thông số Rolls-Royce Boat Tail": ["View Rolls-Royce Boat Tail specifications", "Rolls-Royce Boat Tailの仕様を見る", "查看劳斯莱斯 Boat Tail 参数", "롤스로이스 보트 테일 제원 보기", "Voir les caractéristiques de la Rolls-Royce Boat Tail", "Ver datos del Rolls-Royce Boat Tail"],
    "Rolls-Royce Boat Tail màu xanh dương trong studio": ["Blue Rolls-Royce Boat Tail in a studio", "スタジオに佇むブルーのRolls-Royce Boat Tail", "蓝色劳斯莱斯 Boat Tail 在摄影棚中", "스튜디오에 있는 파란색 롤스로이스 보트 테일", "Rolls-Royce Boat Tail bleue dans un studio", "Rolls-Royce Boat Tail azul en un estudio"],
    "V12 · 563 HP": ["V12 · 563 bhp", "V12 · 563 bhp", "V12 · 563 马力", "V12 · 563마력", "V12 · 563 ch", "V12 · 563 hp"],
    "Roadster coachbuilt 3 chiếc với phần đuôi mở kiểu cánh bướm thành khu vực tiệc ngoài trời.": ["A coachbuilt roadster limited to three units, whose butterfly rear deck opens into an outdoor hosting suite.", "3台限定のコーチビルトロードスター。蝶のように開くリヤデッキが屋外ホスティングスペースになります。", "限量 3 辆的定制敞篷跑车，蝴蝶式开启的尾部甲板可变身户外休闲套件。", "3대 한정 코치빌트 로드스터로, 나비처럼 열리는 리어 데크가 야외 호스팅 공간으로 변신합니다.", "Roadster coachbuilt limité à trois exemplaires, dont le pont arrière papillon s'ouvre en suite de réception en plein air.", "Roadster coachbuilt limitado a tres unidades, cuyo capó trasero tipo mariposa se abre en un espacio de recepción al aire libre."],
    "Rolls-Royce Boat Tail là mẫu coachbuilt thứ hai của hãng trong thời kỳ Goodwood, ra mắt ngày 27/5/2021 và mở ra bộ phận Rolls-Royce Coachbuild. Xe dựng trên nền Architecture of Luxury của Phantom với động cơ V12 6.75L tăng áp kép 563 mã lực, 900 Nm, hộp số tự động 8 cấp ZF dẫn động cầu sau. Thân xe làm thủ công từ nhôm với 1.813 chi tiết chế tạo riêng, lấy cảm hứng từ du thuyền J-Class thập niên 1930. Cánh đuôi sau mở kiểu cánh bướm để lộ khu vực hosting suite cùng cặp đồng hồ Bovet đặt riêng. Có tổng cộng 3 chiếc được chế tạo cho 3 khách hàng; báo chí ước tính giá khoảng 28 triệu USD mỗi chiếc.": ["The Rolls-Royce Boat Tail is the marque's second Goodwood-era coachbuilt model, unveiled on 27 May 2021 and the first to open the Rolls-Royce Coachbuild department. It is built on the Phantom's Architecture of Luxury with a 6.75-litre twin-turbo V12 of 563 bhp and 900 Nm, a ZF 8-speed automatic and rear-wheel drive. Its body is hand-formed from aluminium with 1,813 bespoke parts, inspired by 1930s J-Class yachts. The butterfly rear deck reveals a hosting suite with a bespoke pair of Bovet timepieces. Three cars were built for three clients; media reports put the price at around US$28 million each.", "Rolls-Royce Boat Tailは、Goodwood時代における同社2台目のコーチビルトモデルで、2021年5月27日に発表され、Rolls-Royce Coachbuild部門を開設するきっかけとなりました。PhantomのArchitecture of Luxuryをベースに、6.75リッターのツインターボV12（563 bhp、900 Nm）、ZF製8速AT、後輪駆動を搭載します。ボディはアルミニウムを手打ちして1,813点の専用パーツで構成され、1930年代のJ-Classヨットに着想を得ています。蝶のように開くリヤデッキの下には、特注のBovet製時計を備えたホスティングスイートが隠されています。3台が3人の顧客のために造られ、報道では1台あたり約2,800万米ドルと推定されています。", "劳斯莱斯 Boat Tail 是该品牌古德伍德时期第二款定制（coachbuilt）车型，于 2021 年 5 月 27 日发布，也是 Rolls-Royce Coachbuild 部门成立后的首款作品。它基于 Phantom 的 Architecture of Luxury 平台，搭载 563 bhp、900 Nm 的 6.75 升双涡轮 V12 发动机、ZF 8 速自动变速箱和后轮驱动。车身由铝材手工打造，包含 1,813 个定制部件，灵感来自 1930 年代的 J-Class 帆船。蝴蝶式开启的尾部甲板下是休闲套件，配有一对定制的 Bovet 时计。共为三位客户打造三辆，媒体估计每辆约 2,800 万美元。", "롤스로이스 보트 테일은 굿우드 시대의 두 번째 코치빌트 모델로 2021년 5월 27일 공개됐으며, 롤스로이스 코치빌트 부문의 출발점이 됐습니다. 팬텀의 아키텍처 오브 럭셔리를 기반으로 563bhp, 900Nm의 6.75리터 트윈 터보 V12, ZF 8단 자동변속기, 후륜구동을 갖췄습니다. 차체는 알루미늄을 손으로 두드려 만든 1,813개의 맞춤 부품으로 구성되며 1930년대 J클래스 요트에서 영감을 받았습니다. 나비처럼 열리는 리어 데크 아래에는 맞춤 제작한 보베 시계 두 점이 놓인 호스팅 스위트가 숨겨져 있습니다. 세 명의 고객을 위해 3대가 제작됐고 언론은 대당 약 2,800만 달러로 추정합니다.", "La Rolls-Royce Boat Tail est le deuxième modèle coachbuilt de l'ère Goodwood, dévoilé le 27 mai 2021, qui a lancé le département Rolls-Royce Coachbuild. Elle repose sur l'Architecture of Luxury de la Phantom avec un V12 6,75 litres biturbo de 563 ch et 900 Nm, une boîte automatique ZF à 8 rapports et une propulsion. Sa carrosserie est formée à la main dans l'aluminium avec 1 813 pièces spécifiques, inspirée des yachts J-Class des années 1930. Le pont arrière papillon révèle une suite de réception avec une paire de garde-temps Bovet sur mesure. Trois voitures ont été construites pour trois clients ; la presse évoque environ 28 millions de dollars chacune.", "El Rolls-Royce Boat Tail es el segundo modelo coachbuilt de la era Goodwood, presentado el 27 de mayo de 2021, y el primero en abrir el departamento Rolls-Royce Coachbuild. Se construye sobre la Architecture of Luxury del Phantom con un V12 de 6,75 litros biturbo de 563 hp y 900 Nm, cambio automático ZF de 8 velocidades y propulsión trasera. Su carrocería se conforma a mano en aluminio con 1.813 piezas a medida, inspirada en los yates J-Class de los años 1930. El capó trasero tipo mariposa descubre una suite de recepción con un par de relojes Bovet a medida. Se construyeron tres coches para tres clientes; la prensa cifra el precio en unos 28 millones de dólares cada uno."],
    "Xe coachbuilt; giá báo chí ước tính khoảng 28 triệu USD": ["Coachbuilt car; media reports estimate around US$28 million", "コーチビルトモデル。報道では約2,800万米ドルと推定", "定制车型；媒体估计约 2,800 万美元", "코치빌트 모델로 언론은 약 2,800만 달러로 추정", "Voiture coachbuilt ; la presse évoque environ 28 millions de dollars", "Vehículo coachbuilt; la prensa estima unos 28 millones de dólares"],
    "563 mã lực": ["563 bhp", "563 bhp", "563 马力", "563마력", "563 ch", "563 hp"],
    "V12 6.75L tăng áp kép": ["6.75L twin-turbo V12", "6.75L V12ツインターボ", "6.75 升双涡轮 V12", "6.75L V12 트윈 터보", "V12 6,75 L biturbo", "V12 6,75 L biturbo"],
    "563 mã lực tại 5.000 vòng/phút": ["563 bhp at 5,000 rpm", "5,000 rpmで563 bhp", "5,000 转/分时 563 bhp", "5,000rpm에서 563bhp", "563 ch à 5 000 tr/min", "563 hp a 5.000 rpm"],
    "900 Nm tại 1.700 vòng/phút": ["900 Nm at 1,700 rpm", "1,700 rpmで900 Nm", "1,700 转/分时 900 Nm", "1,700rpm에서 900 Nm", "900 Nm à 1 700 tr/min", "900 Nm a 1.700 rpm"],
    "Khoảng 250 km/h (giới hạn điện tử)": ["About 250 km/h (electronically limited)", "約250 km/h（電子制御リミッター）", "约 250 公里/小时（电子限速）", "약 250km/h (전자 제한)", "Environ 250 km/h (limitée électroniquement)", "Unos 250 km/h (limitada electrónicamente)"],
    "Khoảng 5.760 mm": ["About 5,760 mm", "約5,760 mm", "约 5,760 毫米", "약 5,760mm", "Environ 5 760 mm", "Unos 5.760 mm"],
    "Khoảng 2.032 mm": ["About 2,032 mm", "約2,032 mm", "约 2,032 毫米", "약 2,032mm", "Environ 2 032 mm", "Unos 2.032 mm"],
    "3.321 mm": ["3,321 mm", "3,321 mm", "3,321 mm", "3,321 mm", "3 321 mm", "3.321 mm"],
    "1.813 chi tiết chế tạo riêng": ["1,813 bespoke parts", "1,813点の専用パーツ", "1,813 个定制部件", "1,813개의 맞춤 부품", "1 813 pièces spécifiques", "1.813 piezas a medida"],
    "Giới hạn 3 chiếc": ["Limited to 3 units", "3台限定", "限量 3 辆", "3대 한정", "Limité à 3 exemplaires", "Limitado a 3 unidades"],
    "La Rose Noire Droptail": ["La Rose Noire Droptail", "La Rose Noire Droptail", "La Rose Noire Droptail", "La Rose Noire Droptail", "La Rose Noire Droptail", "La Rose Noire Droptail"],
    "Xem thông số Rolls-Royce La Rose Noire Droptail": ["View Rolls-Royce La Rose Noire Droptail specifications", "Rolls-Royce La Rose Noire Droptailの仕様を見る", "查看劳斯莱斯 La Rose Noire Droptail 参数", "롤스로이스 라 로즈 누아르 드롭테일 제원 보기", "Voir les caractéristiques de la Rolls-Royce La Rose Noire Droptail", "Ver datos del Rolls-Royce La Rose Noire Droptail"],
    "Rolls-Royce La Rose Noire Droptail màu đỏ trong studio": ["Red Rolls-Royce La Rose Noire Droptail in a studio", "スタジオに佇む赤いRolls-Royce La Rose Noire Droptail", "红色劳斯莱斯 La Rose Noire Droptail 在摄影棚中", "스튜디오에 있는 빨간색 롤스로이스 라 로즈 누아르 드롭테일", "Rolls-Royce La Rose Noire Droptail rouge dans un studio", "Rolls-Royce La Rose Noire Droptail rojo en un estudio"],
    "V12 · 593 HP": ["V12 · 593 bhp", "V12 · 593 bhp", "V12 · 593 马力", "V12 · 593마력", "V12 · 593 ch", "V12 · 593 hp"],
    "Roadster coachbuilt đầu tiên trong 4 chiếc Droptail, lấy cảm hứng từ hoa hồng đen Black Baccara.": ["The first of four coachbuilt Droptails, inspired by the Black Baccara rose.", "4台限定のドロップテール・コーチビルトモデルの第1弾。黒いバラ「Black Baccara」に着想を得ています。", "四款定制 Droptail 中的首款，灵感来自 Black Baccara 黑玫瑰。", "네 대의 코치빌트 드롭테일 중 첫 번째 모델로, 블랙 바카라 장미에서 영감을 받았습니다.", "Le premier de quatre Droptail coachbuilt, inspiré de la rose Black Baccara.", "El primero de cuatro Droptail coachbuilt, inspirado en la rosa Black Baccara."],
    "La Rose Noire Droptail được Rolls-Royce công bố ngày 20/8/2023 tại Pebble Beach, là chiếc đầu tiên trong bốn mẫu Droptail coachbuilt. Xe lấy cảm hứng từ hoa hồng đen Black Baccara của Pháp với lớp sơn đỏ “True Love” đổi sắc theo ánh sáng, mui cứng carbon tháo rời và kính điện biến màu. Nội thất có tác phẩm gỗ 1.603 mảnh black sycamore ghép thành những cánh hoa rơi, cùng đồng hồ Audemars Piguet đặt riêng có thể tháo ra đeo tay. Động cơ V12 6.75L tăng áp kép cho 593 mã lực và 840 Nm, hộp số tự động 8 cấp dẫn động cầu sau. Rolls-Royce không công bố giá; báo chí ước tính trên 25 triệu USD.": ["La Rose Noire Droptail was revealed by Rolls-Royce on 20 August 2023 at Pebble Beach, the first of four coachbuilt Droptail commissions. Inspired by France's Black Baccara rose, it wears a “True Love” red paint that shifts with the light, a removable carbon hardtop and electrochromic glass. The interior features 1,603 pieces of black sycamore veneer arranged like falling petals and a bespoke Audemars Piguet watch that detaches to be worn on the wrist. Its 6.75-litre twin-turbo V12 delivers 593 bhp and 840 Nm through an 8-speed automatic to the rear wheels. Rolls-Royce has not disclosed the price; media reports estimate more than US$25 million.", "La Rose Noire Droptailは、2023年8月20日にペブルビーチで発表された、4台限定のドロップテール・コーチビルトモデルの第1弾です。フランス原産の黒いバラ「Black Baccara」に着想を得て、「True Love」と名付けられた赤い塗装は光の加減で色を変え、着脱式カーボンハードトップとエレクトロクロミックガラスを備えます。内装には1,603枚のブラック・シカモア突き板を散る花びらのように配置し、取り外して腕に着けられる特注のAudemars Piguet製時計を組み込みました。6.75リッターのツインターボV12は593 bhpと840 Nmを発し、8速ATで後輪を駆動します。価格は非公表で、報道では2,500万米ドル超と推定されています。", "劳斯莱斯 La Rose Noire Droptail 于 2023 年 8 月 20 日在 Pebble Beach 发布，是四款定制 Droptail 委托作品中的首款。它灵感来自法国的 Black Baccara 黑玫瑰，采用随光线变幻的“True Love”红色车漆、可拆卸碳纤维硬顶和电致变色玻璃。内饰以 1,603 片黑悬铃木木皮拼成飘落花瓣，并嵌入一枚可取下佩戴的定制爱彼腕表。6.75 升双涡轮 V12 发动机输出 593 bhp 和 840 Nm，匹配 8 速自动变速箱驱动后轮。劳斯莱斯未公布价格，媒体估计超过 2,500 万美元。", "라 로즈 누아르 드롭테일은 2023년 8월 20일 페블 비치에서 공개된 네 대의 코치빌트 드롭테일 중 첫 번째 모델입니다. 프랑스산 검은 장미 블랙 바카라에서 영감을 받아 빛에 따라 색이 바뀌는 ‘트루 러브’ 레드 페인트, 탈착식 카본 하드톱, 전기 변색 유리를 갖췄습니다. 실내에는 1,603개의 블랙 시카모어 베니어를 떨어지는 꽃잎처럼 배열하고, 떼어내 손목에 찰 수 있는 맞춤형 오데마 피게 시계를 넣었습니다. 6.75리터 트윈 터보 V12는 593bhp와 840Nm를 내며 8단 자동변속기로 뒷바퀴를 굴립니다. 가격은 공개되지 않았고 언론은 2,500만 달러 이상으로 추정합니다.", "La La Rose Noire Droptail a été révélée par Rolls-Royce le 20 août 2023 à Pebble Beach, première des quatre commandes Droptail coachbuilt. Inspirée de la rose Black Baccara française, elle reçoit une peinture rouge « True Love » qui change selon la lumière, un toit rigide amovible en carbone et un verre électrochrome. L'habitacle présente 1 603 pièces de placage de sycomore noir disposées comme des pétales qui tombent, et une montre Audemars Piguet sur mesure détachable pour être portée au poignet. Son V12 6,75 litres biturbo développe 593 ch et 840 Nm via une boîte automatique à 8 rapports vers les roues arrière. Rolls-Royce n'a pas communiqué le prix ; la presse évoque plus de 25 millions de dollars.", "El La Rose Noire Droptail fue presentado por Rolls-Royce el 20 de agosto de 2023 en Pebble Beach, el primero de los cuatro Droptail coachbuilt. Inspirado en la rosa Black Baccara francesa, luce una pintura roja “True Love” que cambia con la luz, techo rígido extraíble de carbono y cristal electrocrómico. El interior exhibe 1.603 piezas de chapa de sicomoro negro dispuestas como pétalos cayendo y un reloj Audemars Piguet a medida que se desprende para llevarlo en la muñeca. Su V12 de 6,75 litros biturbo entrega 593 hp y 840 Nm mediante un cambio automático de 8 velocidades a las ruedas traseras. Rolls-Royce no ha revelado el precio; la prensa estima más de 25 millones de dólares."],
    "Xe coachbuilt; giá báo chí ước tính trên 25 triệu USD": ["Coachbuilt car; media reports estimate over US$25 million", "コーチビルトモデル。報道では2,500万米ドル超と推定", "定制车型；媒体估计超过 2,500 万美元", "코치빌트 모델로 언론은 2,500만 달러 이상으로 추정", "Voiture coachbuilt ; la presse évoque plus de 25 millions de dollars", "Vehículo coachbuilt; la prensa estima más de 25 millones de dólares"],
    "593 mã lực": ["593 bhp", "593 bhp", "593 马力", "593마력", "593 ch", "593 hp"],
    "840 Nm": ["840 Nm", "840 Nm", "840 Nm", "840 Nm", "840 Nm", "840 Nm"],
    "Roadster coachbuilt, mui cứng tháo rời": ["Coachbuilt roadster with a removable hardtop", "着脱式ハードトップを備えたコーチビルトロードスター", "配可拆卸硬顶的定制敞篷跑车", "탈착식 하드톱을 갖춘 코치빌트 로드스터", "Roadster coachbuilt à toit rigide amovible", "Roadster coachbuilt con techo rígido extraíble"],
    "Khoảng 5.300 mm": ["About 5,300 mm", "約5,300 mm", "约 5,300 毫米", "약 5,300mm", "Environ 5 300 mm", "Unos 5.300 mm"],
    "Khoảng 2.000 mm": ["About 2,000 mm", "約2,000 mm", "约 2,000 毫米", "약 2,000mm", "Environ 2 000 mm", "Unos 2.000 mm"],
    "1 trong 4 chiếc Droptail": ["One of four Droptails", "4台限定ドロップテールの1台", "四辆 Droptail 之一", "네 대의 드롭테일 중 하나", "Un des quatre Droptail", "Uno de los cuatro Droptail"],
    "BMW · V8 TWIN-TURBO": ["BMW · V8 TWIN-TURBO", "BMW · V8ツインターボ", "宝马 · V8双涡轮", "BMW · V8 트윈 터보", "BMW · V8 BITURBO", "BMW · V8 BITURBO"],
    "M8 · V8 TWIN-TURBO · BẢN DỰNG ĐỘ": ["M8 · V8 TWIN-TURBO · MODIFIED RENDER", "M8 · V8ツインターボ · カスタムレンダー", "M8 · V8双涡轮 · 改装渲染图", "M8 · V8 트윈 터보 · 커스텀 렌더", "M8 · V8 BITURBO · RENDU MODIFIÉ", "M8 · V8 BITURBO · RENDER MODIFICADO"],
    "BMW M8 Competition · bản dựng độ": ["BMW M8 Competition · modified render", "BMW M8 Competition · カスタムレンダー", "BMW M8 Competition · 改装渲染图", "BMW M8 Competition · 커스텀 렌더", "BMW M8 Competition · rendu modifié", "BMW M8 Competition · render modificado"],
    "BMW M8 Competition bản dựng độ nhìn từ phía trước": ["BMW M8 Competition modified render, front view", "BMW M8 Competition カスタムレンダー、正面", "BMW M8 Competition 改装渲染图，正面", "BMW M8 Competition 커스텀 렌더 정면", "BMW M8 Competition en rendu modifié, vue avant", "BMW M8 Competition en render modificado, vista frontal"],
    "V8 4.4L tăng áp kép, 625 PS, 750 Nm, 0–100 km/h trong 3,2 giây, tốc độ tối đa 250 km/h.": ["4.4L twin-turbo V8, 625 PS, 750 Nm, 0–100 km/h in 3.2 seconds, top speed 250 km/h.", "4.4L V8ツインターボ、625 PS、750 Nm、0–100 km/h加速3.2秒、最高速度250 km/h。", "4.4升V8双涡轮，625 PS、750 Nm，0–100公里/小时加速3.2秒，最高时速250公里。", "4.4L V8 트윈 터보, 625 PS, 750 Nm, 0–100 km/h 3.2초, 최고 속도 250 km/h.", "V8 biturbo 4,4 L, 625 PS, 750 Nm, 0–100 km/h en 3,2 s, vitesse maximale 250 km/h.", "V8 biturbo de 4,4 L, 625 PS, 750 Nm, 0–100 km/h en 3,2 s, velocidad máxima de 250 km/h."],
    "Chưa cập nhật giá": ["Price not updated", "価格未更新", "价格尚未更新", "가격 업데이트 예정", "Prix non mis à jour", "Precio pendiente de actualización"],
    "MERCEDES-AMG · V8 BITURBO": ["MERCEDES-AMG · V8 BITURBO", "MERCEDES-AMG · V8ビターボ", "梅赛德斯-AMG · V8双涡轮", "메르세데스-AMG · V8 바이터보", "MERCEDES-AMG · V8 BITURBO", "MERCEDES-AMG · V8 BITURBO"],
    "AMG GT BLACK SERIES · ĐẦU XE": ["AMG GT BLACK SERIES · FRONT", "AMG GT BLACK SERIES · フロント", "AMG GT BLACK SERIES · 车头", "AMG GT BLACK SERIES · 앞면", "AMG GT BLACK SERIES · AVANT", "AMG GT BLACK SERIES · DELANTERA"],
    "AMG GT Black Series · Đen trắng": ["AMG GT Black Series · Black and white", "AMG GT Black Series · ブラック／ホワイト", "AMG GT Black Series · 黑白", "AMG GT 블랙 시리즈 · 블랙/화이트", "AMG GT Black Series · Noir et blanc", "AMG GT Black Series · Blanco y negro"],
    "Mercedes-AMG GT Black Series V8 4.0L biturbo: 730 PS, 800 Nm, 0–100 km/h trong 3,2 giây, tối đa 325 km/h.": ["Mercedes-AMG GT Black Series 4.0L biturbo V8: 730 PS, 800 Nm, 0–100 km/h in 3.2 seconds, top speed 325 km/h.", "Mercedes-AMG GT Black Series：4.0L V8ビターボ、730 PS、800 Nm、0–100 km/h加速3.2秒、最高速度325 km/h。", "Mercedes-AMG GT Black Series：4.0升V8双涡轮，730 PS、800 Nm，0–100公里/小时3.2秒，最高时速325公里。", "Mercedes-AMG GT Black Series 4.0L V8 바이터보: 730 PS, 800 Nm, 0–100 km/h 3.2초, 최고 속도 325 km/h.", "Mercedes-AMG GT Black Series V8 biturbo 4,0 L : 730 PS, 800 Nm, 0–100 km/h en 3,2 s, vitesse maximale 325 km/h.", "Mercedes-AMG GT Black Series V8 biturbo de 4,0 L: 730 PS, 800 Nm, 0–100 km/h en 3,2 s, velocidad máxima de 325 km/h."],
    "LAMBORGHINI · V12 HYBRID": ["LAMBORGHINI · V12 HYBRID", "LAMBORGHINI · V12ハイブリッド", "兰博基尼 · V12混合动力", "람보르기니 · V12 하이브리드", "LAMBORGHINI · V12 HYBRIDE", "LAMBORGHINI · V12 HÍBRIDO"],
    "REVUELTO · CHÉO TRƯỚC": ["REVUELTO · FRONT THREE-QUARTER", "REVUELTO · フロント斜め", "REVUELTO · 前侧斜视", "REVUELTO · 전면 사선", "REVUELTO · AVANT TROIS-QUARTS", "REVUELTO · DELANTERA TRES CUARTOS"],
    "Revuelto": ["Revuelto", "Revuelto", "Revuelto", "Revuelto", "Revuelto", "Revuelto"],
    "V12 6.5L kết hợp ba mô-tơ điện, 1.015 PS, 0–100 km/h trong 2,5 giây, tốc độ tối đa trên 350 km/h.": ["6.5L V12 with three electric motors, 1,015 PS, 0–100 km/h in 2.5 seconds, top speed over 350 km/h.", "6.5L V12と3基の電気モーター、1,015 PS、0–100 km/h加速2.5秒、最高速度350 km/h超。", "6.5升V12发动机配三台电机，1,015 PS，0–100公里/小时加速2.5秒，最高时速超过350公里。", "6.5L V12와 전기 모터 3개, 1,015 PS, 0–100 km/h 2.5초, 최고 속도 350 km/h 초과.", "V12 6,5 L avec trois moteurs électriques, 1 015 PS, 0–100 km/h en 2,5 s, vitesse maximale supérieure à 350 km/h.", "V12 de 6,5 L con tres motores eléctricos, 1.015 PS, 0–100 km/h en 2,5 s, velocidad máxima superior a 350 km/h."],
    "MCLAREN · 765LT": ["MCLAREN · 765LT", "マクラーレン · 765LT", "迈凯伦 · 765LT", "맥라렌 · 765LT", "MCLAREN · 765LT", "MCLAREN · 765LT"],
    "765LT · V8 TWIN-TURBO": ["765LT · V8 TWIN-TURBO", "765LT · V8ツインターボ", "765LT · V8双涡轮", "765LT · V8 트윈 터보", "765LT · V8 BITURBO", "765LT · V8 BITURBO"],
    "McLaren 765LT": ["McLaren 765LT", "マクラーレン 765LT", "迈凯伦 765LT", "맥라렌 765LT", "McLaren 765LT", "McLaren 765LT"],
    "McLaren 765LT trong bộ ảnh do người dùng cung cấp": ["McLaren 765LT in the user-provided photo set", "ユーザー提供画像のMcLaren 765LT", "用户提供图片中的 McLaren 765LT", "사용자 제공 이미지의 McLaren 765LT", "McLaren 765LT dans les images fournies par l’utilisateur", "McLaren 765LT en las imágenes proporcionadas por el usuario"],
    "V8 4.0L tăng áp kép, 765 PS, 800 Nm, 0–100 km/h trong 2,8 giây, tốc độ tối đa 330 km/h.": ["4.0L twin-turbo V8, 765 PS, 800 Nm, 0–100 km/h in 2.8 seconds, top speed 330 km/h.", "4.0L V8ツインターボ、765 PS、800 Nm、0–100 km/h加速2.8秒、最高速度330 km/h。", "4.0升V8双涡轮，765 PS、800 Nm，0–100公里/小时加速2.8秒，最高时速330公里。", "4.0L V8 트윈 터보, 765 PS, 800 Nm, 0–100 km/h 2.8초, 최고 속도 330 km/h.", "V8 biturbo 4,0 L, 765 PS, 800 Nm, 0–100 km/h en 2,8 s, vitesse maximale 330 km/h.", "V8 biturbo de 4,0 L, 765 PS, 800 Nm, 0–100 km/h en 2,8 s, velocidad máxima de 330 km/h."],
    "XEM TOÀN BỘ 19 MẪU XE": ["EXPLORE ALL 19 MODELS", "全19モデルを見る", "查看全部19款车型", "전체 19개 모델 보기", "DÉCOUVRIR LES 19 MODÈLES", "VER LOS 19 MODELOS"],
    "Tất cả hãng xe · 19 mẫu xe": ["All brands · 19 models", "すべてのメーカー · 19台", "全部品牌 · 19款车型", "전체 브랜드 · 19개 모델", "Toutes les marques · 19 modèles", "Todas las marcas · 19 modelos"],
    "CHÉO TRƯỚC": ["FRONT THREE-QUARTER", "フロント斜め", "前侧斜视", "전면 사선", "AVANT TROIS-QUARTS", "DELANTERA TRES CUARTOS"],
    "CHÉO SAU": ["REAR THREE-QUARTER", "リア斜め", "后侧斜视", "후면 사선", "ARRIÈRE TROIS-QUARTS", "TRASERA TRES CUARTOS"],
    "Bản dựng độ mang diện mạo BMW M8 Competition; thông số kỹ thuật theo mẫu M8 Competition Coupé.": ["Modified BMW M8 Competition render; specifications follow the M8 Competition Coupé.", "BMW M8 Competitionのカスタムレンダー。仕様はM8 Competition Coupéに基づきます。", "BMW M8 Competition改装渲染图；参数参考M8 Competition Coupé。", "BMW M8 Competition 커스텀 렌더이며 제원은 M8 Competition Coupé 기준입니다.", "Rendu modifié de BMW M8 Competition ; caractéristiques selon la M8 Competition Coupé.", "Render modificado del BMW M8 Competition; especificaciones según el M8 Competition Coupé."],
    "Lamborghini Revuelto": ["Lamborghini Revuelto", "ランボルギーニ Revuelto", "兰博基尼 Revuelto", "람보르기니 Revuelto", "Lamborghini Revuelto", "Lamborghini Revuelto"],
    "BMW M8 Competition · bản dựng độ": ["BMW M8 Competition · modified render", "BMW M8 Competition · カスタムレンダー", "BMW M8 Competition · 改装渲染图", "BMW M8 Competition · 커스텀 렌더", "BMW M8 Competition · rendu modifié", "BMW M8 Competition · render modificado"],
    "Bản dựng độ mang diện mạo BMW M8 Competition; thông số kỹ thuật theo mẫu M8 Competition Coupé.": ["Modified BMW M8 Competition render; specifications follow the M8 Competition Coupé.", "BMW M8 Competitionのカスタムレンダー。仕様はM8 Competition Coupéに基づきます。", "BMW M8 Competition改装渲染图；参数参考M8 Competition Coupé。", "BMW M8 Competition 커스텀 렌더이며 제원은 M8 Competition Coupé 기준입니다.", "Rendu modifié de BMW M8 Competition ; caractéristiques selon la M8 Competition Coupé.", "Render modificado del BMW M8 Competition; especificaciones según el M8 Competition Coupé."],
    "Bản dựng độ BMW M8 Competition sử dụng thông số công bố của M8 Competition Coupé: động cơ V8 4.4L tăng áp kép, 625 PS, 750 Nm, tăng tốc 0–100 km/h trong 3,2 giây. Tốc độ tối đa tiêu chuẩn 250 km/h. Ảnh là bản dựng độ, không xác nhận cấu hình xe thực tế.": ["The modified BMW M8 Competition render uses published M8 Competition Coupé specifications: 4.4L twin-turbo V8, 625 PS, 750 Nm, 0–100 km/h in 3.2 seconds and a standard top speed of 250 km/h. The image is a modified render and does not confirm a real vehicle configuration.", "BMW M8 Competitionの改造レンダーです。公開されているM8 Competition Coupéの仕様（4.4L V8ツインターボ、625 PS、750 Nm、0–100 km/h 3.2秒、標準最高速度250 km/h）を記載しています。画像は実車の仕様を示すものではありません。", "BMW M8 Competition改装渲染图，以下引用M8 Competition Coupé公布参数：4.4升V8双涡轮、625 PS、750 Nm、0–100公里/小时3.2秒，标准最高时速250公里。图片为改装渲染，不代表实际车辆配置。", "BMW M8 Competition 커스텀 렌더입니다. 공개된 M8 Competition Coupé 제원인 4.4L V8 트윈 터보, 625 PS, 750 Nm, 0–100 km/h 3.2초, 기본 최고 속도 250 km/h를 참고했습니다. 이미지는 실제 차량 구성을 확인하지 않습니다.", "Rendu modifié de BMW M8 Competition, avec les données publiées du M8 Competition Coupé : V8 biturbo 4,4 L, 625 PS, 750 Nm, 0–100 km/h en 3,2 s et vitesse maximale standard de 250 km/h. L’image ne confirme pas la configuration d’un véhicule réel.", "Render modificado del BMW M8 Competition con los datos publicados del M8 Competition Coupé: V8 biturbo de 4,4 L, 625 PS, 750 Nm, 0–100 km/h en 3,2 s y velocidad máxima estándar de 250 km/h. La imagen no confirma una configuración real."],
    "Lamborghini Revuelto": ["Lamborghini Revuelto", "ランボルギーニ Revuelto", "兰博基尼 Revuelto", "람보르기니 Revuelto", "Lamborghini Revuelto", "Lamborghini Revuelto"],
    "Siêu xe V12 plug-in hybrid với ba mô-tơ điện; ảnh được người dùng cung cấp.": ["V12 plug-in hybrid supercar with three electric motors; image provided by the user.", "3基の電気モーターを備えるV12プラグインハイブリッド。画像はユーザー提供です。", "配备三台电机的V12插电式混合动力超级跑车；图片由用户提供。", "전기 모터 3개를 갖춘 V12 플러그인 하이브리드 슈퍼카이며 이미지는 사용자가 제공했습니다.", "Supercar hybride rechargeable V12 avec trois moteurs électriques ; image fournie par l’utilisateur.", "Superdeportivo híbrido enchufable V12 con tres motores eléctricos; imagen proporcionada por el usuario."],
    "Lamborghini Revuelto kết hợp động cơ V12 6.5L với ba mô-tơ điện, tổng công suất 1.015 PS (CV), mô-men xoắn động cơ đốt trong 725 Nm, tăng tốc 0–100 km/h trong 2,5 giây và tốc độ tối đa trên 350 km/h.": ["The Lamborghini Revuelto pairs a 6.5L V12 with three electric motors for 1,015 PS combined output; the combustion engine produces 725 Nm. It accelerates from 0–100 km/h in 2.5 seconds and exceeds 350 km/h.", "Lamborghini Revueltoは6.5L V12と3基の電気モーターを組み合わせ、システム出力は1,015 PSです。内燃機関のトルクは725 Nm、0–100 km/h加速は2.5秒、最高速度は350 km/h超です。", "Lamborghini Revuelto搭载6.5升V12发动机和三台电机，综合功率1,015 PS；内燃机扭矩725 Nm，0–100公里/小时加速2.5秒，最高时速超过350公里。", "Lamborghini Revuelto는 6.5L V12와 전기 모터 3개를 결합해 시스템 출력 1,015 PS를 냅니다. 내연기관 토크는 725 Nm이며 0–100 km/h 2.5초, 최고 속도는 350 km/h를 넘습니다.", "La Lamborghini Revuelto associe un V12 de 6,5 L à trois moteurs électriques pour une puissance combinée de 1 015 PS ; le moteur thermique développe 725 Nm. Elle atteint 100 km/h en 2,5 s et dépasse 350 km/h.", "El Lamborghini Revuelto combina un V12 de 6,5 L con tres motores eléctricos para una potencia total de 1.015 PS; el motor de combustión entrega 725 Nm. Acelera de 0 a 100 km/h en 2,5 s y supera los 350 km/h."],
    "McLaren 765LT với động cơ V8 4.0L tăng áp kép, bộ ảnh xe do người dùng cung cấp.": ["McLaren 765LT with a 4.0L twin-turbo V8; image set provided by the user.", "4.0L V8ツインターボを搭載するMcLaren 765LT。画像セットはユーザー提供です。", "搭载4.0升V8双涡轮发动机的McLaren 765LT；图片由用户提供。", "4.0L V8 트윈 터보를 탑재한 McLaren 765LT이며 이미지 세트는 사용자가 제공했습니다.", "McLaren 765LT avec V8 biturbo de 4,0 L ; images fournies par l’utilisateur.", "McLaren 765LT con V8 biturbo de 4,0 L; imágenes proporcionadas por el usuario."],
    "McLaren 765LT dùng động cơ V8 4.0L tăng áp kép, công suất 765 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 2,8 giây và tốc độ tối đa 330 km/h. Không sử dụng giá hoặc thông số của 720S.": ["The McLaren 765LT uses a 4.0L twin-turbo V8 producing 765 PS and 800 Nm, reaches 100 km/h in 2.8 seconds and has a 330 km/h top speed. No 720S price or specifications are reused.", "McLaren 765LTは4.0L V8ツインターボを搭載し、765 PS、800 Nmを発生。0–100 km/h加速は2.8秒、最高速度は330 km/hです。720Sの価格・仕様は流用していません。", "McLaren 765LT搭载4.0升V8双涡轮发动机，输出765 PS和800 Nm，0–100公里/小时加速2.8秒，最高时速330公里。未沿用720S的价格或参数。", "McLaren 765LT는 4.0L V8 트윈 터보로 765 PS와 800 Nm를 발휘하며 0–100 km/h 2.8초, 최고 속도 330 km/h입니다. 720S의 가격이나 제원은 사용하지 않았습니다.", "La McLaren 765LT reçoit un V8 biturbo de 4,0 L développant 765 PS et 800 Nm, passe de 0 à 100 km/h en 2,8 s et atteint 330 km/h. Aucun prix ni donnée de la 720S n’est repris.", "El McLaren 765LT monta un V8 biturbo de 4,0 L con 765 PS y 800 Nm, acelera de 0 a 100 km/h en 2,8 s y alcanza 330 km/h. No se reutilizan precio ni datos del 720S."],
    "Động cơ V8 4.4L tăng áp kép": ["4.4L twin-turbo V8", "4.4L V8ツインターボ", "4.4升V8双涡轮", "4.4L V8 트윈 터보", "V8 biturbo de 4,4 L", "V8 biturbo de 4,4 L"],
    "V12 6.5L + 3 mô-tơ điện": ["6.5L V12 + 3 electric motors", "6.5L V12＋電気モーター3基", "6.5升V12 + 三台电机", "6.5L V12 + 전기 모터 3개", "V12 6,5 L + 3 moteurs électriques", "V12 de 6,5 L + 3 motores eléctricos"],
    "1.015 PS (CV)": ["1,015 PS", "1,015 PS", "1,015 PS", "1,015 PS", "1 015 PS", "1.015 PS"],
    "725 Nm": ["725 Nm", "725 Nm", "725 Nm", "725 Nm", "725 Nm", "725 Nm"],
    "730 PS": ["730 PS", "730 PS", "730 PS", "730 PS", "730 PS", "730 PS"],
    "800 Nm": ["800 Nm", "800 Nm", "800 Nm", "800 Nm", "800 Nm", "800 Nm"],
    "625 PS": ["625 PS", "625 PS", "625 PS", "625 PS", "625 PS", "625 PS"],
    "750 Nm": ["750 Nm", "750 Nm", "750 Nm", "750 Nm", "750 Nm", "750 Nm"],
    "765 PS": ["765 PS", "765 PS", "765 PS", "765 PS", "765 PS", "765 PS"],
    "3,2 giây": ["3.2 seconds", "3.2秒", "3.2秒", "3.2초", "3,2 secondes", "3,2 segundos"],
    "2,5 giây": ["2.5 seconds", "2.5秒", "2.5秒", "2.5초", "2,5 secondes", "2,5 segundos"],
    "2,8 giây": ["2.8 seconds", "2.8秒", "2.8秒", "2.8초", "2,8 secondes", "2,8 segundos"],
    "KM/H · THÔNG SỐ HÃNG": ["KM/H · MANUFACTURER SPEC", "KM/H · メーカー公表値", "KM/H · 厂商数据", "KM/H · 제조사 제원", "KM/H · DONNÉES CONSTRUCTEUR", "KM/H · DATO DEL FABRICANTE"],
    "KM/H · TỐC ĐỘ TỐI ĐA": ["KM/H · TOP SPEED", "KM/H · 最高速度", "KM/H · 最高时速", "KM/H · 최고 속도", "KM/H · VITESSE MAXIMALE", "KM/H · VELOCIDAD MÁXIMA"],
    "Ảnh màn chào, bộ ảnh Chevrolet Corvette, McLaren 765LT, Lamborghini Aventador SVJ đen xanh, Mercedes-AMG GT Black Series đen trắng, Lamborghini Revuelto, Mustang HYCade render, Audi Sportback render và Lamborghini Vision GT render, cùng ảnh các mẫu Pagani Huayra Imola, Bugatti Centodieci, Chiron Profilée, La Voiture Noire, Maybach Exelero, Pagani Codalunga, SP Automotive Chaos, Rolls-Royce Sweptail, Boat Tail và La Rose Noire Droptail do người dùng cung cấp. Các ảnh xe còn lại là tư liệu minh họa trong dự án; hãy xác minh quyền sử dụng và bổ sung đúng tác giả trước khi công khai website.": ["The welcome-screen image and the listed car image sets were provided by the user. Remaining car images are illustrative materials for this project; verify usage rights and add creator credits before publishing.", "ウェルカム画面と掲載車両の画像セットはユーザー提供です。その他の車両画像は参考資料です。公開前に使用権を確認し、作者名を記載してください。", "欢迎页及所列车辆图片由用户提供。其余车辆图片为示意资料；发布前请核实使用权并标注作者。", "환영 화면과 나열된 차량 이미지 세트는 사용자가 제공했습니다. 나머지 이미지는 참고 자료이며 게시 전에 사용 권한과 제작자 표기를 확인하세요.", "L’image d’accueil et les ensembles de voitures listés ont été fournis par l’utilisateur. Les autres images sont illustratives ; vérifiez les droits et les crédits avant publication.", "El usuario proporcionó la imagen de bienvenida y los conjuntos de vehículos enumerados. Las demás imágenes son ilustrativas; verifica derechos y créditos antes de publicar."],
    "Xem thông số BMW M8 Competition bản dựng độ": ["View BMW M8 Competition modified-render specifications", "BMW M8 Competitionカスタムレンダーの仕様を見る", "查看 BMW M8 Competition 改装渲染图参数", "BMW M8 Competition 커스텀 렌더 제원 보기", "Voir les caractéristiques du rendu modifié BMW M8 Competition", "Ver datos del render modificado del BMW M8 Competition"],
    "Xem thông số Lamborghini Revuelto": ["View Lamborghini Revuelto specifications", "Lamborghini Revueltoの仕様を見る", "查看 Lamborghini Revuelto 参数", "Lamborghini Revuelto 제원 보기", "Voir les caractéristiques de la Lamborghini Revuelto", "Ver datos del Lamborghini Revuelto"],
    "Xem thông số McLaren 765LT": ["View McLaren 765LT specifications", "McLaren 765LTの仕様を見る", "查看 McLaren 765LT 参数", "McLaren 765LT 제원 보기", "Voir les caractéristiques de la McLaren 765LT", "Ver datos del McLaren 765LT"],
    "Lamborghini Revuelto nhìn chéo từ phía trước": ["Lamborghini Revuelto, front three-quarter view", "Lamborghini Revuelto、フロント斜め", "Lamborghini Revuelto 前侧斜视", "Lamborghini Revuelto 전면 사선", "Lamborghini Revuelto, vue avant trois-quarts", "Lamborghini Revuelto, vista delantera de tres cuartos"],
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
