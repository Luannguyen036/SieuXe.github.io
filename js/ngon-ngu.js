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
    "Yêu cầu được gửi tới Gmail tư vấn của APEX Motors dưới dạng thiệp thông tin. Lần kích hoạt đầu, chủ hộp thư cần xác nhận FormSubmit qua email. Giá và ưu đãi minh họa không phải báo giá cam kết; vui lòng xác nhận khi được liên hệ.": ["Your enquiry is sent to APEX Motors Gmail as a formatted card. The mailbox owner must confirm FormSubmit once during setup. Sample prices and offers are not binding; confirm them when contacted.", "相談内容はカード形式でAPEX MotorsのGmailに送信されます。初回設定時にメールボックスの所有者がFormSubmitを確認する必要があります。表示価格・特典は参考で、確定内容はお問い合わせください。", "咨询内容将以卡片形式发送至 APEX Motors Gmail。首次设置时，邮箱所有者需通过邮件确认 FormSubmit。演示价格与优惠不构成承诺，请联系确认。", "상담 내용은 카드 형식으로 APEX Motors Gmail에 전송됩니다. 최초 설정 시 메일함 소유자가 이메일로 FormSubmit을 확인해야 합니다. 예시 가격과 혜택은 확정 사항이 아니므로 문의 시 확인하세요.", "Votre demande est envoyée à Gmail APEX Motors sous forme de carte. Le propriétaire de la boîte doit confirmer FormSubmit lors de la première activation. Les prix et offres présentés sont indicatifs ; confirmez-les lors du contact.", "La consulta se envía a Gmail de APEX Motors en formato de tarjeta. El titular debe confirmar FormSubmit por correo durante la primera activación. Los precios y ofertas son ilustrativos; confírmalos al contactar."],
    "ĐANG GỬI THIỆP…": ["SENDING CARD…", "カードを送信中…", "正在发送卡片…", "카드 전송 중…", "ENVOI DE LA CARTE…", "ENVIANDO TARJETA…"],
    "ĐÃ GỬI THIỆP ✓": ["CARD SENT ✓", "カードを送信しました ✓", "卡片已发送 ✓", "카드 전송 완료 ✓", "CARTE ENVOYÉE ✓", "TARJETA ENVIADA ✓"],
    "GỬI LẠI YÊU CẦU": ["RETRY ENQUIRY", "もう一度送信", "重新提交", "요청 다시 보내기", "RÉESSAYER L’ENVOI", "REINTENTAR ENVÍO"],
    "Giá tham khảo · quy đổi theo ngôn ngữ": ["Reference price · currency follows selected language", "参考価格 · 選択言語に応じた通貨", "参考价格 · 按所选语言显示货币", "참고 가격 · 선택한 언어의 통화", "Prix indicatif · devise selon la langue choisie", "Precio orientativo · moneda según el idioma elegido"],
    "−5% · ưu đãi Tết minh họa": ["−5% · demo Lunar New Year offer", "−5% · 旧正月特典（デモ）", "−5% · 新春优惠（演示）", "−5% · 설날 혜택 데모", "−5 % · offre Nouvel An lunaire démo", "−5 % · oferta de Año Nuevo Lunar demo"],
    "Tỷ giá quy đổi và mức giảm chỉ để minh họa; chưa phải báo giá bán.": ["Exchange rates and discount are illustrative only, not a sales quote.", "換算レートと割引はデモ表示で、販売見積もりではありません。", "汇率和折扣仅为演示，不是销售报价。", "환율과 할인은 예시이며 실제 판매 견적이 아닙니다.", "Taux de conversion et remise illustratifs ; ceci n’est pas un devis de vente.", "El tipo de cambio y el descuento son ilustrativos; no constituyen una cotización."],
    "APEX Motors | Tìm xe và nhận báo giá": ["APEX Motors | Find a car and get a quote", "APEX Motors | 車探し・見積もり", "APEX Motors | 找车并获取报价", "APEX Motors | 차량 찾기 및 견적", "APEX Motors | Trouver une voiture et obtenir un devis", "APEX Motors | Busca coche y pide presupuesto"],
    "APEX MOTORS · TƯ VẤN MUA XE": ["APEX MOTORS · CAR BUYING ADVICE", "APEX MOTORS · 車購入のご相談", "APEX MOTORS · 购车咨询", "APEX MOTORS · 차량 구매 상담", "APEX MOTORS · CONSEIL POUR L’ACHAT", "APEX MOTORS · ASESORÍA DE COMPRA"],
    "THƯƠNG HIỆU · DÒNG XE · NHU CẦU": ["BRANDS · MODELS · NEEDS", "ブランド・車種・ニーズ", "品牌 · 车型 · 需求", "브랜드 · 모델 · 니즈", "MARQUES · MODÈLES · BESOINS", "MARCAS · MODELOS · NECESIDADES"],
    "APEX MOTORS · XUÂN ĐINH MÙI 2027": ["APEX MOTORS · LUNAR NEW YEAR 2027", "APEX MOTORS · 旧正月 2027", "APEX MOTORS · 2027 农历新年", "APEX MOTORS · 2027 설날", "APEX MOTORS · NOUVEL AN LUNAIRE 2027", "APEX MOTORS · AÑO NUEVO LUNAR 2027"],
    "Ưu đãi Tết tới 5%": ["Lunar New Year offer up to 5%", "旧正月特典 最大5%", "新春优惠最高 5%", "설날 혜택 최대 5%", "Offre du Nouvel An lunaire jusqu’à 5 %", "Oferta de Año Nuevo Lunar hasta un 5 %"],
    "Chương trình minh họa · Mức áp dụng cần xác nhận khi liên hệ": ["Demo campaign · Confirm eligibility when contacting us", "デモキャンペーン · 適用条件はお問い合わせ時にご確認ください", "演示活动 · 联系时确认适用条件", "데모 프로모션 · 문의 시 적용 조건을 확인하세요", "Campagne de démonstration · Conditions à confirmer lors du contact", "Campaña de demostración · Confirma las condiciones al contactar"],
    "XEM XE & NHẬN TƯ VẤN": ["BROWSE CARS & GET ADVICE", "車を見て相談する", "看车并咨询", "차량 둘러보기 및 상담", "VOIR LES VÉHICULES ET ÊTRE CONSEILLÉ", "VER COCHES Y RECIBIR ASESORÍA"],
    "XEM XE & GIÁ THAM KHẢO": ["BROWSE CARS & REFERENCE PRICES", "車種・参考価格を見る", "查看车型与参考价格", "차량 및 참고 가격 보기", "VOIR LES MODÈLES ET PRIX INDICATIFS", "VER MODELOS Y PRECIOS DE REFERENCIA"],
    "APEX MOTORS · TÌM XE & NHẬN BÁO GIÁ": ["APEX MOTORS · FIND CARS & GET A QUOTE", "APEX MOTORS · 車を探して見積もり", "APEX MOTORS · 找车并获取报价", "APEX MOTORS · 차량 찾기 및 견적", "APEX MOTORS · TROUVER UN VÉHICULE ET UN DEVIS", "APEX MOTORS · BUSCA COCHE Y PIDE PRESUPUESTO"],
    "Khám phá mẫu xe mới theo nhu cầu, xem phiên bản và mức giá tham khảo. Gửi yêu cầu để được tư vấn giá chốt, xe sẵn và lịch lái thử.": ["Explore new models by need, compare trims and reference prices. Contact us for a current quote, availability and a test drive.", "ニーズに合う新車、グレード、参考価格をご覧ください。最新見積もり、在庫、試乗はお問い合わせください。", "按需求浏览新车、版本和参考价格。提交咨询以确认实时报价、库存和试驾安排。", "필요에 맞는 신차, 트림 및 참고 가격을 살펴보세요. 최신 견적, 재고 및 시승은 문의하세요.", "Découvrez les modèles, finitions et prix indicatifs. Contactez-nous pour un devis actuel, la disponibilité et un essai.", "Explora modelos, versiones y precios orientativos. Contáctanos para confirmar precio, disponibilidad y prueba."],
    "TỪ XE ĐIỆN ĐÔ THỊ ĐẾN XE GIA ĐÌNH ·": ["FROM CITY EVS TO FAMILY CARS ·", "都市型EVからファミリーカーまで ·", "从城市电动车到家庭用车 ·", "도심 전기차부터 패밀리카까지 ·", "DES VÉHICULES ÉLECTRIQUES URBAINS AUX VOITURES FAMILIALES ·", "DE ELÉCTRICOS URBANOS A COCHES FAMILIARES ·"],
    "ẢNH THAM KHẢO": ["REFERENCE IMAGE", "参考画像", "参考图片", "참고 이미지", "IMAGE DE RÉFÉRENCE", "IMAGEN DE REFERENCIA"],
    "Chọn xe theo thương hiệu bạn quan tâm.": ["Browse cars by the brands you like.", "気になるブランドから車を探す。", "按你关注的品牌查找车型。", "관심 브랜드별 차량 찾기", "Trouvez une voiture par marque.", "Busca coches por marca."],
    "Khám phá mẫu xe mới theo nhu cầu, xem phiên bản và mức giá tham khảo.": ["Explore new cars by your needs, with trims and reference prices.", "ニーズに合わせて新車、グレード、参考価格を確認。", "按需求探索新车、版本和参考价格。", "필요에 맞는 신차, 트림 및 참고 가격을 확인하세요.", "Découvrez les voitures, finitions et prix indicatifs selon vos besoins.", "Explora coches, versiones y precios de referencia según tus necesidades."],
    "Mẫu xe mới nhiều thương hiệu": ["New models from multiple brands", "複数ブランドの新型車", "多个品牌的新车型", "다양한 브랜드의 신차", "Nouveaux modèles de plusieurs marques", "Modelos nuevos de varias marcas"],
    "A single vehicle that fits": ["A car that fits your needs", "あなたに合う一台", "适合你的座驾", "내게 맞는 차량", "La voiture qui vous convient", "El coche ideal para ti"],
    "Tìm hiểu các dòng xe điện tại Việt Nam": ["Explore electric cars in Vietnam", "ベトナムの電気自動車を見る", "了解越南电动车型", "베트남 전기차 알아보기", "Découvrez les voitures électriques au Vietnam", "Explora los eléctricos en Vietnam"],
    "XE GIA ĐÌNH": ["FAMILY CARS", "ファミリーカー", "家庭用车", "패밀리카", "VOITURES FAMILIALES", "COCHES FAMILIARES"],
    "Sedan, hatchback và SUV đô thị": ["Sedans, hatchbacks and urban SUVs", "セダン、ハッチバック、都市型SUV", "轿车、两厢车和城市 SUV", "세단, 해치백 및 도심 SUV", "Berlines, compactes et SUV urbains", "Sedanes, hatchbacks y SUV urbanos"],
    "ĐA DẠNG HÃNG": ["MANY BRANDS", "多彩なブランド", "多种品牌", "다양한 브랜드", "PLUSIEURS MARQUES", "VARIAS MARCAS"],
    "Thương hiệu Việt và quốc tế": ["Vietnamese and international brands", "ベトナム・海外ブランド", "越南及国际品牌", "베트남 및 글로벌 브랜드", "Marques vietnamiennes et internationales", "Marcas vietnamitas e internacionales"],
    "Xem các mẫu xe điện, phiên bản và giá tham khảo; liên hệ để hỏi xe sẵn, khuyến mại và lịch lái thử.": ["Browse electric models, trims and reference prices; contact us about availability, offers and test drives.", "電気自動車の車種・グレード・参考価格をご覧ください。在庫、特典、試乗はお問い合わせください。", "查看电动车型、版本和参考价格；联系确认库存、优惠和试驾。", "전기차 모델, 트림 및 참고 가격을 확인하고 재고, 혜택, 시승은 문의하세요.", "Consultez les modèles électriques, finitions et prix indicatifs ; contactez-nous pour la disponibilité, les offres et un essai.", "Consulta modelos eléctricos, versiones y precios; contáctanos por disponibilidad, ofertas y pruebas."],
    "Đi phố hay đi xa?": ["City driving or long trips?", "街乗り？長距離？", "城市通勤还是长途出行？", "도심 주행인가요, 장거리인가요?", "Ville ou longs trajets ?", "¿Ciudad o viajes largos?"],
    "Kích thước xe, mức tiêu hao và hạ tầng sạc có thể ảnh hưởng trải nghiệm.": ["Vehicle size, energy use and charging infrastructure can shape your experience.", "車体サイズ、消費量、充電環境が使い心地に影響します。", "车辆尺寸、能耗和充电设施都会影响使用体验。", "차량 크기, 에너지 소비량 및 충전 인프라가 이용 경험에 영향을 줄 수 있습니다.", "La taille, la consommation et l’infrastructure de recharge influencent l’expérience.", "El tamaño, el consumo y la infraestructura de carga pueden influir en la experiencia."],
    "Đi một mình hay cả nhà?": ["Driving solo or with family?", "一人で？家族と？", "独自出行还是全家同行？", "혼자 타나요, 가족과 타나요?", "Seul ou en famille ?", "¿Solo o en familia?"],
    "Cân nhắc số chỗ, khoang hành lý, ghế trẻ em và điều kiện sử dụng thực tế.": ["Consider seating, luggage space, child seats and real-world use.", "座席数、荷室、チャイルドシート、実際の使い方を検討しましょう。", "考虑座位数、行李空间、儿童座椅和实际使用场景。", "좌석 수, 적재 공간, 어린이 좌석 및 실제 사용 조건을 고려하세요.", "Pensez aux places, au coffre, aux sièges enfants et à l’usage réel.", "Ten en cuenta plazas, maletero, sillas infantiles y uso real."],
    "Phiên bản nào đang bán?": ["Which trim is currently available?", "現在販売中のグレードは？", "目前销售哪个版本？", "현재 판매 중인 트림은 무엇인가요?", "Quelle finition est actuellement proposée ?", "¿Qué versión está disponible actualmente?"],
    "Đối chiếu trang hãng và đại lý chính thức; giá, trang bị và chính sách có thể cập nhật.": ["Check the manufacturer or authorized dealer; prices, equipment and policies may change.", "メーカー・正規販売店でご確認ください。価格、装備、条件は変更される場合があります。", "请以厂商或授权经销商信息为准；价格、配置和政策可能更新。", "제조사 또는 공식 딜러에서 확인하세요. 가격, 사양 및 정책은 변경될 수 있습니다.", "Vérifiez auprès du constructeur ou d’un concessionnaire agréé ; prix, équipements et politiques peuvent évoluer.", "Consulta al fabricante o concesionario autorizado; precios, equipamiento y políticas pueden cambiar."],
    "APEX MOTORS · Giá tham khảo có thể thay đổi theo phiên bản, khu vực và chương trình bán hàng.": ["APEX MOTORS · Reference prices may vary by trim, region and sales offer.", "APEX MOTORS · 参考価格はグレード、地域、販売施策により異なります。", "APEX MOTORS · 参考价格可能因版本、地区和销售活动而异。", "APEX MOTORS · 참고 가격은 트림, 지역 및 판매 프로모션에 따라 달라질 수 있습니다.", "APEX MOTORS · Les prix indicatifs varient selon la finition, la région et les offres.", "APEX MOTORS · Los precios de referencia varían según versión, zona y promociones."],
    "Giá tham khảo từ nguồn công khai · Xác nhận giá và xe sẵn khi liên hệ": ["Publicly sourced reference prices · Confirm current price and availability when contacting us", "公開情報に基づく参考価格 · 現在の価格と在庫はお問い合わせください", "公开来源参考价格 · 联系时确认当前售价和库存", "공개 자료 기준 참고 가격 · 문의 시 현재 가격과 재고를 확인하세요", "Prix indicatifs issus de sources publiques · Confirmez le prix et la disponibilité en nous contactant", "Precios orientativos de fuentes públicas · Confirma precio y disponibilidad al contactarnos"],
    "DANH MỤC XE ĐANG KINH DOANH": ["CARS AVAILABLE", "取扱車種", "在售车型", "판매 차량", "VÉHICULES PROPOSÉS", "VEHÍCULOS DISPONIBLES"],
    "Chọn thương hiệu để lọc mẫu xe, xem giá tham khảo và gửi yêu cầu tư vấn mua xe.": ["Choose a brand to filter models, view reference prices and request purchase advice.", "ブランドを選んで車種を絞り込み、参考価格を確認して購入相談をお申し込みください。", "选择品牌以筛选车型、查看参考价格并提交购车咨询。", "브랜드를 선택해 모델을 필터링하고 참고 가격을 확인한 뒤 구매 상담을 요청하세요.", "Choisissez une marque pour filtrer les modèles, consulter les prix indicatifs et demander conseil.", "Elige una marca para filtrar modelos, consultar precios orientativos y solicitar asesoramiento."],
    "Xe điện phù hợp nhu cầu của bạn.": ["An electric car that fits your needs.", "あなたに合う電気自動車。", "适合你需求的电动汽车。", "필요에 맞는 전기차.", "Un véhicule électrique adapté à vos besoins.", "Un coche eléctrico que se adapta a ti."],
    "XEM CÁC MẪU XE ĐIỆN": ["BROWSE ELECTRIC CARS", "電気自動車を見る", "查看电动汽车", "전기차 보기", "VOIR LES VOITURES ÉLECTRIQUES", "VER COCHES ELÉCTRICOS"],
    "Tìm mẫu xe hoặc hãng": ["Search model or brand", "車種・ブランドを検索", "搜索车型或品牌", "모델 또는 브랜드 검색", "Rechercher un modèle ou une marque", "Buscar modelo o marca"],
    "Tất cả hãng": ["All brands", "すべてのブランド", "全部品牌", "모든 브랜드", "Toutes les marques", "Todas las marcas"],
    "Tất cả nhóm xe": ["All vehicle types", "すべての車種", "全部车型", "모든 차종", "Tous les types", "Todos los tipos"],
    "Nhóm xe": ["Vehicle type", "車種", "车型", "차종", "Type de véhicule", "Tipo de vehículo"],
    "Xe mới nhiều phân khúc, xem giá và hỏi mua.": ["New cars across segments · view prices and enquire", "多彩な新車、価格確認・購入相談", "多种新车，查看价格并咨询购买", "다양한 신차 · 가격 확인 및 구매 문의", "Des nouveautés par segment · prix et demande d’achat", "Novedades de varios segmentos · consulta precios y compra"],
    "Chọn mẫu xe để xem thông tin, mức giá tham khảo và gửi yêu cầu mua xe. Giá và tình trạng có thể thay đổi theo khu vực, phiên bản và thời điểm.": ["Select a model for details, reference pricing and purchase enquiries. Prices and availability vary by region, trim and date.", "車種を選ぶと詳細、参考価格、購入相談をご覧いただけます。価格や在庫は地域、グレード、時期により異なります。", "选择车型以查看详情、参考价格并提交购车咨询。价格和库存会因地区、版本和时间而异。", "모델을 선택해 상세 정보와 참고 가격을 확인하고 구매 문의를 보내세요. 가격과 재고는 지역, 트림, 시기에 따라 달라질 수 있습니다.", "Sélectionnez un modèle pour consulter les détails, les prix indicatifs et envoyer une demande. Prix et disponibilité varient selon la région, la finition et la date.", "Elige un modelo para ver detalles, precios orientativos y enviar una consulta. El precio y la disponibilidad varían según la zona, versión y fecha."],
    "Mẫu xe điện cỡ nhỏ hướng đến nhu cầu di chuyển trong đô thị.": ["A small electric car designed for city travel.", "都市移動向けの小型電気自動車。", "面向城市出行的小型电动汽车。", "도심 이동을 위한 소형 전기차입니다.", "Une petite voiture électrique conçue pour la ville.", "Un coche eléctrico pequeño pensado para la ciudad."],
    "SUV điện cỡ nhỏ trong dải sản phẩm VinFast tại Việt Nam.": ["A small electric SUV in VinFast's Vietnam lineup.", "ベトナム向けVinFastラインアップの小型電動SUV。", "VinFast 在越南销售的小型电动 SUV。", "베트남 VinFast 라인업의 소형 전기 SUV입니다.", "Un petit SUV électrique de la gamme VinFast au Vietnam.", "Un SUV eléctrico pequeño de la gama VinFast en Vietnam."],
    "SUV điện cỡ B, lựa chọn cho nhu cầu đô thị và gia đình nhỏ.": ["A B-segment electric SUV for city use and small families.", "街乗りや少人数の家族向けBセグメント電動SUV。", "面向城市出行和小家庭的 B 级电动 SUV。", "도심 및 소가족을 위한 B세그먼트 전기 SUV입니다.", "Un SUV électrique du segment B pour la ville et les petites familles.", "Un SUV eléctrico del segmento B para ciudad y familias pequeñas."],
    "SUV điện cỡ C với thiết kế hướng đến nhóm khách hàng gia đình.": ["A C-segment electric SUV designed with families in mind.", "ファミリー層を想定したCセグメント電動SUV。", "面向家庭用户设计的 C 级电动 SUV。", "가족 고객을 고려한 C세그먼트 전기 SUV입니다.", "Un SUV électrique du segment C pensé pour les familles.", "Un SUV eléctrico del segmento C pensado para familias."],
    "SUV điện cỡ trung; cần đối chiếu thông số theo phiên bản bán tại Việt Nam.": ["A midsize electric SUV; verify specifications for the Vietnam-market trim.", "ミッドサイズ電動SUV。ベトナム販売仕様の諸元をご確認ください。", "中型电动 SUV；请核对越南销售版本的参数。", "중형 전기 SUV입니다. 베트남 판매 트림의 사양을 확인하세요.", "SUV électrique intermédiaire ; vérifiez les caractéristiques de la version vendue au Vietnam.", "SUV eléctrico mediano; verifica las especificaciones de la versión vendida en Vietnam."],
    "Sedan cỡ B quen thuộc, thường được cân nhắc cho nhu cầu cá nhân và gia đình.": ["A familiar B-segment sedan often considered for personal and family use.", "個人・家族での利用によく検討される定番Bセダン。", "常见的 B 级轿车，常用于个人和家庭出行选择。", "개인 및 가족용으로 자주 고려되는 친숙한 B세그먼트 세단입니다.", "Une berline du segment B souvent envisagée pour un usage personnel ou familial.", "Un sedán del segmento B habitual para uso personal y familiar."],
    "Crossover gầm cao; dải phiên bản có thể khác theo năm và thị trường.": ["A raised crossover; available trims may vary by year and market.", "車高のあるクロスオーバー。グレードは年式・市場により異なります。", "高底盘跨界车；版本可能因年份和市场而异。", "차고가 높은 크로스오버로, 연식과 시장에 따라 트림이 다를 수 있습니다.", "Un crossover surélevé ; les finitions varient selon l’année et le marché.", "Un crossover elevado; las versiones varían según el año y el mercado."],
    "Sedan cỡ B cho nhu cầu di chuyển hàng ngày và sử dụng gia đình.": ["A B-segment sedan for daily travel and family use.", "日常移動や家族利用に適したBセダン。", "适合日常出行和家庭使用的 B 级轿车。", "일상 주행과 가족용에 적합한 B세그먼트 세단입니다.", "Une berline du segment B pour les trajets quotidiens et familiaux.", "Un sedán del segmento B para desplazamientos diarios y uso familiar."],
    "Sedan cỡ B được nhiều người biết đến trên thị trường xe Việt.": ["A well-known B-segment sedan in Vietnam.", "ベトナム市場でよく知られるBセダン。", "越南市场上广为人知的 B 级轿车。", "베트남 시장에서 잘 알려진 B세그먼트 세단입니다.", "Une berline du segment B bien connue au Vietnam.", "Un sedán del segmento B muy conocido en Vietnam."],
    "Xe đa dụng hướng đến gia đình và nhu cầu chở nhiều hành khách.": ["A versatile vehicle aimed at families and passenger-carrying needs.", "家族や多人数乗車向けの多目的車。", "面向家庭和多人乘坐需求的多用途车型。", "가족과 다인승 이동에 적합한 다목적 차량입니다.", "Un véhicule polyvalent destiné aux familles et au transport de passagers.", "Un vehículo versátil para familias y transporte de pasajeros."],
    "Bán tải đa dụng cho công việc, đi đường dài và nhiều điều kiện sử dụng.": ["A versatile pickup for work, long trips and varied conditions.", "仕事や長距離、多様な用途に使えるピックアップ。", "适用于工作、长途和多种场景的多用途皮卡。", "업무, 장거리 및 다양한 환경에 활용할 수 있는 픽업입니다.", "Un pick-up polyvalent pour le travail, les longs trajets et divers usages.", "Una pickup versátil para trabajo, viajes largos y distintos usos."],
    "SUV đô thị cỡ nhỏ, một ví dụ tiêu biểu trong nhóm xe gầm cao phổ thông.": ["A small urban SUV and a representative mainstream high-riding model.", "小型都市型SUV。一般的な高架型モデルの一例です。", "小型城市 SUV，是主流高底盘车型的代表之一。", "소형 도심 SUV로 대중적인 고차체 모델의 한 예입니다.", "Un petit SUV urbain représentatif des modèles surélevés grand public.", "Un SUV urbano pequeño, representativo de los modelos elevados generalistas."],
    "Crossover cỡ C thường được cân nhắc cho nhu cầu đi phố và gia đình.": ["A C-segment crossover often considered for city and family use.", "街乗りや家族利用で検討されることが多いCセグメントクロスオーバー。", "常被考虑用于城市和家庭出行的 C 级跨界车。", "도심 및 가족용으로 자주 고려되는 C세그먼트 크로스오버입니다.", "Un crossover du segment C souvent envisagé pour la ville et la famille.", "Un crossover del segmento C habitual para ciudad y familia."],
    "SUV gia đình; cấu hình động cơ và số chỗ phụ thuộc phiên bản.": ["A family SUV; engine and seating vary by trim.", "ファミリーSUV。エンジンと座席数はグレードにより異なります。", "家庭 SUV；发动机和座位数因版本而异。", "가족용 SUV이며 엔진과 좌석 수는 트림별로 다릅니다.", "Un SUV familial ; moteur et nombre de places selon la finition.", "Un SUV familiar; motor y plazas según versión."],
    "SUV đô thị cỡ B, bổ sung thêm lựa chọn gầm cao của Mitsubishi.": ["A B-segment urban SUV adding another raised option from Mitsubishi.", "三菱の高架型ラインアップに加わるBセグメント都市型SUV。", "三菱补充的一款 B 级城市高底盘 SUV。", "미쓰비시의 고차체 선택지를 더하는 B세그먼트 도심 SUV입니다.", "Un SUV urbain du segment B qui complète l’offre surélevée de Mitsubishi.", "Un SUV urbano del segmento B que amplía la oferta elevada de Mitsubishi."],
    "Mẫu xe đa dụng hướng đến gia đình; cấu hình có thể đổi theo đời xe.": ["A family-oriented multipurpose vehicle; configuration varies by model year.", "家族向け多目的車。仕様はモデルイヤーにより異なります。", "面向家庭的多用途车型；配置可能因年款而变化。", "가족용 다목적 차량으로 연식에 따라 구성이 달라질 수 있습니다.", "Un véhicule polyvalent familial ; la configuration varie selon l’année-modèle.", "Un vehículo polivalente familiar; la configuración varía según el año-modelo."],
    "Bán tải thiên về tính đa dụng, phục vụ công việc và di chuyển đường dài.": ["A practical pickup for work and long-distance travel.", "仕事や長距離移動に適した実用的なピックアップ。", "注重实用性，适合工作和长途出行的皮卡。", "업무 및 장거리 주행에 실용적인 픽업입니다.", "Un pick-up pratique pour le travail et les longs trajets.", "Una pickup práctica para trabajo y viajes largos."],
    "SUV điện, ví dụ cho lựa chọn xe điện từ thương hiệu quốc tế tại Việt Nam.": ["An electric SUV representing an international EV option in Vietnam.", "ベトナムで選べる海外ブランド電動SUVの一例。", "在越南可选的国际品牌电动 SUV 之一。", "베트남에서 선택 가능한 글로벌 브랜드 전기 SUV의 한 예입니다.", "Un SUV électrique représentant une option internationale au Vietnam.", "Un SUV eléctrico que representa una opción internacional en Vietnam."],
    "SUV đô thị mang phong cách thiết kế châu Âu; trang bị theo phiên bản.": ["A city SUV with European design; equipment varies by trim.", "欧州デザインの都市型SUV。装備はグレードにより異なります。", "采用欧洲设计风格的城市 SUV；配置因版本而异。", "유럽 디자인의 도심 SUV이며 장비는 트림별로 다릅니다.", "Un SUV urbain au style européen ; équipements selon la finition.", "Un SUV urbano de diseño europeo; equipamiento según versión."],
    "Hatchback thuần điện, thêm lựa chọn ngoài nhóm SUV điện.": ["A fully electric hatchback, offering an alternative to electric SUVs.", "電動SUV以外の選択肢となる電気ハッチバック。", "纯电动两厢车，为电动 SUV 之外提供另一选择。", "전기 SUV 외의 대안인 순수 전기 해치백입니다.", "Une berline compacte électrique, alternative aux SUV électriques.", "Un hatchback totalmente eléctrico como alternativa a los SUV eléctricos."],
    "Sedan hạng sang; có các cấu hình khác nhau tùy phiên bản và đời xe.": ["A luxury sedan with configurations varying by trim and model year.", "グレード・年式により仕様が異なる高級セダン。", "豪华轿车，配置因版本和年款而异。", "트림과 연식에 따라 구성이 다른 고급 세단입니다.", "Une berline de luxe dont la configuration varie selon la finition et l’année.", "Un sedán de lujo con configuraciones según versión y año."],
    "Sedan hạng sang cỡ nhỏ, phù hợp người tìm hiểu xe thiên về cảm giác lái.": ["A compact luxury sedan for drivers interested in a more engaging drive.", "走りを重視する方に向けた小型高級セダン。", "适合注重驾驶感受用户的紧凑型豪华轿车。", "운전의 즐거움을 중시하는 고객을 위한 소형 고급 세단입니다.", "Une berline compacte de luxe pour les amateurs de conduite.", "Un sedán compacto de lujo para quienes valoran la conducción."],
    "Chọn ngôn ngữ": ["Choose language", "言語を選択", "选择语言", "언어 선택", "Choisir la langue", "Elegir idioma"],
    "Tạo tài khoản": ["Create an account", "アカウントを作成", "创建账户", "계정 만들기", "Créer un compte", "Crear una cuenta"],
    "Đăng ký bằng email. Bạn cần xác minh email trước lần đăng nhập đầu tiên.": ["Register with email. Verify your email before your first sign-in.", "メールで登録します。初回ログイン前にメール認証が必要です。", "使用电子邮件注册。首次登录前需要验证邮箱。", "이메일로 가입하세요. 첫 로그인 전에 이메일 인증이 필요합니다.", "Inscrivez-vous par e-mail. Vous devez vérifier votre adresse avant la première connexion.", "Regístrate con tu correo. Debes verificarlo antes del primer inicio de sesión."],
    "Nhập lại mật khẩu": ["Confirm password", "パスワードを再入力", "再次输入密码", "비밀번호 다시 입력", "Confirmer le mot de passe", "Repite la contraseña"],
    "TẠO TÀI KHOẢN": ["CREATE ACCOUNT", "アカウントを作成", "创建账户", "계정 만들기", "CRÉER UN COMPTE", "CREAR CUENTA"],
    "Đã có tài khoản?": ["Already have an account?", "すでにアカウントをお持ちですか？", "已有账户？", "이미 계정이 있으신가요?", "Vous avez déjà un compte ?", "¿Ya tienes una cuenta?"],
    "Mật khẩu được gửi trực tiếp đến Firebase Authentication qua kết nối bảo mật; website không ghi mật khẩu vào mã nguồn hoặc lưu trữ cục bộ.": ["Your password is sent securely to Firebase Authentication; this website does not put it in source code or store it locally.", "パスワードは安全な接続でFirebase Authenticationに送信され、このサイトのソースコードやローカルには保存されません。", "密码通过安全连接直接发送至 Firebase Authentication；网站不会将其写入源代码或本地存储。", "비밀번호는 보안 연결을 통해 Firebase Authentication으로 전송되며 웹사이트 소스 코드나 로컬에 저장되지 않습니다.", "Votre mot de passe est transmis de façon sécurisée à Firebase Authentication ; le site ne l’inscrit pas dans son code ni ne le stocke localement.", "La contraseña se envía de forma segura a Firebase Authentication; el sitio no la incluye en el código ni la guarda localmente."],
    "Đăng nhập để tiếp tục sử dụng các tiện ích APEX Motors.": ["Sign in to continue using APEX Motors features.", "ログインしてAPEX Motorsの機能を引き続きご利用ください。", "登录以继续使用 APEX Motors 功能。", "로그인하여 APEX Motors 기능을 계속 이용하세요.", "Connectez-vous pour continuer à utiliser les services APEX Motors.", "Inicia sesión para seguir usando las funciones de APEX Motors."],
    "Quên mật khẩu?": ["Forgot password?", "パスワードをお忘れですか？", "忘记密码？", "비밀번호를 잊으셨나요?", "Mot de passe oublié ?", "¿Olvidaste tu contraseña?"],
    "ĐĂNG NHẬP": ["SIGN IN", "ログイン", "登录", "로그인", "CONNEXION", "INICIAR SESIÓN"],
    "Chưa có tài khoản?": ["Don't have an account?", "アカウントをお持ちでないですか？", "还没有账户？", "계정이 없으신가요?", "Vous n’avez pas de compte ?", "¿No tienes una cuenta?"],
    "Xác thực email và mật khẩu được xử lý trực tiếp bởi Firebase Authentication.": ["Email and password authentication is handled directly by Firebase Authentication.", "メールとパスワードの認証はFirebase Authenticationで直接処理されます。", "电子邮件和密码验证由 Firebase Authentication 直接处理。", "이메일 및 비밀번호 인증은 Firebase Authentication에서 직접 처리됩니다.", "L’authentification de l’adresse e-mail et du mot de passe est gérée par Firebase Authentication.", "Firebase Authentication gestiona directamente la verificación del correo y la contraseña."],
    "Email": ["Email", "メールアドレス", "电子邮件", "이메일", "E-mail", "Correo electrónico"],
    "Mật khẩu": ["Password", "パスワード", "密码", "비밀번호", "Mot de passe", "Contraseña"],
    "Tìm xe phù hợp, nhận tư vấn rõ ràng.": ["Find the right car and get clear advice.", "ぴったりの車を見つけ、分かりやすい相談を。", "找到合适的汽车，获得清晰的购车建议。", "알맞은 차량을 찾고 명확한 상담을 받아보세요.", "Trouvez la voiture qui vous convient et obtenez des conseils clairs.", "Encuentra el coche adecuado y recibe asesoramiento claro."],
    "VỀ APEX MOTORS": ["ABOUT APEX MOTORS", "APEX MOTORSについて", "关于 APEX MOTORS", "APEX MOTORS 소개", "À PROPOS D’APEX MOTORS", "SOBRE APEX MOTORS"],
    "Thông tin được tổng hợp từ nguồn công khai, không thay thế báo giá chính thức. Chúng tôi không công bố tồn kho trực tiếp nếu chưa được xác nhận.": ["Information is compiled from public sources and is not an official quote. We do not claim live inventory unless confirmed.", "情報は公開資料に基づくもので、正式な見積もりではありません。確認前にリアルタイム在庫を表示することはありません。", "信息汇编自公开来源，不代替正式报价。未经确认，我们不会声称有实时库存。", "정보는 공개 자료를 바탕으로 하며 공식 견적이 아닙니다. 확인되지 않은 실시간 재고를 표시하지 않습니다.", "Les informations proviennent de sources publiques et ne constituent pas un devis officiel. Aucun stock en temps réel n’est annoncé sans confirmation.", "La información procede de fuentes públicas y no sustituye una cotización oficial. No afirmamos disponibilidad en tiempo real sin confirmación."],
    "XEM DANH MỤC XE": ["BROWSE CARS", "車種一覧を見る", "查看车型", "차량 목록 보기", "VOIR LES MODÈLES", "VER MODELOS"],
    "THAM KHẢO": ["REFERENCE", "参考情報", "参考", "참고", "RÉFÉRENCE", "REFERENCIA"],
    "Giá và phiên bản có nguồn tham chiếu": ["Prices and trims include reference sources", "価格・グレードに参照元を記載", "价格与版本附有参考来源", "가격 및 트림 참고 출처 제공", "Prix et finitions avec sources de référence", "Precios y versiones con fuentes de referencia"],
    "Quan tâm tới đường sá và nhu cầu tại Việt Nam": ["Focused on Vietnamese roads and needs", "ベトナムの道路事情とニーズを重視", "关注越南道路和实际需求", "베트남 도로와 이용 수요를 고려", "Adapté aux routes et besoins du Vietnam", "Atención a las carreteras y necesidades de Vietnam"],
    "Xác nhận giá, xe sẵn và lịch lái thử": ["Confirm pricing, availability and test drives", "価格・在庫・試乗を確認", "确认价格、库存和试驾安排", "가격, 재고, 시승 일정을 확인", "Confirmer le prix, la disponibilité et l’essai", "Confirma precio, disponibilidad y prueba"],
    "Giá rõ ràng, tình trạng cần xác nhận.": ["Clear reference prices; availability must be confirmed.", "参考価格を明示。在庫状況は要確認。", "参考价格清晰，库存情况需确认。", "참고 가격은 명확하게, 재고는 확인이 필요합니다.", "Prix indicatifs clairs ; disponibilité à confirmer.", "Precios de referencia claros; disponibilidad por confirmar."],
    "Mức giá được ghi kèm nguồn công khai để tham khảo, không phải báo giá cam kết của APEX Motors.": ["Prices cite public sources for reference and are not binding quotes from APEX Motors.", "価格は公開情報を参考として記載しており、APEX Motorsの確定見積もりではありません。", "所列价格附公开来源供参考，并非 APEX Motors 的承诺报价。", "가격은 공개 자료를 참고용으로 표기하며 APEX Motors의 확정 견적이 아닙니다.", "Les prix citent des sources publiques à titre indicatif et ne constituent pas une offre ferme d’APEX Motors.", "Los precios citan fuentes públicas como referencia y no son una oferta vinculante de APEX Motors."],
    "Phiên bản có thể khác nhau": ["Trims may vary", "グレードは異なる場合があります", "版本可能不同", "트림은 다를 수 있습니다", "Les finitions peuvent varier", "Las versiones pueden variar"],
    "Trang bị, mức giá, tình trạng phân phối và thông số thay đổi theo thời điểm, phiên bản và chính sách của hãng.": ["Equipment, prices, distribution and specifications vary by date, trim and manufacturer policy.", "装備、価格、販売状況、仕様は時期・グレード・メーカー方針により異なります。", "配置、价格、销售状态和规格会因时间、版本及厂商政策而变化。", "장비, 가격, 판매 상태 및 사양은 시기, 트림, 제조사 정책에 따라 달라집니다.", "Équipements, prix, disponibilité et caractéristiques varient selon la date, la finition et la politique du constructeur.", "Equipamiento, precios, disponibilidad y especificaciones varían según la fecha, versión y política del fabricante."],
    "Liên hệ để xác nhận phiên bản, giá chốt, ưu đãi, xe sẵn và thời gian giao xe.": ["Contact us to confirm trim, final price, offers, availability and delivery time.", "グレード、最終価格、特典、在庫、納車時期はお問い合わせください。", "请联系确认版本、最终价格、优惠、库存和交付时间。", "트림, 최종 가격, 혜택, 재고 및 인도 시기는 문의해 주세요.", "Contactez-nous pour confirmer la finition, le prix final, les offres, la disponibilité et le délai de livraison.", "Contáctanos para confirmar versión, precio final, ofertas, disponibilidad y plazo de entrega."],
    "Nhận báo giá & tư vấn": ["Get a quote & advice", "見積もり・相談", "获取报价与咨询", "견적 및 상담 받기", "Obtenir un devis et des conseils", "Pide presupuesto y asesoría"],
    "Nhận báo giá": ["Get a quote", "見積もりを依頼", "获取报价", "견적 받기", "Obtenir un devis", "Pedir presupuesto"],
    "Tìm chiếc xe tiếp theo của bạn.": ["Find your next car.", "次の一台を見つけよう。", "寻找你的下一辆车。", "다음 차를 찾아보세요.", "Trouvez votre prochaine voiture.", "Encuentra tu próximo coche."],
    "Chọn xe phù hợp,": ["Choose the right car,", "ぴったりの車を選び、", "选择合适的汽车，", "알맞은 차량을 선택하고,", "Choisissez la voiture idéale,", "Elige el coche adecuado,"],
    "nhận báo giá rõ ràng.": ["get a clear quote.", "明確な見積もりを。", "获取清晰报价。", "명확한 견적을 받아보세요.", "obtenez un devis clair.", "recibe un presupuesto claro."],
    "Tìm xe theo thương hiệu bạn quan tâm.": ["Browse cars by the brands you like.", "気になるブランドから車を探す。", "按你关注的品牌查找车型。", "관심 있는 브랜드별로 차량을 찾아보세요.", "Trouvez une voiture par marque.", "Busca coches por marca."],
    "Trạm sạc": ["Charging stations", "充電ステーション", "充电站", "충전소", "Bornes de recharge", "Estaciones de carga"],
    "Xe đang bán": ["Cars for sale", "販売中の車", "在售车辆", "판매 차량", "Voitures à vendre", "Coches en venta"],
    "Yêu cầu tư vấn mua xe | APEX Motors": ["Car Purchase Enquiry | APEX Motors", "車の購入相談 | APEX Motors", "购车咨询 | APEX Motors", "차량 구매 문의 | APEX Motors", "Demande d’achat | APEX Motors", "Consulta de compra | APEX Motors"],
    "Để lại nhu cầu của bạn. APEX sẽ liên hệ để xác nhận phiên bản, giá bán hiện tại, tình trạng xe và lịch lái thử.": ["Leave your details and APEX will contact you to confirm trim, current price, availability and test-drive options.", "ご希望をお知らせください。APEXよりグレード、現在価格、在庫、試乗についてご連絡します。", "请留下您的需求，APEX 将联系您确认版本、当前价格、库存和试驾安排。", "요청을 남기시면 APEX가 트림, 현재 가격, 재고 및 시승 일정을 확인해 연락드립니다.", "Laissez-nous votre demande ; APEX vous contactera pour confirmer la finition, le prix actuel, la disponibilité et l’essai.", "Déjanos tu solicitud y APEX te contactará para confirmar versión, precio actual, disponibilidad y prueba de conducción."],
    "Họ và tên": ["Full name", "氏名", "姓名", "성명", "Nom complet", "Nombre completo"],
    "Số điện thoại": ["Phone number", "電話番号", "电话号码", "전화번호", "Téléphone", "Teléfono"],
    "Mẫu xe quan tâm": ["Model of interest", "希望車種", "意向车型", "관심 모델", "Modèle souhaité", "Modelo de interés"],
    "Chọn mẫu xe": ["Select a model", "車種を選択", "选择车型", "모델 선택", "Choisir un modèle", "Elige un modelo"],
    "Nhu cầu": ["Enquiry type", "ご希望内容", "咨询事项", "문의 내용", "Votre demande", "Tipo de solicitud"],
    "Chọn nhu cầu": ["Select an enquiry type", "内容を選択", "选择咨询事项", "문의 유형 선택", "Choisir un motif", "Elige el tipo de solicitud"],
    "Khu vực nhận xe": ["Delivery area", "納車エリア", "交车区域", "인도 지역", "Zone de livraison", "Zona de entrega"],
    "Tỉnh / thành, quận / huyện": ["Province/city, district", "省・市、区", "省/市、区县", "시/도, 구/군", "Province/ville, district", "Provincia/ciudad, distrito"],
    "Ghi chú": ["Notes", "備考", "备注", "메모", "Notes", "Notas"],
    "GỬI YÊU CẦU": ["SEND ENQUIRY", "問い合わせを送信", "提交咨询", "문의 보내기", "ENVOYER LA DEMANDE", "ENVIAR SOLICITUD"],
    "Gửi yêu cầu sẽ mở ứng dụng email": ["Submitting opens your email app", "送信するとメールアプリが開きます", "提交后将打开邮件应用", "제출하면 이메일 앱이 열립니다", "L’envoi ouvre votre application e-mail", "Al enviar se abrirá tu aplicación de correo"],
    "Hãng xe & mẫu xe": ["Brands & models", "ブランド・車種", "品牌与车型", "브랜드 및 모델", "Marques et modèles", "Marcas y modelos"],
    "Đăng nhập": ["Sign in", "ログイン", "登录", "로그인", "Connexion", "Iniciar sesión"],
    "Đăng ký": ["Create account", "新規登録", "注册", "가입하기", "Créer un compte", "Crear cuenta"],
    "Giới thiệu | APEX Motors": ["About | APEX Motors", "紹介 | APEX Motors", "关于 | APEX Motors", "소개 | APEX Motors", "À propos | APEX Motors", "Acerca de | APEX Motors"],
    "APEX Motors xây dựng danh mục xe nhiều thương hiệu để khách hàng tham khảo phiên bản, mức giá công khai và gửi yêu cầu báo giá, kiểm tra xe sẵn hoặc đặt lịch lái thử. Giá trên website là tham khảo; giá bán cuối cùng và tình trạng xe cần xác nhận tại thời điểm liên hệ.": ["APEX Motors presents cars from multiple brands with public reference prices, quote requests, availability checks and test-drive enquiries. Website prices are indicative; confirm final pricing and availability when contacting us.", "APEX Motorsでは複数ブランドの車種と公開参考価格を紹介し、見積もり・在庫確認・試乗を受け付けます。掲載価格は参考です。最終価格と在庫はお問い合わせ時にご確認ください。", "APEX Motors 汇集多个品牌车型和公开参考价格，可提交报价、库存查询及试驾请求。网站价格仅供参考；最终价格与库存请联系确认。", "APEX Motors는 여러 브랜드 차량과 공개 참고 가격을 소개하며 견적, 재고 확인 및 시승 요청을 받습니다. 웹사이트 가격은 참고용이며 최종 가격과 재고는 문의 시 확인하세요.", "APEX Motors présente plusieurs marques et leurs prix indicatifs publics, et reçoit les demandes de devis, de disponibilité et d’essai. Les prix du site sont indicatifs ; confirmez le prix final et le stock en nous contactant.", "APEX Motors presenta vehículos de varias marcas con precios públicos orientativos y permite solicitar cotización, disponibilidad y pruebas. Los precios son orientativos; confirma precio final y stock al contactarnos."],
    "THỰC TẾ": ["PRACTICAL", "実用性", "务实", "실용성", "PRATIQUE", "PRÁCTICO"],
    "TƯ VẤN": ["ADVICE", "ご相談", "咨询", "상담", "CONSEIL", "ASESORÍA"],
    "THÔNG TIN MUA XE": ["BUYING INFORMATION", "購入情報", "购车信息", "구매 정보", "INFORMATIONS D’ACHAT", "INFORMACIÓN DE COMPRA"],
    "Xác nhận trước khi mua": ["Confirm before purchase", "購入前に確認", "购买前确认", "구매 전 확인", "À confirmer avant l’achat", "Confirma antes de comprar"],
    "Xe đang bán | APEX Motors": ["Cars for Sale | APEX Motors", "販売中の車 | APEX Motors", "在售车辆 | APEX Motors", "판매 차량 | APEX Motors", "Voitures à vendre | APEX Motors", "Coches en venta | APEX Motors"],
    "Xem các thương hiệu và mẫu xe đang được quan tâm, so sánh phiên bản và gửi yêu cầu để nhận tư vấn mua xe.": ["Explore popular brands and models, compare trims and request purchase advice.", "注目のブランド・車種を見て、グレードを比較し購入相談をお申し込みください。", "浏览热门品牌和车型、比较版本并提交购车咨询。", "관심 브랜드와 모델을 살펴보고 트림을 비교한 뒤 구매 상담을 요청하세요.", "Découvrez les marques et modèles, comparez les finitions et demandez conseil pour votre achat.", "Explora marcas y modelos, compara versiones y solicita asesoramiento de compra."],
    "Giá dưới đây là giá niêm yết/giá công khai tham khảo từ nguồn trực tuyến, chưa gồm lăn bánh và ưu đãi riêng. APEX chưa kết nối dữ liệu tồn kho trực tiếp; vui lòng liên hệ để xác nhận xe sẵn, đời xe, phiên bản và báo giá chốt.": ["Prices below are public online references, exclude on-road costs and individual offers, and are not live inventory. Contact APEX to confirm availability, model year, trim and final quote.", "以下はオンライン公開情報に基づく参考価格で、諸費用や個別特典を含みません。APEXはリアルタイム在庫と連携していません。年式・グレード・在庫・最終価格はお問い合わせください。", "以下为网络公开参考价，不含上牌费用及个别优惠；APEX 未连接实时库存。请联系确认现车、年款、版本和最终报价。", "아래 가격은 온라인 공개 참고 가격이며 등록 비용과 개별 혜택은 포함되지 않습니다. APEX는 실시간 재고와 연결되어 있지 않으므로 재고, 연식, 트림 및 최종 견적을 문의하세요.", "Les prix ci-dessous sont des références publiques en ligne, hors frais de mise en circulation et offres individuelles. APEX n’affiche pas le stock en temps réel ; contactez-nous pour confirmer disponibilité, année, finition et devis final.", "Los precios son referencias públicas en línea, no incluyen gastos de matriculación ni ofertas particulares, y no reflejan inventario en tiempo real. Contacta con APEX para confirmar disponibilidad, año, versión y precio final."],
    "LIÊN HỆ APEX MOTORS": ["CONTACT APEX MOTORS", "APEX MOTORSに問い合わせ", "联系 APEX MOTORS", "APEX MOTORS 문의", "CONTACTER APEX MOTORS", "CONTACTAR CON APEX MOTORS"],
    "Tìm hiểu các dòng xe điện tại Việt Nam": ["Explore electric cars in Vietnam", "ベトナムの電気自動車を見る", "了解越南电动车型", "베트남 전기차 알아보기", "Découvrez les voitures électriques au Vietnam", "Explora los eléctricos en Vietnam"],
    "Không tìm thấy xe phù hợp. Thử đổi từ khóa hoặc bộ lọc nhé.": ["No matching cars found. Try another search or filter.", "該当する車がありません。検索語やフィルターを変更してください。", "未找到匹配车型，请尝试更改关键词或筛选条件。", "일치하는 차량이 없습니다. 검색어나 필터를 바꿔보세요.", "Aucun véhicule correspondant. Modifiez votre recherche ou vos filtres.", "No se encontraron coches. Cambia la búsqueda o los filtros."],
    "Đặt tối đa ba mẫu xe cạnh nhau.": ["Compare up to three models side by side.", "最大3車種を並べて比較できます。", "最多可并排比较三款车型。", "최대 세 가지 모델을 나란히 비교하세요.", "Comparez jusqu’à trois modèles côte à côte.", "Compara hasta tres modelos en paralelo."],
    "So sánh ở mức phân khúc và kiểu truyền động; không thay thế bảng thông số chính thức.": ["Compare segments and powertrains; this does not replace official specifications.", "セグメントと駆動方式の比較です。公式諸元の代わりにはなりません。", "比较车型级别和动力形式；不能替代官方参数表。", "세그먼트와 구동 방식을 비교하며 공식 제원을 대체하지 않습니다.", "Compare les segments et motorisations ; cela ne remplace pas les caractéristiques officielles.", "Compara segmentos y sistemas de propulsión; no sustituye las especificaciones oficiales."],
    "Sedan hạng sang với các lựa chọn phiên bản theo từng thời điểm.": ["A luxury sedan with trims varying over time.", "時期により仕様が異なる高級セダン。", "豪华轿车，版本选择随时间变化。", "시기에 따라 트림이 달라지는 고급 세단입니다.", "Une berline de luxe dont les finitions évoluent selon la période.", "Un sedán de lujo con versiones que varían según la fecha."],
    "Kiểm tra xe sẵn / thời gian giao": ["Check availability / delivery time", "在庫・納車時期の確認", "查询现车 / 交付时间", "재고 / 인도 시기 확인", "Vérifier la disponibilité / le délai", "Consultar disponibilidad / plazo de entrega"],
    "Đặt lịch lái thử": ["Book a test drive", "試乗を予約", "预约试驾", "시승 예약", "Réserver un essai", "Reservar prueba de conducción"],
    "Tư vấn trả góp": ["Financing advice", "ローン相談", "分期付款咨询", "할부 상담", "Conseil financement", "Asesoría de financiación"],
    "Thu xe cũ đổi xe mới": ["Trade in your car", "下取り・乗り換え", "旧车置换新车", "중고차 보상 및 신차 교체", "Reprise de votre ancien véhicule", "Entrega tu coche usado como parte de pago"],
    "Bấm gửi sẽ mở ứng dụng email để bạn xem và xác nhận gửi yêu cầu. Giá niêm yết trên trang chỉ để tham khảo; báo giá, khuyến mại và tồn kho cần xác nhận theo thời điểm.": ["Submit opens your email app so you can review and send the request. Listed prices are indicative; quotes, offers and stock must be confirmed at the time.", "送信するとメールアプリが開き、内容を確認して送信できます。掲載価格は参考です。見積もり、特典、在庫はその時点でご確認ください。", "提交后将打开邮件应用，供您检查并发送请求。页面价格仅供参考；报价、优惠和库存需按当时情况确认。", "제출하면 이메일 앱에서 내용을 확인하고 요청을 보낼 수 있습니다. 표시 가격은 참고용이며 견적, 혜택 및 재고는 시점에 따라 확인해야 합니다.", "L’envoi ouvre votre messagerie pour vérifier et transmettre la demande. Les prix affichés sont indicatifs ; devis, offres et stock sont à confirmer au moment de la demande.", "Al enviar se abrirá tu correo para revisar y enviar la solicitud. Los precios son orientativos; cotizaciones, ofertas y disponibilidad deben confirmarse en el momento."],
    "Email tư vấn:": ["Sales email:", "相談用メール：", "咨询邮箱：", "상담 이메일:", "E-mail conseil :", "Correo de asesoría:"],
    "Nhắn qua Zalo ↗": ["Message us on Zalo ↗", "Zaloでメッセージ ↗", "通过 Zalo 联系 ↗", "Zalo로 문의하기 ↗", "Écrivez-nous sur Zalo ↗", "Escríbenos por Zalo ↗"],
    "APEX MOTORS · BẢN ĐỒ TIỆN ÍCH": ["APEX MOTORS · CHARGING MAP", "APEX MOTORS · 充電マップ", "APEX MOTORS · 充电地图", "APEX MOTORS · 충전 지도", "APEX MOTORS · CARTE DE RECHARGE", "APEX MOTORS · MAPA DE CARGA"],
    "Trạm sạc VinFast": ["VinFast charging stations", "VinFast充電ステーション", "VinFast充电站", "VinFast 충전소", "Bornes VinFast", "Estaciones VinFast"],
    "gần bạn ở đâu?": ["near you", "お近くの充電スポット", "就在您附近", "내 주변 어디에 있을까요?", "près de chez vous", "cerca de ti"],
    "TRA CỨU VỊ TRÍ": ["FIND A LOCATION", "場所を検索", "查找位置", "위치 찾기", "RECHERCHER UN LIEU", "BUSCAR UBICACIÓN"],
    "Bản đồ điểm sạc toàn quốc": ["Nationwide charging map", "全国充電マップ", "全国充电地图", "전국 충전 지도", "Carte nationale des bornes", "Mapa nacional de carga"],
    "Chọn trạm & chỉ đường trên Google Maps ↗": ["Choose a station & get directions on Google Maps ↗", "Google Mapsで充電スポットを選択してルート検索 ↗", "在 Google 地图选择充电站并导航 ↗", "Google 지도에서 충전소 선택 및 길찾기 ↗", "Choisir une borne et obtenir l’itinéraire sur Google Maps ↗", "Elige una estación y consulta la ruta en Google Maps ↗"],
    "Chọn tỉnh / thành": ["Select province / city", "省・市を選択", "选择省 / 市", "성 / 시 선택", "Choisir une province / ville", "Selecciona provincia / ciudad"],
    "Tra cứu điểm sạc xe điện trên bản đồ tương tác toàn quốc. Phóng to, thu nhỏ và di chuyển bản đồ để tìm khu vực; bản đồ cộng đồng có nhiều nhà cung cấp, còn trạm VinFast/V-Green có thể kiểm tra thêm trên công cụ chính thức.": ["Search EV charging locations on the nationwide interactive map. Zoom and pan to explore areas. The community map includes multiple providers; check VinFast/V-Green stations with the official locator as well.", "全国のインタラクティブマップでEV充電スポットを検索できます。地図を拡大・縮小、移動してエリアを探してください。コミュニティマップには複数事業者が含まれます。VinFast/V-Greenの充電スポットは公式検索でもご確認ください。", "在全国互动地图上查找电动汽车充电点。缩放并移动地图以探索区域。社区地图包含多个运营商；VinFast/V-Green 站点也可通过官方查询工具确认。", "전국 대화형 지도에서 전기차 충전소를 검색하세요. 지도를 확대·축소하고 이동해 지역을 찾을 수 있습니다. 커뮤니티 지도에는 여러 운영사가 포함되며 VinFast/V-Green 충전소는 공식 검색 도구에서도 확인하세요.", "Recherchez des bornes sur la carte interactive nationale. Zoomez et déplacez la carte pour explorer. La carte communautaire regroupe plusieurs opérateurs ; vérifiez aussi les bornes VinFast/V-Green avec l’outil officiel.", "Busca puntos de carga en el mapa interactivo nacional. Amplía y desplaza el mapa para explorar zonas. El mapa comunitario incluye varios operadores; consulta también el localizador oficial para VinFast/V-Green."],
    "MỞ BẢN ĐỒ V-GREEN CHÍNH THỨC ↗": ["OPEN OFFICIAL V-GREEN MAP ↗", "V-GREEN公式マップを開く ↗", "打开 V-GREEN 官方地图 ↗", "V-GREEN 공식 지도 열기 ↗", "OUVRIR LA CARTE OFFICIELLE V-GREEN ↗", "ABRIR MAPA OFICIAL DE V-GREEN ↗"],
    "Hướng dẫn tìm trạm từ VinFast ↗": ["VinFast station-finder guide ↗", "VinFast充電スポット検索ガイド ↗", "VinFast 充电站查询指南 ↗", "VinFast 충전소 검색 안내 ↗", "Guide VinFast pour trouver une borne ↗", "Guía de VinFast para encontrar estaciones ↗"],
    "Bản đồ nhúng là": ["The embedded map is", "埋め込みマップは", "嵌入地图是", "삽입된 지도는", "La carte intégrée est", "El mapa integrado es"],
    "bản đồ cộng đồng được chia sẻ trên diễn đàn VinFast": ["a community map shared on the VinFast forum", "VinFastフォーラムで共有されたコミュニティマップ", "VinFast 论坛分享的社区地图", "VinFast 포럼에서 공유된 커뮤니티 지도", "une carte communautaire partagée sur le forum VinFast", "un mapa comunitario compartido en el foro de VinFast"],
    ", có điều khiển phóng to/thu nhỏ và lớp nền vệ tinh của Google Maps. Đây không phải nguồn vận hành chính thức; vị trí, độ đầy đủ và trạng thái trạm có thể thay đổi. Hãy xác nhận địa chỉ, tình trạng cổng sạc và khả năng sử dụng trên bản đồ/ứng dụng VinFast hoặc V-Green trước khi khởi hành.": ["with zoom controls and Google Maps satellite imagery. This is not an official live source; station locations, coverage and status can change. Confirm the address, charger status and availability in the VinFast or V-Green app/map before travelling.", "Google Mapsの衛星画像とズーム操作を利用できます。公式のリアルタイム情報ではありません。場所、掲載状況、稼働状態は変わる場合があります。出発前にVinFastまたはV-Greenの地図・アプリで住所と利用状況をご確認ください。", "支持缩放并使用 Google 地图卫星底图。此地图并非官方实时信息源；站点位置、覆盖和状态可能变化。出发前请在 VinFast 或 V-Green 地图/应用中确认地址、充电桩状态和可用性。", "Google 지도 위성 지도를 사용하며 확대/축소할 수 있습니다. 공식 실시간 정보가 아니므로 위치, 정보 범위 및 상태가 바뀔 수 있습니다. 출발 전 VinFast 또는 V-Green 지도/앱에서 주소와 사용 가능 여부를 확인하세요.", "avec commandes de zoom et imagerie satellite Google Maps. Cette source n’est pas officielle ni en temps réel ; les emplacements et statuts peuvent changer. Vérifiez l’adresse et la disponibilité dans l’application VinFast ou V-Green avant le départ.", "con controles de zoom y vista satelital de Google Maps. No es una fuente oficial en tiempo real; las ubicaciones y el estado pueden cambiar. Confirma la dirección y disponibilidad en la aplicación VinFast o V-Green antes de salir."],
    "Tỉnh / thành": ["Province / city", "省・市", "省 / 市", "성 / 시", "Province / ville", "Provincia / ciudad"],
    "Phường / xã, quận / huyện hoặc đường": ["Ward, district or street", "区・郡・通り", "街道、区 / 县", "동 / 구 또는 도로", "Quartier, district ou rue", "Barrio, distrito o calle"],
    "Ví dụ: phường Trấn Biên, Biên Hòa": ["e.g. Tran Bien Ward, Bien Hoa", "例：ビエンホア市チャンビエン坊", "例如：边和市镇边坊", "예: 비엔호아 짠비엔동", "Ex. : quartier Tran Bien, Bien Hoa", "Ej.: barrio Tran Bien, Bien Hoa"],
    "TÌM TRẠM TRONG KHU VỰC ↗": ["FIND STATIONS NEARBY ↗", "周辺の充電スポットを検索 ↗", "搜索附近充电站 ↗", "주변 충전소 찾기 ↗", "TROUVER DES BORNES À PROXIMITÉ ↗", "BUSCAR ESTACIONES CERCANAS ↗"],
    "Xem lại bản đồ toàn quốc": ["Show nationwide map", "全国マップに戻る", "查看全国地图", "전국 지도 보기", "Afficher la carte nationale", "Ver mapa nacional"],
    "Tìm trạm gần vị trí của bạn": ["Find stations near your location", "現在地付近の充電スポット", "查找您附近的充电站", "내 위치 주변 충전소 찾기", "Trouver des bornes près de vous", "Buscar estaciones cerca de tu ubicación"],
    "DÙNG VỊ TRÍ CỦA TÔI ⌖": ["USE MY LOCATION ⌖", "現在地を使う ⌖", "使用我的位置 ⌖", "내 위치 사용 ⌖", "UTILISER MA POSITION ⌖", "USAR MI UBICACIÓN ⌖"],
    "Chưa lấy vị trí.": ["Location not yet shared.", "現在地は未取得です。", "尚未获取位置。", "위치 정보가 아직 없습니다.", "Position non récupérée.", "Ubicación aún no obtenida."],
    "Tên hoặc địa chỉ trạm muốn đến": ["Station name or destination address", "目的地の充電スポット名または住所", "目的地充电站名称或地址", "목적지 충전소 이름 또는 주소", "Nom ou adresse de la borne", "Nombre o dirección de la estación"],
    "Chỉ đường đến trạm đã chọn ↗": ["Get directions to selected station ↗", "選択した充電スポットへのルート ↗", "前往所选充电站的路线 ↗", "선택한 충전소까지 길찾기 ↗", "Itinéraire vers la borne choisie ↗", "Cómo llegar a la estación seleccionada ↗"],
    "Cách tìm đúng trạm cần đến": ["How to find the right charging station", "目的の充電スポットの探し方", "如何找到目标充电站", "원하는 충전소 찾는 방법", "Comment trouver la bonne borne", "Cómo encontrar la estación adecuada"],
    "Mở bản đồ tương tác ↗": ["Open interactive map ↗", "インタラクティブマップを開く ↗", "打开互动地图 ↗", "대화형 지도 열기 ↗", "Ouvrir la carte interactive ↗", "Abrir mapa interactivo ↗"],
    "Mở công cụ tra cứu chính thức V-Green ↗": ["Open official V-Green locator ↗", "V-Green公式検索を開く ↗", "打开 V-Green 官方查询 ↗", "V-Green 공식 검색 열기 ↗", "Ouvrir le localisateur officiel V-Green ↗", "Abrir buscador oficial de V-Green ↗"],
    "Nhấn “Chọn trạm & chỉ đường trên Google Maps”, chọn trạm cần đến trong kết quả; trang thông tin của trạm có nút “Chỉ đường”. Hoặc nhập tên/địa chỉ trạm vào ô bên trên để mở lộ trình từ vị trí GPS.": ["Tap “Choose a station & get directions on Google Maps” and select a destination from the results; the station page has a “Directions” button. Or enter a station name/address above to open a route from your GPS location.", "「Google Mapsで充電スポットを選択してルート検索」を押して、検索結果から目的地を選びます。施設情報に「経路」ボタンがあります。または上の欄に充電スポット名・住所を入力し、現在地からのルートを開きます。", "点击“在 Google 地图选择充电站并导航”，从结果中选择目的地；站点页面提供“路线”按钮。也可在上方输入站点名称/地址，查看从 GPS 位置出发的路线。", "“Google 지도에서 충전소 선택 및 길찾기”를 누르고 결과에서 목적지를 선택하세요. 충전소 정보 페이지에 길찾기 버튼이 있습니다. 또는 위 입력란에 충전소 이름/주소를 입력해 GPS 위치에서 경로를 확인하세요.", "Appuyez sur « Choisir une borne et obtenir l’itinéraire sur Google Maps », puis sélectionnez une destination ; sa fiche comporte un bouton « Itinéraire ». Vous pouvez aussi saisir son nom/adresse ci-dessus pour calculer un trajet depuis votre position GPS.", "Pulsa « Elige una estación y consulta la ruta en Google Maps » y selecciona un destino; la ficha de la estación tiene un botón « Cómo llegar ». También puedes escribir arriba el nombre o la dirección para abrir una ruta desde tu ubicación GPS."],
    "Bản đồ trạm sạc VinFast | APEX Motors": ["VinFast Charging Map | APEX Motors", "VinFast充電マップ | APEX Motors", "VinFast 充电地图 | APEX Motors", "VinFast 충전 지도 | APEX Motors", "Carte des bornes VinFast | APEX Motors", "Mapa de carga VinFast | APEX Motors"],
    "APEX MOTORS · Bản đồ cộng đồng; xác nhận trạm trên V-Green ·": ["APEX MOTORS · Community map; verify stations on V-Green ·", "APEX MOTORS · コミュニティマップ。V-Greenで要確認 ·", "APEX MOTORS · 社区地图；请在 V-Green 确认站点 ·", "APEX MOTORS · 커뮤니티 지도; V-Green에서 충전소 확인 ·", "APEX MOTORS · Carte communautaire ; vérifiez les bornes sur V-Green ·", "APEX MOTORS · Mapa comunitario; confirma estaciones en V-Green ·"],
    "Chỉ lấy vị trí khi bạn nhấn nút và cho phép trình duyệt; tọa độ được gửi tới Google Maps để tìm trạm, không lưu trên APEX.": ["Your location is accessed only after you press the button and grant browser permission. Coordinates are sent to Google Maps to search for stations and are not stored by APEX.", "ボタンを押してブラウザーで許可した場合のみ位置情報を取得します。座標は充電スポット検索のためGoogle Mapsに送信され、APEXには保存されません。", "只有在您点击按钮并允许浏览器访问后才会获取位置。坐标会发送至 Google 地图用于搜索充电站，APEX 不会保存。", "버튼을 누르고 브라우저에서 허용한 경우에만 위치를 가져옵니다. 좌표는 충전소 검색을 위해 Google 지도에 전송되며 APEX에는 저장되지 않습니다.", "Votre position n’est utilisée qu’après avoir appuyé sur le bouton et autorisé le navigateur. Les coordonnées sont envoyées à Google Maps pour rechercher des bornes et ne sont pas conservées par APEX.", "La ubicación solo se obtiene cuando pulsas el botón y das permiso al navegador. Las coordenadas se envían a Google Maps para buscar estaciones y APEX no las almacena."],
    "Nếu bản đồ không tải trong khung này, mở bản đồ cộng đồng hoặc tra cứu trực tiếp từ V-Green.": ["If the map does not load here, open the community map or search directly with V-Green.", "地図が表示されない場合は、コミュニティマップを開くかV-Greenで直接検索してください。", "如果地图未能加载，请打开社区地图或直接使用 V-Green 查询。", "지도가 표시되지 않으면 커뮤니티 지도를 열거나 V-Green에서 직접 검색하세요.", "Si la carte ne se charge pas, ouvrez la carte communautaire ou recherchez directement sur V-Green.", "Si el mapa no se carga, abre el mapa comunitario o consulta directamente en V-Green."],
    "Mở trạm gần tôi trên Google Maps ↗": ["Open nearby stations on Google Maps ↗", "Google Mapsで近くの充電スポットを開く ↗", "在 Google 地图打开附近充电站 ↗", "Google 지도에서 주변 충전소 열기 ↗", "Voir les bornes proches sur Google Maps ↗", "Abrir estaciones cercanas en Google Maps ↗"],
    "Mở bản đồ V-Green phía trên hoặc toàn màn hình.": ["Open the V-Green map above or in full screen.", "上のV-Greenマップを開くか全画面表示にします。", "打开上方的 V-Green 地图或全屏查看。", "위 V-Green 지도를 열거나 전체 화면으로 보세요.", "Ouvrez la carte V-Green ci-dessus ou en plein écran.", "Abre el mapa de V-Green de arriba o en pantalla completa."],
    "Phóng to khu vực, nhập tỉnh/thành hoặc quận/phường nếu bản đồ có ô tìm kiếm.": ["Zoom in and enter a province/city or district/ward if the map provides search.", "地図に検索欄がある場合は、拡大して省・市または区を入力します。", "放大地图；如果有搜索框，可输入省市或区县。", "지도를 확대하고 검색창이 있으면 시·도 또는 구·동을 입력하세요.", "Zoomez et saisissez une province/ville ou un district si la carte propose une recherche.", "Amplía el mapa e introduce provincia/ciudad o distrito si hay un buscador."],
    "Kiểm tra trạng thái và khả năng sử dụng trạm trên ứng dụng VinFast trước khi đi.": ["Check station status and availability in the VinFast app before travelling.", "出発前にVinFastアプリで充電スポットの状態と利用可否を確認してください。", "出发前请在 VinFast 应用中确认充电站状态和可用性。", "출발 전 VinFast 앱에서 충전소 상태와 이용 가능 여부를 확인하세요.", "Vérifiez l’état et la disponibilité dans l’application VinFast avant de partir.", "Comprueba el estado y la disponibilidad en la aplicación VinFast antes de salir."],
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
    "Thông số tham khảo": ["Reference specifications", "参考仕様", "参考参数", "참고 제원", "Caractéristiques indicatives", "Especificaciones orientativas"],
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
    "800 hp tại 9.000 vòng/phút": ["811 PS at 9,000 rpm", "9,000 rpmで811 PS", "9,000 转/分时 811 PS", "9,000rpm에서 811 PS", "811 PS à 9 000 tr/min", "811 PS a 9.000 rpm"],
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
    "V8 4.0L tăng áp kép, 765 PS, 800 Nm, 0–100 km/h trong 2,8 giây, tốc độ tối đa 330 km/h.": ["4.0L twin-turbo V8, 765 PS, 800 Nm, 0–100 km/h in 2.8 seconds, top speed 330 km/h.", "4.0L V8ツインターボ、765 PS、800 Nm、0–100 km/h加速2.8秒、最高速度330 km/h。", "4.0升V8双涡轮，765 PS、800 Nm，0–100公里/小时加速2.8秒，最高时速330公里。", "4.0L V8 트윈 터보, 765 PS, 800 Nm, 0–100 km/h 2.8초, 최고 속도 330 km/h.", "V8 biturbo 4,0 L, 765 PS, 800 Nm, 0–100 km/h en 2,8 s, vitesse maximale 330 km/h.", "V8 biturbo de 4,0 L, 765 PS, 800 Nm, 0–100 km/h en 2,8 s, velocidad máxima de 330 km/h."],
    "XEM TOÀN BỘ 19 MẪU XE": ["EXPLORE ALL 19 MODELS", "全19モデルを見る", "查看全部19款车型", "전체 19개 모델 보기", "DÉCOUVRIR LES 19 MODÈLES", "VER LOS 19 MODELOS"],
    "Tất cả hãng xe · 19 mẫu xe": ["All brands · 19 models", "すべてのメーカー · 19台", "全部品牌 · 19款车型", "전체 브랜드 · 19개 모델", "Toutes les marques · 19 modèles", "Todas las marcas · 19 modelos"],
    "CHÉO TRƯỚC": ["FRONT THREE-QUARTER", "フロント斜め", "前侧斜视", "전면 사선", "AVANT TROIS-QUARTS", "DELANTERA TRES CUARTOS"],
    "CHÉO SAU": ["REAR THREE-QUARTER", "リア斜め", "后侧斜视", "후면 사선", "ARRIÈRE TROIS-QUARTS", "TRASERA TRES CUARTOS"],
    "Bản dựng độ mang diện mạo BMW M8 Competition; thông số kỹ thuật theo mẫu M8 Competition Coupé.": ["Modified BMW M8 Competition render; specifications follow the M8 Competition Coupé.", "BMW M8 Competitionのカスタムレンダー。仕様はM8 Competition Coupéに基づきます。", "BMW M8 Competition改装渲染图；参数参考M8 Competition Coupé。", "BMW M8 Competition 커스텀 렌더이며 제원은 M8 Competition Coupé 기준입니다.", "Rendu modifié de BMW M8 Competition ; caractéristiques selon la M8 Competition Coupé.", "Render modificado del BMW M8 Competition; especificaciones según el M8 Competition Coupé."],
    "Lamborghini Revuelto": ["Lamborghini Revuelto", "ランボルギーニ Revuelto", "兰博基尼 Revuelto", "람보르기니 Revuelto", "Lamborghini Revuelto", "Lamborghini Revuelto"],
    "BMW M8 Competition · bản dựng độ": ["BMW M8 Competition · modified render", "BMW M8 Competition · カスタムレンダー", "BMW M8 Competition · 改装渲染图", "BMW M8 Competition · 커스텀 렌더", "BMW M8 Competition · rendu modifié", "BMW M8 Competition · render modificado"],
    "Bản dựng độ mang diện mạo BMW M8 Competition; thông số kỹ thuật theo mẫu M8 Competition Coupé.": ["Modified BMW M8 Competition render; specifications follow the M8 Competition Coupé.", "BMW M8 Competitionのカスタムレンダー。仕様はM8 Competition Coupéに基づきます。", "BMW M8 Competition改装渲染图；参数参考M8 Competition Coupé。", "BMW M8 Competition 커스텀 렌더이며 제원은 M8 Competition Coupé 기준입니다.", "Rendu modifié de BMW M8 Competition ; caractéristiques selon la M8 Competition Coupé.", "Render modificado del BMW M8 Competition; especificaciones según el M8 Competition Coupé."],
    "Lamborghini Revuelto": ["Lamborghini Revuelto", "ランボルギーニ Revuelto", "兰博基尼 Revuelto", "람보르기니 Revuelto", "Lamborghini Revuelto", "Lamborghini Revuelto"],
    "Lamborghini Revuelto kết hợp động cơ V12 6.5L với ba mô-tơ điện, tổng công suất 1.015 PS (CV), mô-men xoắn động cơ đốt trong 725 Nm, tăng tốc 0–100 km/h trong 2,5 giây và tốc độ tối đa trên 350 km/h.": ["The Lamborghini Revuelto pairs a 6.5L V12 with three electric motors for 1,015 PS combined output; the combustion engine produces 725 Nm. It accelerates from 0–100 km/h in 2.5 seconds and exceeds 350 km/h.", "Lamborghini Revueltoは6.5L V12と3基の電気モーターを組み合わせ、システム出力は1,015 PSです。内燃機関のトルクは725 Nm、0–100 km/h加速は2.5秒、最高速度は350 km/h超です。", "Lamborghini Revuelto搭载6.5升V12发动机和三台电机，综合功率1,015 PS；内燃机扭矩725 Nm，0–100公里/小时加速2.5秒，最高时速超过350公里。", "Lamborghini Revuelto는 6.5L V12와 전기 모터 3개를 결합해 시스템 출력 1,015 PS를 냅니다. 내연기관 토크는 725 Nm이며 0–100 km/h 2.5초, 최고 속도는 350 km/h를 넘습니다.", "La Lamborghini Revuelto associe un V12 de 6,5 L à trois moteurs électriques pour une puissance combinée de 1 015 PS ; le moteur thermique développe 725 Nm. Elle atteint 100 km/h en 2,5 s et dépasse 350 km/h.", "El Lamborghini Revuelto combina un V12 de 6,5 L con tres motores eléctricos para una potencia total de 1.015 PS; el motor de combustión entrega 725 Nm. Acelera de 0 a 100 km/h en 2,5 s y supera los 350 km/h."],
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
    "Xem thông số BMW M8 Competition bản dựng độ": ["View BMW M8 Competition modified-render specifications", "BMW M8 Competitionカスタムレンダーの仕様を見る", "查看 BMW M8 Competition 改装渲染图参数", "BMW M8 Competition 커스텀 렌더 제원 보기", "Voir les caractéristiques du rendu modifié BMW M8 Competition", "Ver datos del render modificado del BMW M8 Competition"],
    "Xem thông số Lamborghini Revuelto": ["View Lamborghini Revuelto specifications", "Lamborghini Revueltoの仕様を見る", "查看 Lamborghini Revuelto 参数", "Lamborghini Revuelto 제원 보기", "Voir les caractéristiques de la Lamborghini Revuelto", "Ver datos del Lamborghini Revuelto"],
    "Xem thông số McLaren 765LT": ["View McLaren 765LT specifications", "McLaren 765LTの仕様を見る", "查看 McLaren 765LT 参数", "McLaren 765LT 제원 보기", "Voir les caractéristiques de la McLaren 765LT", "Ver datos del McLaren 765LT"],
    "Lamborghini Revuelto nhìn chéo từ phía trước": ["Lamborghini Revuelto, front three-quarter view", "Lamborghini Revuelto、フロント斜め", "Lamborghini Revuelto 前侧斜视", "Lamborghini Revuelto 전면 사선", "Lamborghini Revuelto, vue avant trois-quarts", "Lamborghini Revuelto, vista delantera de tres cuartos"],
    "Apollo EVO là hypercar đường đua với V12 6.3L hút khí tự nhiên, công suất khoảng 800 mã lực, hộp số tuần tự 6 cấp và cánh gió chủ động tạo lực ép đến khoảng 1.350 kg. Sản xuất giới hạn 10 chiếc.": ["Apollo EVO is a track-only hypercar with a naturally aspirated 6.3L V12 producing about 800 hp, a 6-speed sequential gearbox and an active wing generating up to about 1,350 kg of downforce. Limited to 10 cars.", "Apollo EVOは自然吸気6.3L V12（約800 hp）、6速シーケンシャルギアボックス、約1,350 kgのダウンフォースを生むアクティブウイングを備えたサーキット専用ハイパーカーです。10台限定です。", "Apollo EVO 是赛道专用超级跑车，搭载自然吸气 6.3 升 V12 发动机，约 800 马力，配 6 速序列式变速箱和主动尾翼，可产生约 1,350 千克下压力。限量 10 辆。", "Apollo EVO는 자연흡기 6.3L V12(약 800마력), 6단 시퀀셜 변속기, 약 1,350kg의 다운포스를 내는 액티브 윙을 갖춘 트랙 전용 하이퍼카입니다. 10대 한정입니다.", "L’Apollo EVO est une hypercar de piste dotée d’un V12 atmosphérique 6,3 L d’environ 800 ch, d’une boîte séquentielle à 6 rapports et d’un aileron actif générant environ 1 350 kg d’appui. Série limitée à 10 exemplaires.", "El Apollo EVO es un hiperdeportivo de circuito con V12 atmosférico de 6,3 L y unos 800 CV, caja secuencial de 6 velocidades y alerón activo que genera unos 1.350 kg de carga. Limitado a 10 unidades."],
    "Chevrolet Corvette C8 ZR1 với động cơ V8 đặt giữa và thiết kế hướng đến đường đua.": ["Chevrolet Corvette C8 ZR1 with a mid-mounted V8 and track-focused design.", "ミッドシップV8とサーキット志向のデザインを備えるChevrolet Corvette C8 ZR1です。", "Chevrolet Corvette C8 ZR1，采用中置 V8 发动机和赛道风格设计。", "미드십 V8과 트랙 중심 디자인을 갖춘 Chevrolet Corvette C8 ZR1입니다.", "Chevrolet Corvette C8 ZR1 avec V8 central et conception orientée piste.", "Chevrolet Corvette C8 ZR1 con V8 central y diseño enfocado al circuito."],
    "Chevrolet Corvette C8 ZR1 sử dụng động cơ V8 5.5L tăng áp kép, công suất 1.064 hp, tăng tốc 0–100 km/h khoảng 2,3 giây và tốc độ tối đa khoảng 375 km/h.": ["The Chevrolet Corvette C8 ZR1 uses a 5.5L twin-turbo V8 producing 1,064 hp, reaches 100 km/h in about 2.3 seconds and has an estimated top speed of about 375 km/h.", "Chevrolet Corvette C8 ZR1は5.5L V8ツインターボを搭載し、1,064 hpを発生。0–100 km/h加速は約2.3秒、最高速度は約375 km/hです。", "Chevrolet Corvette C8 ZR1 搭载 5.5 升 V8 双涡轮发动机，输出 1,064 hp，0–100 公里/小时约 2.3 秒，最高时速约 375 公里。", "Chevrolet Corvette C8 ZR1은 5.5L V8 트윈 터보 엔진으로 1,064hp를 발휘하며 0–100km/h 약 2.3초, 최고 속도 약 375km/h입니다.", "La Chevrolet Corvette C8 ZR1 reçoit un V8 biturbo de 5,5 L développant 1 064 hp, atteint 100 km/h en environ 2,3 s et affiche une vitesse maximale estimée à environ 375 km/h.", "El Chevrolet Corvette C8 ZR1 monta un V8 biturbo de 5,5 L con 1.064 hp, acelera de 0 a 100 km/h en unos 2,3 s y alcanza una velocidad máxima aproximada de 375 km/h."],
    "Chevrolet Corvette C8 ZR1 · thông số tham khảo": ["Chevrolet Corvette C8 ZR1 · reference specifications", "Chevrolet Corvette C8 ZR1 · 参考仕様", "Chevrolet Corvette C8 ZR1 · 参考参数", "Chevrolet Corvette C8 ZR1 · 참고 제원", "Chevrolet Corvette C8 ZR1 · caractéristiques indicatives", "Chevrolet Corvette C8 ZR1 · datos de referencia"],
    "Thông số tham khảo của Corvette C8 ZR1": ["Reference specifications for the Corvette C8 ZR1", "Corvette C8 ZR1の参考仕様", "Corvette C8 ZR1 参考参数", "Corvette C8 ZR1 참고 제원", "Caractéristiques indicatives de la Corvette C8 ZR1", "Datos de referencia del Corvette C8 ZR1"],
    "Mercedes-AMG GT Black Series với thiết kế khí động học và động cơ V8 biturbo.": ["Mercedes-AMG GT Black Series with aerodynamic styling and a twin-turbo V8.", "空力デザインとV8ツインターボを備えるMercedes-AMG GT Black Seriesです。", "Mercedes-AMG GT Black Series，采用空气动力学设计和 V8 双涡轮发动机。", "공기역학 디자인과 V8 바이터보 엔진을 갖춘 Mercedes-AMG GT Black Series입니다.", "Mercedes-AMG GT Black Series avec un design aérodynamique et un V8 biturbo.", "Mercedes-AMG GT Black Series con diseño aerodinámico y motor V8 biturbo."],
    "Mercedes-AMG GT Black Series dùng động cơ V8 4.0L biturbo, công suất 730 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 3,2 giây và đạt tốc độ tối đa 325 km/h.": ["The Mercedes-AMG GT Black Series has a 4.0L biturbo V8 producing 730 PS and 800 Nm, accelerates from 0–100 km/h in 3.2 seconds and reaches 325 km/h.", "Mercedes-AMG GT Black Seriesは4.0L V8ビターボを搭載し、730 PS、800 Nmを発生。0–100 km/h加速は3.2秒、最高速度は325 km/hです。", "Mercedes-AMG GT Black Series 搭载 4.0 升 V8 双涡轮发动机，输出 730 PS、800 Nm，0–100 公里/小时加速 3.2 秒，最高时速 325 公里。", "Mercedes-AMG GT Black Series는 4.0L V8 바이터보로 730 PS와 800 Nm를 내며 0–100 km/h 3.2초, 최고 속도 325 km/h입니다.", "La Mercedes-AMG GT Black Series possède un V8 biturbo de 4,0 L développant 730 PS et 800 Nm, accélère de 0 à 100 km/h en 3,2 s et atteint 325 km/h.", "El Mercedes-AMG GT Black Series tiene un V8 biturbo de 4,0 L con 730 PS y 800 Nm, acelera de 0 a 100 km/h en 3,2 s y alcanza 325 km/h."],
    "Siêu xe V12 plug-in hybrid với ba mô-tơ điện.": ["V12 plug-in hybrid supercar with three electric motors.", "3基の電気モーターを備えるV12プラグインハイブリッドです。", "搭载三台电机的 V12 插电式混合动力超级跑车。", "전기 모터 3개를 갖춘 V12 플러그인 하이브리드 슈퍼카입니다.", "Supercar hybride rechargeable V12 avec trois moteurs électriques.", "Superdeportivo híbrido enchufable V12 con tres motores eléctricos."],
    "McLaren 765LT với động cơ V8 4.0L tăng áp kép.": ["McLaren 765LT with a 4.0L twin-turbo V8.", "4.0L V8ツインターボを搭載するMcLaren 765LTです。", "McLaren 765LT，搭载 4.0 升 V8 双涡轮发动机。", "4.0L V8 트윈 터보 엔진을 탑재한 McLaren 765LT입니다.", "McLaren 765LT avec V8 biturbo de 4,0 L.", "McLaren 765LT con V8 biturbo de 4,0 L."],
    "Lamborghini Aventador SVJ màu đen xanh với động cơ V12.": ["Black-and-blue Lamborghini Aventador SVJ with a V12 engine.", "V12エンジンを搭載した黒と青のLamborghini Aventador SVJです。", "黑蓝色 Lamborghini Aventador SVJ，搭载 V12 发动机。", "V12 엔진을 탑재한 검정·파랑 Lamborghini Aventador SVJ입니다.", "Lamborghini Aventador SVJ noir et bleu avec moteur V12.", "Lamborghini Aventador SVJ negro y azul con motor V12."],
    "Lamborghini Aventador SVJ màu đen xanh sử dụng động cơ V12 hút khí tự nhiên 6.5L, công suất 770 CV và mô-men xoắn 720 Nm.": ["The black-and-blue Lamborghini Aventador SVJ has a 6.5L naturally aspirated V12 producing 770 CV and 720 Nm.", "黒と青のLamborghini Aventador SVJは、6.5L自然吸気V12を搭載し、770 CVと720 Nmを発生します。", "黑蓝色 Lamborghini Aventador SVJ 搭载 6.5 升自然吸气 V12，输出 770 CV 和 720 Nm。", "검정·파랑 Lamborghini Aventador SVJ는 6.5L 자연흡기 V12를 탑재해 770 CV와 720 Nm를 발휘합니다.", "La Lamborghini Aventador SVJ noir et bleu reçoit un V12 atmosphérique de 6,5 L développant 770 CV et 720 Nm.", "El Lamborghini Aventador SVJ negro y azul monta un V12 atmosférico de 6,5 L que entrega 770 CV y 720 Nm."],
    "Pagani Huayra Codalunga là siêu xe thân dài lấy cảm hứng từ xe đua Le Mans thập niên 1960. Xe có động cơ V12 6.0L tăng áp kép, công suất 840 CV, mô-men xoắn 1.100 Nm và hộp số tuần tự Xtrac 7 cấp; sản xuất giới hạn 5 chiếc.": ["The Pagani Huayra Codalunga is a long-tail supercar inspired by 1960s Le Mans racers. It has a 6.0L twin-turbo V12 producing 840 CV and 1,100 Nm, an Xtrac 7-speed sequential gearbox and a production run limited to five cars.", "Pagani Huayra Codalungaは1960年代のル・マンレーサーに着想を得たロングテール・スーパーカーです。6.0L V12ツインターボは840 CV、1,100 Nmを発生し、Xtrac製7速シーケンシャルを搭載。生産は5台限定です。", "Pagani Huayra Codalunga 是一款灵感来自 20 世纪 60 年代勒芒赛车的长尾超级跑车。它搭载 6.0 升 V12 双涡轮发动机，输出 840 CV 和 1,100 Nm，配备 Xtrac 7 速序列式变速箱，限量 5 辆。", "Pagani Huayra Codalunga는 1960년대 르망 레이서에서 영감을 받은 롱테일 슈퍼카입니다. 6.0L V12 트윈 터보가 840 CV와 1,100 Nm를 발휘하며 Xtrac 7단 시퀀셜 변속기를 탑재하고 5대 한정 생산됩니다.", "La Pagani Huayra Codalunga est une supercar longtail inspirée des prototypes du Mans des années 1960. Son V12 biturbo de 6,0 L développe 840 CV et 1 100 Nm, avec une boîte séquentielle Xtrac à 7 rapports ; la production est limitée à cinq exemplaires.", "El Pagani Huayra Codalunga es un superdeportivo de cola larga inspirado en los coches de Le Mans de los años sesenta. Su V12 biturbo de 6,0 L entrega 840 CV y 1.100 Nm, con caja secuencial Xtrac de 7 velocidades; producción limitada a cinco unidades."],
    "Chevrolet Corvette C8 ZR1 với động cơ V8 5.5L tăng áp kép và thiết kế hướng đến đường đua.": ["Chevrolet Corvette C8 ZR1 with a 5.5L twin-turbo V8 and track-focused design.", "5.5L V8ツインターボとサーキット志向のデザインを備えるChevrolet Corvette C8 ZR1です。", "Chevrolet Corvette C8 ZR1，搭载 5.5 升 V8 双涡轮发动机，采用赛道风格设计。", "5.5L V8 트윈 터보와 트랙 중심 디자인을 갖춘 Chevrolet Corvette C8 ZR1입니다.", "Chevrolet Corvette C8 ZR1 avec V8 biturbo de 5,5 L et design orienté piste.", "Chevrolet Corvette C8 ZR1 con V8 biturbo de 5,5 L y diseño enfocado al circuito."],
    "Lamborghini V12 Vision Gran Turismo, concept xe đua": ["Lamborghini V12 Vision Gran Turismo racing concept", "Lamborghini V12 Vision Gran Turismo レーシングコンセプト", "Lamborghini V12 Vision Gran Turismo 赛车概念车", "Lamborghini V12 Vision Gran Turismo 레이싱 콘셉트", "Concept de course Lamborghini V12 Vision Gran Turismo", "Concepto de carreras Lamborghini V12 Vision Gran Turismo"],
    "Một số ảnh là ảnh dựng, chỉ để minh họa.": ["Some images are renderings for illustration only.", "一部の画像はイメージ用のレンダリングです。", "部分图片为渲染图，仅作示意。", "일부 이미지는 렌더링으로, 참고용입니다.", "Certaines images sont des rendus à titre illustratif uniquement.", "Algunas imágenes son renders únicamente ilustrativos."],
    "BMW M8 Competition Coupé dùng động cơ V8 4.4L tăng áp kép, công suất 625 PS, mô-men xoắn 750 Nm, tăng tốc 0–100 km/h trong 3,2 giây và tốc độ tối đa 250 km/h.": ["The BMW M8 Competition Coupé has a 4.4L twin-turbo V8 producing 625 PS and 750 Nm, accelerates from 0–100 km/h in 3.2 seconds and reaches 250 km/h.", "BMW M8 Competition Coupéは4.4L V8ツインターボを搭載し、625 PS、750 Nmを発生。0–100 km/h加速は3.2秒、最高速度は250 km/hです。", "BMW M8 Competition Coupé 搭载 4.4 升 V8 双涡轮发动机，输出 625 PS 和 750 Nm，0–100 公里/小时加速 3.2 秒，最高时速 250 公里。", "BMW M8 Competition Coupé는 4.4L V8 트윈 터보로 625 PS와 750 Nm를 내며 0–100 km/h 3.2초, 최고 속도 250 km/h입니다.", "La BMW M8 Competition Coupé reçoit un V8 biturbo de 4,4 L développant 625 PS et 750 Nm, accélère de 0 à 100 km/h en 3,2 s et atteint 250 km/h.", "El BMW M8 Competition Coupé monta un V8 biturbo de 4,4 L con 625 PS y 750 Nm, acelera de 0 a 100 km/h en 3,2 s y alcanza 250 km/h."],
    "McLaren 765LT dùng động cơ V8 4.0L tăng áp kép, công suất 765 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 2,8 giây và tốc độ tối đa 330 km/h.": ["The McLaren 765LT has a 4.0L twin-turbo V8 producing 765 PS and 800 Nm, accelerates from 0–100 km/h in 2.8 seconds and reaches 330 km/h.", "McLaren 765LTは4.0L V8ツインターボを搭載し、765 PS、800 Nmを発生。0–100 km/h加速は2.8秒、最高速度は330 km/hです。", "McLaren 765LT 搭载 4.0 升 V8 双涡轮发动机，输出 765 PS 和 800 Nm，0–100 公里/小时加速 2.8 秒，最高时速 330 公里。", "McLaren 765LT는 4.0L V8 트윈 터보로 765 PS와 800 Nm를 내며 0–100 km/h 2.8초, 최고 속도 330 km/h입니다.", "La McLaren 765LT reçoit un V8 biturbo de 4,0 L développant 765 PS et 800 Nm, accélère de 0 à 100 km/h en 2,8 s et atteint 330 km/h.", "El McLaren 765LT monta un V8 biturbo de 4,0 L con 765 PS y 800 Nm, acelera de 0 a 100 km/h en 2,8 s y alcanza 330 km/h."],
    "Mustang HYCade render với thân rộng và bộ khí động học nổi bật.": ["Mustang HYCade render with a wide body and prominent aerodynamic kit.", "ワイドボディと特徴的なエアロキットを備えるMustang HYCadeのレンダーです。", "Mustang HYCade 渲染车，采用宽体车身和醒目的空气动力学套件。", "와이드 바디와 돋보이는 공기역학 키트를 갖춘 Mustang HYCade 렌더입니다.", "Rendu Mustang HYCade avec carrosserie large et kit aérodynamique marquant.", "Render del Mustang HYCade con carrocería ancha y destacado kit aerodinámico."],
    "Bản render Mustang HYCade lấy cảm hứng từ Shelby GT500, với thân rộng và bộ khí động học nổi bật.": ["The Mustang HYCade render draws on the Shelby GT500, with a wide body and prominent aerodynamic kit.", "Mustang HYCadeのレンダーはShelby GT500に着想を得たワイドボディとエアロキットを備えます。", "Mustang HYCade 渲染设计借鉴 Shelby GT500，配有宽体车身和醒目的空气动力学套件。", "Mustang HYCade 렌더는 Shelby GT500에서 영감을 받아 와이드 바디와 공기역학 키트를 갖췄습니다.", "Le rendu Mustang HYCade s’inspire de la Shelby GT500, avec une carrosserie large et un kit aérodynamique marqué.", "El render del Mustang HYCade se inspira en el Shelby GT500, con carrocería ancha y kit aerodinámico destacado."],
    "Thông tin concept Mustang HYCade": ["Mustang HYCade concept information", "Mustang HYCadeコンセプト情報", "Mustang HYCade 概念车信息", "Mustang HYCade 콘셉트 정보", "Informations sur le concept Mustang HYCade", "Información del concepto Mustang HYCade"],
    "Ford Mustang Shelby GT500": ["Ford Mustang Shelby GT500", "Ford Mustang Shelby GT500", "Ford Mustang Shelby GT500", "Ford Mustang Shelby GT500", "Ford Mustang Shelby GT500", "Ford Mustang Shelby GT500"],
    "Audi RS 7 Sportback với động cơ V8 4.0 TFSI biturbo.": ["Audi RS 7 Sportback with a 4.0 TFSI biturbo V8.", "4.0 TFSI V8ビターボを搭載するAudi RS 7 Sportbackです。", "Audi RS 7 Sportback，搭载 4.0 TFSI V8 双涡轮发动机。", "4.0 TFSI V8 바이터보 엔진을 탑재한 Audi RS 7 Sportback입니다.", "Audi RS 7 Sportback avec V8 4.0 TFSI biturbo.", "Audi RS 7 Sportback con V8 4.0 TFSI biturbo."],
    "Audi RS 7 Sportback 4.0 TFSI có công suất 600 PS, mô-men xoắn 800 Nm, tăng tốc 0–100 km/h trong 3,6 giây và tốc độ tối đa 250 km/h; gói RS dynamic plus nâng giới hạn lên 305 km/h.": ["The Audi RS 7 Sportback 4.0 TFSI produces 600 PS and 800 Nm, accelerates from 0–100 km/h in 3.6 seconds and reaches 250 km/h; the RS dynamic plus package raises the limit to 305 km/h.", "Audi RS 7 Sportback 4.0 TFSIは600 PS、800 Nmを発生し、0–100 km/h加速は3.6秒、最高速度は250 km/hです。RS dynamic plus装着時は305 km/hになります。", "Audi RS 7 Sportback 4.0 TFSI 输出 600 PS 和 800 Nm，0–100 公里/小时加速 3.6 秒，最高时速 250 公里；选装 RS dynamic plus 后限速可提高至 305 公里/小时。", "Audi RS 7 Sportback 4.0 TFSI는 600 PS와 800 Nm를 발휘하며 0–100 km/h 3.6초, 최고 속도 250 km/h입니다. RS dynamic plus 패키지는 제한 속도를 305 km/h로 높입니다.", "L’Audi RS 7 Sportback 4.0 TFSI développe 600 PS et 800 Nm, accélère de 0 à 100 km/h en 3,6 s et atteint 250 km/h ; le pack RS dynamic plus porte la limite à 305 km/h.", "El Audi RS 7 Sportback 4.0 TFSI entrega 600 PS y 800 Nm, acelera de 0 a 100 km/h en 3,6 s y alcanza 250 km/h; el paquete RS dynamic plus eleva el límite a 305 km/h."],
    "Audi RS 7 Sportback tiêu chuẩn": ["Standard Audi RS 7 Sportback", "標準Audi RS 7 Sportback", "标准版 Audi RS 7 Sportback", "표준 Audi RS 7 Sportback", "Audi RS 7 Sportback standard", "Audi RS 7 Sportback estándar"],
    "Audi RS 7 Sportback bản tiêu chuẩn": ["Standard Audi RS 7 Sportback", "標準Audi RS 7 Sportback", "标准版 Audi RS 7 Sportback", "표준 Audi RS 7 Sportback", "Audi RS 7 Sportback standard", "Audi RS 7 Sportback estándar"],
};

Object.assign(banDich, {
    "Khám phá mẫu xe mới theo nhu cầu, xem phiên bản và mức giá tham khảo. Gửi yêu cầu để được tư vấn giá chốt, xe sẵn và lịch lái thử.": [
        "Explore new models by need, compare trims and reference prices. Contact us for a current quote, availability and a test drive.",
        "ニーズに合う新車、グレード、参考価格をご覧ください。最新見積もり、在庫、試乗はお問い合わせください。",
        "按需求浏览新车、版本和参考价格。提交咨询以确认实时报价、库存和试驾安排。",
        "필요에 맞는 신차, 트림 및 참고 가격을 살펴보세요. 최신 견적, 재고 및 시승은 문의하세요.",
        "Découvrez les modèles, finitions et prix indicatifs. Contactez-nous pour un devis actuel, la disponibilité et un essai.",
        "Explora modelos, versiones y precios orientativos. Contáctanos para confirmar precio, disponibilidad y prueba."
    ],
    "Xem các mẫu xe điện, phiên bản và giá tham khảo; liên hệ để hỏi xe sẵn, khuyến mại và lịch lái thử.": [
        "Browse electric models, trims and reference prices; contact us about availability, offers and test drives.",
        "電気自動車の車種・グレード・参考価格をご覧ください。在庫、特典、試乗はお問い合わせください。",
        "查看电动车型、版本和参考价格；联系确认库存、优惠和试驾。",
        "전기차 모델, 트림 및 참고 가격을 확인하고 재고, 혜택, 시승은 문의하세요.",
        "Consultez les modèles électriques, finitions et prix indicatifs ; contactez-nous pour la disponibilité, les offres et un essai.",
        "Consulta modelos eléctricos, versiones y precios; contáctanos por disponibilidad, ofertas y pruebas."
    ],
    "Từ xem xe đến nhận tư vấn.": [
        "From browsing to expert advice.",
        "車選びから相談まで。",
        "从看车到获得购车建议。",
        "차량 탐색부터 상담까지.",
        "De la découverte aux conseils.",
        "De explorar coches a recibir asesoría."
    ],
    "Đi phố hay đi xa?": [
        "City driving or long trips?",
        "街乗り？長距離？",
        "城市通勤还是长途出行？",
        "도심 주행인가요, 장거리인가요?",
        "Ville ou longs trajets ?",
        "¿Ciudad o viajes largos?"
    ],
    "Kích thước xe, mức tiêu hao và hạ tầng sạc có thể ảnh hưởng trải nghiệm.": [
        "Vehicle size, energy use and charging infrastructure can shape your experience.",
        "車体サイズ、消費量、充電環境が使い心地に影響します。",
        "车辆尺寸、能耗和充电设施都会影响使用体验。",
        "차량 크기, 에너지 소비량 및 충전 인프라가 이용 경험에 영향을 줄 수 있습니다.",
        "La taille, la consommation et l’infrastructure de recharge influencent l’expérience.",
        "El tamaño, el consumo y la infraestructura de carga pueden influir en la experiencia."
    ],
    "Đi một mình hay cả nhà?": [
        "Driving solo or with family?",
        "一人で？家族と？",
        "独自出行还是全家同行？",
        "혼자 타나요, 가족과 타나요?",
        "Seul ou en famille ?",
        "¿Solo o en familia?"
    ],
    "Cân nhắc số chỗ, khoang hành lý, ghế trẻ em và điều kiện sử dụng thực tế.": [
        "Consider seating, luggage space, child seats and real-world use.",
        "座席数、荷室、チャイルドシート、実際の使い方を検討しましょう。",
        "考虑座位数、行李空间、儿童座椅和实际使用场景。",
        "좌석 수, 적재 공간, 어린이 좌석 및 실제 사용 조건을 고려하세요.",
        "Pensez aux places, au coffre, aux sièges enfants et à l’usage réel.",
        "Ten en cuenta plazas, maletero, sillas infantiles y uso real."
    ],
    "Phiên bản nào đang bán?": [
        "Which trim is currently available?",
        "現在販売中のグレードは？",
        "目前销售哪个版本？",
        "현재 판매 중인 트림은 무엇인가요?",
        "Quelle finition est actuellement proposée ?",
        "¿Qué versión está disponible actualmente?"
    ],
    "Đối chiếu trang hãng và đại lý chính thức; giá, trang bị và chính sách có thể cập nhật.": [
        "Check the manufacturer or authorized dealer; prices, equipment and policies may change.",
        "メーカー・正規販売店でご確認ください。価格、装備、条件は変更される場合があります。",
        "请以厂商或授权经销商信息为准；价格、配置和政策可能更新。",
        "제조사 또는 공식 딜러에서 확인하세요. 가격, 사양 및 정책은 변경될 수 있습니다.",
        "Vérifiez auprès du constructeur ou d’un concessionnaire agréé ; prix, équipements et politiques peuvent évoluer.",
        "Consulta al fabricante o concesionario autorizado; precios, equipamiento y políticas pueden cambiar."
    ],
    "Họ và tên": [
        "Full name",
        "氏名",
        "姓名",
        "성명",
        "Nom complet",
        "Nombre completo"
    ],
    "Số điện thoại": [
        "Phone number",
        "電話番号",
        "电话号码",
        "전화번호",
        "Téléphone",
        "Teléfono"
    ],
    "Mẫu xe quan tâm": [
        "Model of interest",
        "希望車種",
        "意向车型",
        "관심 모델",
        "Modèle souhaité",
        "Modelo de interés"
    ],
    "Chọn mẫu xe": [
        "Select a model",
        "車種を選択",
        "选择车型",
        "모델 선택",
        "Choisir un modèle",
        "Elige un modelo"
    ],
    "Chọn nhu cầu": [
        "Select an enquiry type",
        "内容を選択",
        "选择咨询事项",
        "문의 유형 선택",
        "Choisir un motif",
        "Elige el tipo de solicitud"
    ],
    "Khu vực nhận xe": [
        "Delivery area",
        "納車エリア",
        "交车区域",
        "인도 지역",
        "Zone de livraison",
        "Zona de entrega"
    ],
    "Ghi chú": [
        "Notes",
        "備考",
        "备注",
        "메모",
        "Notes",
        "Notas"
    ],
    "Ví dụ: phường Trấn Biên, Biên Hòa": [
        "e.g. Tran Bien Ward, Bien Hoa",
        "例：ビエンホア市チャンビエン坊",
        "例如：边和市镇边坊",
        "예: 비엔호아 짠비엔동",
        "Ex. : quartier Tran Bien, Bien Hoa",
        "Ej.: barrio Tran Bien, Bien Hoa"
    ],
    "Ví dụ: 09xx xxx xxx": [
        "e.g. +84 9xx xxx xxx",
        "例：+84 9xx xxx xxx",
        "例如：+84 9xx xxx xxx",
        "예: +84 9xx xxx xxx",
        "Ex. : +84 9xx xxx xxx",
        "Ej.: +84 9xx xxx xxx"
    ],
    "Phiên bản, màu xe hoặc thông tin bạn cần tư vấn": [
        "Trim, color or details you would like advice about",
        "グレード、色、相談したい内容",
        "版本、颜色或您想咨询的信息",
        "트림, 색상 또는 상담이 필요한 내용",
        "Finition, couleur ou renseignements souhaités",
        "Versión, color o información que necesitas"
    ]
} );

Object.assign(banDich, {
    "Đăng ký | APEX Motors": [
        "Sign Up | APEX Motors",
        "新規登録 | APEX Motors",
        "注册 | APEX Motors",
        "회원가입 | APEX Motors",
        "Inscription | APEX Motors",
        "Registro | APEX Motors"
    ],
    "Đăng nhập | APEX Motors": [
        "Sign In | APEX Motors",
        "ログイン | APEX Motors",
        "登录 | APEX Motors",
        "로그인 | APEX Motors",
        "Connexion | APEX Motors",
        "Inicio de sesión | APEX Motors"
    ],
    "APEX MOTORS · TÀI KHOẢN": [
        "APEX MOTORS · ACCOUNT",
        "APEX MOTORS · アカウント",
        "APEX MOTORS · 账户",
        "APEX MOTORS · 계정",
        "APEX MOTORS · COMPTE",
        "APEX MOTORS · CUENTA"
    ],
    "APEX MOTORS · Xe mới, tư vấn mua xe ·": [
        "APEX MOTORS · New cars and buying advice ·",
        "APEX MOTORS · 新車・購入相談 ·",
        "APEX MOTORS · 新车与购车咨询 ·",
        "APEX MOTORS · 신차 및 구매 상담 ·",
        "APEX MOTORS · Véhicules neufs et conseils ·",
        "APEX MOTORS · Coches nuevos y asesoría ·"
    ],
    "APEX MOTORS · DANH MỤC XE": [
        "APEX MOTORS · CAR CATALOG",
        "APEX MOTORS · 車種一覧",
        "APEX MOTORS · 车型目录",
        "APEX MOTORS · 차량 카탈로그",
        "APEX MOTORS · CATALOGUE AUTO",
        "APEX MOTORS · CATÁLOGO DE COCHES"
    ],
    "APEX MOTORS · Giá tham khảo; liên hệ xác nhận báo giá và xe sẵn ·": [
        "APEX MOTORS · Reference prices; contact us to confirm quotes and availability ·",
        "APEX MOTORS · 参考価格。見積もりと在庫はお問い合わせください ·",
        "APEX MOTORS · 参考价格；请联系确认报价和库存 ·",
        "APEX MOTORS · 참고 가격; 견적 및 재고는 문의하여 확인하세요 ·",
        "APEX MOTORS · Prix indicatifs ; contactez-nous pour confirmer devis et disponibilité ·",
        "APEX MOTORS · Precios orientativos; consulta cotización y disponibilidad ·"
    ],
    "HỖ TRỢ MUA XE": [
        "BUYING SUPPORT",
        "購入サポート",
        "购车支持",
        "구매 지원",
        "AIDE À L’ACHAT",
        "AYUDA PARA COMPRAR"
    ],
    "Chính sách bán hàng": [
        "Sales information",
        "販売案内",
        "销售说明",
        "판매 안내",
        "Informations commerciales",
        "Información de venta"
    ],
    "Bán tải & SUV": [
        "Pickups & SUVs",
        "ピックアップ・SUV",
        "皮卡与 SUV",
        "픽업 및 SUV",
        "Pick-up et SUV",
        "Pickups y SUV"
    ],
    "Crossover & sedan": [
        "Crossovers & sedans",
        "クロスオーバー・セダン",
        "跨界车与轿车",
        "크로스오버 및 세단",
        "Crossover et berlines",
        "Crossover y sedanes"
    ],
    "Sedan & SUV cao cấp": [
        "Premium sedans & SUVs",
        "高級セダン・SUV",
        "豪华轿车与 SUV",
        "프리미엄 세단 및 SUV",
        "Berlines et SUV premium",
        "Sedanes y SUV premium"
    ],
    "Sedan & xe gầm cao": [
        "Sedans & SUVs",
        "セダン・SUV",
        "轿车与 SUV",
        "세단 및 SUV",
        "Berlines et SUV",
        "Sedanes y SUV"
    ],
    "Sedan, SUV & hybrid": [
        "Sedans, SUVs & hybrids",
        "セダン・SUV・ハイブリッド",
        "轿车、SUV 和混合动力",
        "세단, SUV 및 하이브리드",
        "Berlines, SUV et hybrides",
        "Sedanes, SUV e híbridos"
    ],
    "Xe điện & xe đô thị": [
        "Electric & city cars",
        "電気自動車・シティカー",
        "电动车与城市车型",
        "전기차 및 도심형 차량",
        "Électriques et citadines",
        "Eléctricos y urbanos"
    ],
    "Xe đô thị & gia đình": [
        "City & family cars",
        "シティカー・ファミリーカー",
        "城市与家庭用车",
        "도심 및 패밀리카",
        "Citadines et voitures familiales",
        "Coches urbanos y familiares"
    ],
    "Xe đô thị & đa dụng": [
        "City & multipurpose cars",
        "シティカー・多目的車",
        "城市与多用途车型",
        "도심 및 다목적 차량",
        "Citadines et polyvalentes",
        "Urbanos y polivalentes"
    ],
    "Gia đình / đa dụng": [
        "Family / multipurpose",
        "ファミリー・多目的",
        "家庭 / 多用途",
        "가족 / 다목적",
        "Familial / polyvalent",
        "Familiar / polivalente"
    ],
    "SUV / Crossover": [
        "SUV / crossover",
        "SUV・クロスオーバー",
        "SUV / 跨界车",
        "SUV / 크로스오버",
        "SUV / crossover",
        "SUV / crossover"
    ],
    "THÊM VÀO SO SÁNH": [
        "ADD TO COMPARE",
        "比較に追加",
        "加入对比",
        "비교에 추가",
        "AJOUTER À LA COMPARAISON",
        "AÑADIR A COMPARAR"
    ],
    "SO SÁNH TRƯỚC KHI CHỌN": [
        "COMPARE BEFORE YOU CHOOSE",
        "選ぶ前に比較",
        "选择前先比较",
        "선택 전 비교",
        "COMPAREZ AVANT DE CHOISIR",
        "COMPARA ANTES DE ELEGIR"
    ],
    "BYD · XE ĐIỆN": [
        "BYD · ELECTRIC",
        "BYD · 電気自動車",
        "BYD · 电动汽车",
        "BYD · 전기차",
        "BYD · ÉLECTRIQUE",
        "BYD · ELÉCTRICO"
    ],
    "FORD · BÁN TẢI": [
        "FORD · PICKUP",
        "FORD · ピックアップ",
        "FORD · 皮卡",
        "FORD · 픽업",
        "FORD · PICK-UP",
        "FORD · PICKUP"
    ],
    "HONDA · SEDAN": [
        "HONDA · SEDAN",
        "HONDA · セダン",
        "HONDA · 轿车",
        "HONDA · 세단",
        "HONDA · BERLINE",
        "HONDA · SEDÁN"
    ],
    "HYUNDAI · SEDAN": [
        "HYUNDAI · SEDAN",
        "HYUNDAI · セダン",
        "HYUNDAI · 轿车",
        "HYUNDAI · 세단",
        "HYUNDAI · BERLINE",
        "HYUNDAI · SEDÁN"
    ],
    "ISUZU · BÁN TẢI": [
        "ISUZU · PICKUP",
        "ISUZU · ピックアップ",
        "ISUZU · 皮卡",
        "ISUZU · 픽업",
        "ISUZU · PICK-UP",
        "ISUZU · PICKUP"
    ],
    "LEXUS · SEDAN": [
        "LEXUS · SEDAN",
        "LEXUS · セダン",
        "LEXUS · 轿车",
        "LEXUS · 세단",
        "LEXUS · BERLINE",
        "LEXUS · SEDÁN"
    ],
    "MAZDA · CROSSOVER": [
        "MAZDA · CROSSOVER",
        "MAZDA · クロスオーバー",
        "MAZDA · 跨界车",
        "MAZDA · 크로스오버",
        "MAZDA · CROSSOVER",
        "MAZDA · CROSSOVER"
    ],
    "MERCEDES-BENZ · SEDAN": [
        "MERCEDES-BENZ · SEDAN",
        "MERCEDES-BENZ · セダン",
        "MERCEDES-BENZ · 轿车",
        "MERCEDES-BENZ · 세단",
        "MERCEDES-BENZ · BERLINE",
        "MERCEDES-BENZ · SEDÁN"
    ],
    "MITSUBISHI · MPV": [
        "MITSUBISHI · MPV",
        "MITSUBISHI · ミニバン",
        "MITSUBISHI · MPV",
        "MITSUBISHI · MPV",
        "MITSUBISHI · MONOSPACE",
        "MITSUBISHI · MONOVOLUMEN"
    ],
    "MITSUBISHI · SUV": [
        "MITSUBISHI · SUV",
        "MITSUBISHI · SUV",
        "MITSUBISHI · SUV",
        "MITSUBISHI · SUV",
        "MITSUBISHI · SUV",
        "MITSUBISHI · SUV"
    ],
    "PEUGEOT · SUV": [
        "PEUGEOT · SUV",
        "PEUGEOT · SUV",
        "PEUGEOT · SUV",
        "PEUGEOT · SUV",
        "PEUGEOT · SUV",
        "PEUGEOT · SUV"
    ],
    "SUZUKI · ĐA DỤNG": [
        "SUZUKI · MULTI-PURPOSE",
        "SUZUKI · 多目的車",
        "SUZUKI · 多用途",
        "SUZUKI · 다목적",
        "SUZUKI · POLYVALENTE",
        "SUZUKI · POLIVALENTE"
    ],
    "TÌM XE & GIÁ THAM KHẢO": [
        "BROWSE CARS & REFERENCE PRICES",
        "車種・参考価格を見る",
        "查看车型与参考价格",
        "차량 및 참고 가격 보기",
        "VOIR LES MODÈLES ET PRIX INDICATIFS",
        "VER MODELOS Y PRECIOS DE REFERENCIA"
    ],
    "Nguồn ảnh tham khảo": [
        "Reference photo source",
        "参考画像の出典",
        "参考图片来源",
        "참고 이미지 출처",
        "Source de l’image de référence",
        "Fuente de imagen de referencia"
    ]
} );

Object.assign(banDich, {
  "Nhận yêu cầu tư vấn xe | APEX Motors": [
    "Vehicle enquiry | APEX Motors",
    "車の相談 | APEX Motors",
    "购车咨询 | APEX Motors",
    "차량 상담 | APEX Motors",
    "Demande de conseil auto | APEX Motors",
    "Consulta de vehículo | APEX Motors"
  ],
  "Ưu đãi Tết minh họa · quy đổi theo ngôn ngữ đã chọn": [
    "Illustrative Lunar New Year offer · currency follows selected language",
    "旧正月デモ特典 · 通貨は選択言語に合わせて表示",
    "新春优惠演示 · 货币按所选语言显示",
    "설날 혜택 데모 · 통화는 선택 언어 기준",
    "Offre Nouvel An lunaire démo · devise selon la langue choisie",
    "Oferta de Año Nuevo Lunar demo · moneda según idioma elegido"
  ],
  "Đã gửi thiệp yêu cầu đến Gmail APEX Motors. APEX sẽ liên hệ lại sau khi xác nhận thông tin.": [
    "Your enquiry card was sent to APEX Motors Gmail. APEX will follow up after reviewing your details.",
    "相談カードをAPEX MotorsのGmailに送信しました。内容確認後、APEXよりご連絡します。",
    "咨询卡片已发送至 APEX Motors Gmail。APEX 确认信息后会与您联系。",
    "상담 요청 카드가 APEX Motors Gmail로 전송되었습니다. 내용을 확인한 뒤 연락드리겠습니다.",
    "Votre carte de demande a été envoyée au Gmail d’APEX Motors. APEX vous recontactera après examen.",
    "La tarjeta de consulta se envió al Gmail de APEX Motors. APEX se pondrá en contacto tras revisar los datos."
  ],
  "Chưa gửi được tự động. Đang mở email để bạn gửi thiệp thủ công.": [
    "Automatic sending failed. Opening your email app so you can send the card manually.",
    "自動送信に失敗しました。メールアプリを開いて手動で送信します。",
    "自动发送失败。正在打开邮件应用，请手动发送卡片。",
    "자동 전송에 실패했습니다. 이메일 앱을 열어 직접 보내세요.",
    "L’envoi automatique a échoué. Ouverture de votre messagerie pour envoyer la carte manuellement.",
    "Falló el envío automático. Abriendo tu correo para enviar la tarjeta manualmente."
  ],
  "Đang gửi yêu cầu bảo mật đến hộp thư APEX Motors…": [
    "Sending your enquiry securely to APEX Motors…",
    "APEX Motorsに安全に相談を送信中…",
    "正在安全发送咨询至 APEX Motors…",
    "APEX Motors로 상담을 안전하게 전송 중…",
    "Envoi sécurisé de votre demande à APEX Motors…",
    "Enviando tu consulta de forma segura a APEX Motors…"
  ],
  "Giá gốc tham khảo · Ưu đãi Tết demo −5%": [
    "Reference price · demo Lunar New Year offer −5%",
    "参考価格 · 旧正月デモ特典 −5%",
    "参考价 · 新春优惠演示 −5%",
    "참고 가격 · 설날 혜택 데모 −5%",
    "Prix indicatif · offre Nouvel An lunaire démo −5 %",
    "Precio orientativo · oferta de Año Nuevo Lunar demo −5 %"
  ]
} );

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
// Capture and translate content inserted later by deferred page scripts (vehicle cards, filters, map statuses).
var quanSatNoiDungMoi = new MutationObserver(function (danhSachThayDoi) {
    danhSachThayDoi.forEach(function (thayDoi) {
        thayDoi.addedNodes.forEach(function (node) {
            var nodes = [];
            if (node.nodeType === Node.TEXT_NODE) nodes.push(node);
            else if (node.nodeType === Node.ELEMENT_NODE) {
                var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
                var textNode;
                while ((textNode = walker.nextNode())) nodes.push(textNode);
                if (node.matches && node.matches('[aria-label], [alt], [placeholder], [title]')) {
                    ["aria-label", "alt", "placeholder", "title"].forEach(function (name) {
                        if (node.hasAttribute(name)) thuocTinhGoc.push({ phanTu: node, ten: name, giaTri: node.getAttribute(name) });
                    });
                }
            }
            nodes.forEach(function (textNode) {
                if (textNode.parentElement && textNode.parentElement.closest("script, style")) return;
                if (vanBanGoc.some(function (entry) { return entry.nut === textNode; })) return;
                var original = textNode.nodeValue;
                vanBanGoc.push({ nut: textNode, vanBan: original });
                if (ngonNguHienTai !== "vi") textNode.nodeValue = layVanBanDaDich(original);
            });
        });
    });
});
quanSatNoiDungMoi.observe(document.body, { childList: true, subtree: true });
