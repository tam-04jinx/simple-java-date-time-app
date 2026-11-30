const dateElement = document.querySelector("#date");
const timeElement = document.querySelector("#time");
const timezoneElement = document.querySelector("#timezone");
const timezoneListElement = document.querySelector("#timezone-list");
const selectedTimeElement = document.querySelector("#selected-time");
const citySelectElement = document.querySelector("#city-select");
const languageSelectElement = document.querySelector("#language-select");
const locationSelectElement = document.querySelector("#location-select");
const cityCountElement = document.querySelector("#city-count");
const timeSpreadElement = document.querySelector("#time-spread");
const meetingWindowElement = document.querySelector("#meeting-window");
const favoriteListElement = document.querySelector("#favorite-list");
const shareButton = document.querySelector("#share-button");
const shareStatusElement = document.querySelector("#share-status");
const daylightCanvasElement = document.querySelector("#daylight-canvas");
const sunlightStatusElement = document.querySelector("#sunlight-status");
const themeButtons = document.querySelectorAll(".theme-button");
const modeButtons = document.querySelectorAll(".mode-button");
const refreshButton = document.querySelector("#refresh-button");
const analogClockCaptionElement = document.querySelector("#analog-clock-caption");
const analogHourHandElement = document.querySelector("#analog-hour-hand");
const analogMinuteHandElement = document.querySelector("#analog-minute-hand");
const analogSecondHandElement = document.querySelector("#analog-second-hand");
const focusTriviaCountryElement = document.querySelector("#focus-trivia-country");
const focusTriviaFactElement = document.querySelector("#focus-trivia-fact");
const focusNewsStatusElement = document.querySelector("#focus-news-status");
const focusNewsHeadlineElement = document.querySelector("#focus-news-headline");

const cityCoordinates = {
    Austin: [30.2672, -97.7431],
    "New York": [40.7128, -74.0060],
    "Los Angeles": [34.0522, -118.2437],
    "Mexico City": [19.4326, -99.1332],
    "Sao Paulo": [-23.5505, -46.6333],
    London: [51.5074, -0.1278],
    Paris: [48.8566, 2.3522],
    Cairo: [30.0444, 31.2357],
    Dubai: [25.2048, 55.2708],
    Hyderabad: [17.3850, 78.4867],
    Singapore: [1.3521, 103.8198],
    "Hong Kong": [22.3193, 114.1694],
    Tokyo: [35.6762, 139.6503],
    Seoul: [37.5665, 126.9780],
    Sydney: [-33.8688, 151.2093],
    Auckland: [-36.8485, 174.7633]
};

const cityCountries = {
    Austin: "United States",
    "New York": "United States",
    "Los Angeles": "United States",
    "Mexico City": "Mexico",
    "Sao Paulo": "Brazil",
    London: "United Kingdom",
    Paris: "France",
    Cairo: "Egypt",
    Dubai: "United Arab Emirates",
    Hyderabad: "India",
    Singapore: "Singapore",
    "Hong Kong": "China",
    Tokyo: "Japan",
    Seoul: "South Korea",
    Sydney: "Australia",
    Auckland: "New Zealand"
};

const localizedCountryNames = {
    es: {
        "United States": "Estados Unidos",
        Mexico: "México",
        Brazil: "Brasil",
        "United Kingdom": "Reino Unido",
        France: "Francia",
        Egypt: "Egipto",
        "United Arab Emirates": "Emiratos Árabes Unidos",
        India: "India",
        Singapore: "Singapur",
        China: "China",
        Japan: "Japón",
        "South Korea": "Corea del Sur",
        Australia: "Australia",
        "New Zealand": "Nueva Zelanda"
    },
    fr: {
        "United States": "États-Unis",
        Mexico: "Mexique",
        Brazil: "Brésil",
        "United Kingdom": "Royaume-Uni",
        France: "France",
        Egypt: "Égypte",
        "United Arab Emirates": "Émirats arabes unis",
        India: "Inde",
        Singapore: "Singapour",
        China: "Chine",
        Japan: "Japon",
        "South Korea": "Corée du Sud",
        Australia: "Australie",
        "New Zealand": "Nouvelle-Zélande"
    },
    hi: {
        "United States": "संयुक्त राज्य अमेरिका",
        Mexico: "मेक्सिको",
        Brazil: "ब्राज़ील",
        "United Kingdom": "यूनाइटेड किंगडम",
        France: "फ्रांस",
        Egypt: "मिस्र",
        "United Arab Emirates": "संयुक्त अरब अमीरात",
        India: "भारत",
        Singapore: "सिंगापुर",
        China: "चीन",
        Japan: "जापान",
        "South Korea": "दक्षिण कोरिया",
        Australia: "ऑस्ट्रेलिया",
        "New Zealand": "न्यूज़ीलैंड"
    },
    ja: {
        "United States": "アメリカ合衆国",
        Mexico: "メキシコ",
        Brazil: "ブラジル",
        "United Kingdom": "イギリス",
        France: "フランス",
        Egypt: "エジプト",
        "United Arab Emirates": "アラブ首長国連邦",
        India: "インド",
        Singapore: "シンガポール",
        China: "中国",
        Japan: "日本",
        "South Korea": "韓国",
        Australia: "オーストラリア",
        "New Zealand": "ニュージーランド"
    },
    ko: {
        "United States": "미국",
        Mexico: "멕시코",
        Brazil: "브라질",
        "United Kingdom": "영국",
        France: "프랑스",
        Egypt: "이집트",
        "United Arab Emirates": "아랍에미리트",
        India: "인도",
        Singapore: "싱가포르",
        China: "중국",
        Japan: "일본",
        "South Korea": "대한민국",
        Australia: "호주",
        "New Zealand": "뉴질랜드"
    }
};

const countryTriviaFactsByLanguage = {
    en: {
        "United States": [
            "It has the world's first national park, Yellowstone.",
            "It has 63 national parks and a huge range of climates.",
            "The U.S. has the world's largest economy by nominal GDP."
        ],
        Mexico: [
            "Its capital is one of the oldest cities in the Americas.",
            "Chocolate and chili peppers were both important in ancient Mexican cuisine."
        ],
        Brazil: [
            "It is home to the Amazon rainforest and the longest coastline in South America.",
            "Brazil has hosted both the Summer Olympics and the FIFA World Cup."
        ],
        "United Kingdom": [
            "It includes four countries: England, Scotland, Wales, and Northern Ireland.",
            "The UK has a long tradition of pubs, tea breaks, and parliamentary democracy."
        ],
        France: [
            "It has more time zones than any other country in the world.",
            "France is famous for art museums, cuisine, and historic cathedrals."
        ],
        Egypt: [
            "The Nile River has shaped its civilization for thousands of years.",
            "Egypt is home to the only surviving ancient wonder of the world: the Great Pyramid of Giza."
        ],
        "United Arab Emirates": [
            "Dubai and Abu Dhabi are part of a federation of seven emirates.",
            "The UAE is known for modern skylines set beside deep desert heritage."
        ],
        India: [
            "It is the birthplace of yoga and has over 100 languages in daily use.",
            "India has one of the world's oldest civilizations and a huge variety of cuisines."
        ],
        Singapore: [
            "It is known for its gardens, hawker centres, and efficient public transit.",
            "Singapore is a city-state with one of the busiest ports in the world."
        ],
        China: [
            "It is home to the Great Wall and one of the world's oldest continuous civilizations.",
            "China has more than 1,000 UNESCO World Heritage sites across its territory."
        ],
        Japan: [
            "It has a long tradition of seasonal festivals and bullet trains.",
            "Japan blends ancient temples, modern cities, and volcanic landscapes."
        ],
        "South Korea": [
            "Seoul blends fast-paced innovation with centuries-old palaces.",
            "South Korea is famous worldwide for K-pop, film, and design."
        ],
        Australia: [
            "It is the only country that is also a continent.",
            "Australia has coral reefs, rainforests, deserts, and alpine regions all in one country."
        ],
        "New Zealand": [
            "It has more sheep than people and dramatic alpine scenery.",
            "New Zealand is known for its fjords, mountains, and strong outdoor culture."
        ]
    },
    es: {
        "United States": ["Tiene el primer parque nacional del mundo: Yellowstone."],
        Mexico: ["Su capital es una de las ciudades más antiguas de América."],
        Brazil: ["Es hogar de la Amazonia y de una costa inmensa en Sudamérica."],
        "United Kingdom": ["Está formado por Inglaterra, Escocia, Gales e Irlanda del Norte."],
        France: ["Es uno de los destinos más visitados del mundo por su arte y gastronomía."],
        Egypt: ["El río Nilo ha marcado su civilización durante miles de años."],
        "United Arab Emirates": ["Dubái y Abu Dabi forman parte de una federación de siete emiratos."],
        India: ["Es la cuna del yoga y tiene una enorme diversidad lingüística y cultural."],
        Singapore: ["Es una ciudad-estado conocida por su eficiencia y sus centros gastronómicos."],
        China: ["Tiene una de las civilizaciones continuas más antiguas del mundo."],
        Japan: ["Combina templos antiguos con ciudades ultramodernas."],
        "South Korea": ["Corea del Sur es famosa por su tecnología, cine y música pop."],
        Australia: ["Es el único país que también ocupa un continente completo."],
        "New Zealand": ["Es conocida por sus fiordos, montañas y paisajes alpinos." ]
    },
    fr: {
        "United States": ["Le pays abrite le premier parc national du monde : Yellowstone."],
        Mexico: ["Sa capitale est l'une des plus anciennes villes des Amériques."],
        Brazil: ["Le Brésil abrite l'Amazonie et une très longue façade maritime."],
        "United Kingdom": ["Le Royaume-Uni rassemble l'Angleterre, l'Écosse, le pays de Galles et l'Irlande du Nord."],
        France: ["La France est réputée pour ses musées, sa cuisine et son patrimoine."],
        Egypt: ["Le Nil a façonné sa civilisation depuis des millénaires."],
        "United Arab Emirates": ["Dubaï et Abou Dabi font partie d'une fédération de sept émirats."],
        India: ["L'Inde est le berceau du yoga et possède une grande diversité culturelle."],
        Singapore: ["Singapour est une cité-État connue pour son efficacité et ses hawker centres."],
        China: ["La Chine possède l'une des plus anciennes civilisations continues."],
        Japan: ["Le Japon mêle temples anciens, villes modernes et paysages volcaniques."],
        "South Korea": ["La Corée du Sud est mondialement connue pour la K-pop et le design."],
        Australia: ["L'Australie est le seul pays qui occupe aussi un continent entier."],
        "New Zealand": ["La Nouvelle-Zélande est connue pour ses fjords et ses montagnes." ]
    },
    hi: {
        "United States": ["यहाँ दुनिया का पहला राष्ट्रीय उद्यान येलोस्टोन स्थित है।"],
        Mexico: ["इसकी राजधानी अमेरिका की सबसे प्राचीन शहरों में से एक है।"],
        Brazil: ["यह अमेज़न वर्षावन और लंबी तटीय रेखा के लिए प्रसिद्ध है।"],
        "United Kingdom": ["यह चार देशों से मिलकर बना है: इंग्लैंड, स्कॉटलैंड, वेल्स और उत्तरी आयरलैंड।"],
        France: ["फ्रांस कला, संग्रहालयों और भोजन संस्कृति के लिए प्रसिद्ध है।"],
        Egypt: ["नाइल नदी ने इसकी सभ्यता को हजारों वर्षों तक आकार दिया है।"],
        "United Arab Emirates": ["दुबई और अबू धाबी सात अमीरात के संघ का हिस्सा हैं।"],
        India: ["भारत योग की जन्मभूमि है और भाषाई विविधता के लिए जाना जाता है।"],
        Singapore: ["सिंगापुर एक शहर-देश है जो कुशल सार्वजनिक व्यवस्था के लिए प्रसिद्ध है।"],
        China: ["चीन दुनिया की सबसे प्राचीन सतत सभ्यताओं में से एक है।"],
        Japan: ["जापान में प्राचीन मंदिर और आधुनिक शहर साथ-साथ दिखते हैं।"],
        "South Korea": ["दक्षिण कोरिया के-पॉप, फ़िल्म और तकनीक के लिए विश्वभर में प्रसिद्ध है।"],
        Australia: ["ऑस्ट्रेलिया एकमात्र देश है जो स्वयं एक महाद्वीप भी है।"],
        "New Zealand": ["न्यूज़ीलैंड अपने पर्वत, फियोर्ड और प्राकृतिक सौंदर्य के लिए प्रसिद्ध है।" ]
    },
    ja: {
        "United States": ["世界初の国立公園イエローストーンがあります。"],
        Mexico: ["首都はアメリカ大陸で最も古い都市の一つです。"],
        Brazil: ["アマゾン熱帯雨林と長い海岸線で知られています。"],
        "United Kingdom": ["イングランド、スコットランド、ウェールズ、北アイルランドで構成されます。"],
        France: ["芸術・食文化・歴史的建築で世界的に有名です。"],
        Egypt: ["ナイル川が数千年にわたり文明を支えてきました。"],
        "United Arab Emirates": ["ドバイとアブダビは7つの首長国からなる連邦の一部です。"],
        India: ["ヨガ発祥の地で、多様な言語と文化を持ちます。"],
        Singapore: ["効率的な公共交通とホーカー文化で知られる都市国家です。"],
        China: ["世界最古級の連続した文明の一つを持つ国です。"],
        Japan: ["季節の祭りと新幹線文化で知られています。"],
        "South Korea": ["韓国はK-POP、映画、デザインで世界的に注目されています。"],
        Australia: ["国土全体が一つの大陸でもある唯一の国です。"],
        "New Zealand": ["フィヨルドと山岳景観で有名です。" ]
    },
    ko: {
        "United States": ["세계 최초의 국립공원인 옐로스톤이 있습니다."],
        Mexico: ["수도는 아메리카 대륙에서 가장 오래된 도시 중 하나입니다."],
        Brazil: ["아마존 열대우림과 긴 해안선으로 유명합니다."],
        "United Kingdom": ["영국은 잉글랜드, 스코틀랜드, 웨일스, 북아일랜드로 구성됩니다."],
        France: ["프랑스는 예술, 미식, 역사적 건축물로 유명합니다."],
        Egypt: ["나일강은 수천 년 동안 이집트 문명을 형성해 왔습니다."],
        "United Arab Emirates": ["두바이와 아부다비는 7개 토후국 연방의 일부입니다."],
        India: ["인도는 요가의 발상지이며 다양한 언어와 문화를 지니고 있습니다."],
        Singapore: ["싱가포르는 효율적인 도시 운영으로 알려진 도시 국가입니다."],
        China: ["중국은 세계에서 가장 오래 이어진 문명 중 하나를 보유하고 있습니다."],
        Japan: ["일본은 계절 축제와 고속철도 문화로 잘 알려져 있습니다."],
        "South Korea": ["한국은 K-팝, 영화, 디자인으로 세계적인 인기를 얻고 있습니다."],
        Australia: ["호주는 국가이면서 동시에 하나의 대륙인 유일한 나라입니다."],
        "New Zealand": ["뉴질랜드는 피오르드와 산악 풍경으로 유명합니다." ]
    }
};

const languageLabels = {
    en: { en: "English", es: "Spanish", fr: "French", hi: "Hindi", ja: "Japanese", ko: "Korean" },
    es: { en: "Inglés", es: "Español", fr: "Francés", hi: "Hindi", ja: "Japonés", ko: "Coreano" },
    fr: { en: "Anglais", es: "Espagnol", fr: "Français", hi: "Hindi", ja: "Japonais", ko: "Coréen" },
    hi: { en: "अंग्रेज़ी", es: "स्पेनिश", fr: "फ़्रेंच", hi: "हिन्दी", ja: "जापानी", ko: "कोरियाई" },
    ja: { en: "英語", es: "スペイン語", fr: "フランス語", hi: "ヒンディー語", ja: "日本語", ko: "韓国語" },
    ko: { en: "영어", es: "스페인어", fr: "프랑스어", hi: "힌디어", ja: "일본어", ko: "한국어" }
};

const localizedCityNames = {
    es: {
        Austin: "Austin",
        "New York": "Nueva York",
        "Los Angeles": "Los Ángeles",
        "Mexico City": "Ciudad de México",
        "Sao Paulo": "São Paulo",
        London: "Londres",
        Paris: "París",
        Cairo: "El Cairo",
        Dubai: "Dubái",
        Hyderabad: "Hyderabad",
        Singapore: "Singapur",
        "Hong Kong": "Hong Kong",
        Tokyo: "Tokio",
        Seoul: "Seúl",
        Sydney: "Sídney",
        Auckland: "Auckland"
    },
    fr: {
        Austin: "Austin",
        "New York": "New York",
        "Los Angeles": "Los Angeles",
        "Mexico City": "Mexico",
        "Sao Paulo": "São Paulo",
        London: "Londres",
        Paris: "Paris",
        Cairo: "Le Caire",
        Dubai: "Dubaï",
        Hyderabad: "Hyderabad",
        Singapore: "Singapour",
        "Hong Kong": "Hong Kong",
        Tokyo: "Tokyo",
        Seoul: "Séoul",
        Sydney: "Sydney",
        Auckland: "Auckland"
    },
    hi: {
        Austin: "ऑस्टिन",
        "New York": "न्यूयॉर्क",
        "Los Angeles": "लॉस एंजेलिस",
        "Mexico City": "मेक्सिको सिटी",
        "Sao Paulo": "साओ पाउलो",
        London: "लंदन",
        Paris: "पेरिस",
        Cairo: "काहिरा",
        Dubai: "दुबई",
        Hyderabad: "हैदराबाद",
        Singapore: "सिंगापुर",
        "Hong Kong": "हांगकांग",
        Tokyo: "टोक्यो",
        Seoul: "सियोल",
        Sydney: "सिडनी",
        Auckland: "ऑकलैंड"
    },
    ja: {
        Austin: "オースティン",
        "New York": "ニューヨーク",
        "Los Angeles": "ロサンゼルス",
        "Mexico City": "メキシコシティ",
        "Sao Paulo": "サンパウロ",
        London: "ロンドン",
        Paris: "パリ",
        Cairo: "カイロ",
        Dubai: "ドバイ",
        Hyderabad: "ハイデラバード",
        Singapore: "シンガポール",
        "Hong Kong": "香港",
        Tokyo: "東京",
        Seoul: "ソウル",
        Sydney: "シドニー",
        Auckland: "オークランド"
    },
    ko: {
        Austin: "오스틴",
        "New York": "뉴욕",
        "Los Angeles": "로스앤젤레스",
        "Mexico City": "멕시코시티",
        "Sao Paulo": "상파울루",
        London: "런던",
        Paris: "파리",
        Cairo: "카이로",
        Dubai: "두바이",
        Hyderabad: "하이데라바드",
        Singapore: "싱가포르",
        "Hong Kong": "홍콩",
        Tokyo: "도쿄",
        Seoul: "서울",
        Sydney: "시드니",
        Auckland: "오클랜드"
    }
};

const translations = {
    en: {
        heroEyebrow: "Live global timeboard",
        appTitle: "World Clock",
        themeAria: "Color theme",
        themeAurora: "Aurora",
        themeSunset: "Sunset",
        themeMidnight: "Midnight",
        modeAria: "Display mode",
        modeDark: "Dark",
        modeLight: "Light",
        serverDate: "Server Date",
        serverTime: "Server Time",
        serverTimezone: "Server timezone:",
        analogClock: "Analog Clock",
        focusedLocationClock: "Local time",
        loading: "Loading...",
        refreshesEverySecond: "Refreshes every second",
        favoriteCities: "Favorite cities",
        copyShareLink: "Copy Share Link",
        autosaveStatus: "Selections save automatically",
        languageLabel: "Language",
        locationLabel: "Focus location",
        cityPickerLabel: "Choose cities to show on the map",
        cityHelp: "Hold Cmd on Mac or Ctrl on Windows to select multiple cities. Click a card or map pin to spotlight a city.",
        mapHeading: "Selected cities on the map",
        mapAria: "Interactive world map",
        legendAria: "Day and night legend",
        calculatingSunlight: "Calculating sunlight",
        day: "Day",
        twilight: "Twilight",
        night: "Night",
        mapShadow: "Map shadow",
        selectedTimeZones: "Selected Time Zones",
        refreshNow: "Refresh Now",
        mapOffline: "Map offline",
        cardsStillLive: "City cards still update live.",
        sunlightStatus: "Curved day/night line · sun over {latitude} {longitude}",
        unavailable: "Unavailable",
        backendCheck: "Check the Java backend",
        unableTimeZones: "Unable to load time zones.",
        unableCityTimes: "Unable to load city times.",
        selectCityPrompt: "Select a city on the map to see the local time.",
        selectFromDropdown: "Select cities from the dropdown to show them on the map.",
        favoriteEmpty: "Mark cards as favorites to pin them here.",
        countryTriviaLabel: "Fun fact!",
        countryTriviaFallback: "Choose a city to reveal something surprising.",
        localNewsLabel: "Local news",
        localNewsFallback: "Choose a city to see the latest local headline.",
        localNewsLoading: "Loading latest headline from {country}...",
        localNewsStatus: "Top stories from {country}",
        localNewsUnavailable: "Latest headline is unavailable right now.",
        noCitiesSelected: "No cities selected.",
        citySingular: "city",
        cityPlural: "cities",
        selected: "selected",
        waitingData: "Waiting for city data",
        meetingPending: "Meeting window pending",
        addCitiesSpread: "Add cities to compare time spread",
        addCitiesMeeting: "Add cities for meeting insight",
        hourSpread: "{spread} hour spread across selected cities",
        allWorkHours: "All selected cities are in work hours",
        someWorkHours: "{count}/{total} selected cities are in work hours",
        workHours: "Work hours",
        afterHours: "After hours",
        workOk: "Work OK",
        removeFavorite: "Remove {city} favorite",
        addFavorite: "Add {city} favorite",
        shareCopied: "Share link copied",
        sunrise: "Sunrise",
        sunset: "Sunset"
    },
    es: {
        heroEyebrow: "Panel horario global en vivo",
        appTitle: "Reloj Mundial",
        themeAria: "Tema de color",
        themeAurora: "Aurora",
        themeSunset: "Atardecer",
        themeMidnight: "Medianoche",
        modeAria: "Modo de pantalla",
        modeDark: "Oscuro",
        modeLight: "Claro",
        serverDate: "Fecha del servidor",
        serverTime: "Hora del servidor",
        serverTimezone: "Zona horaria del servidor:",
        analogClock: "Reloj analogico",
        focusedLocationClock: "Hora local",
        loading: "Cargando...",
        refreshesEverySecond: "Se actualiza cada segundo",
        favoriteCities: "Ciudades favoritas",
        copyShareLink: "Copiar enlace",
        autosaveStatus: "Las selecciones se guardan automaticamente",
        languageLabel: "Idioma",
        locationLabel: "Ubicacion principal",
        cityPickerLabel: "Elige ciudades para mostrar en el mapa",
        cityHelp: "Mantén Cmd en Mac o Ctrl en Windows para seleccionar varias ciudades. Haz clic en una tarjeta o pin para destacar una ciudad.",
        mapHeading: "Ciudades seleccionadas en el mapa",
        mapAria: "Mapa mundial interactivo",
        legendAria: "Leyenda de dia y noche",
        calculatingSunlight: "Calculando luz solar",
        day: "Dia",
        twilight: "Crepusculo",
        night: "Noche",
        mapShadow: "Sombra del mapa",
        selectedTimeZones: "Zonas horarias seleccionadas",
        refreshNow: "Actualizar ahora",
        mapOffline: "Mapa sin conexion",
        cardsStillLive: "Las tarjetas de ciudad siguen actualizandose.",
        sunlightStatus: "Linea curva de dia/noche · sol sobre {latitude} {longitude}",
        unavailable: "No disponible",
        backendCheck: "Revisa el backend Java",
        unableTimeZones: "No se pudieron cargar las zonas horarias.",
        unableCityTimes: "No se pudieron cargar las horas de las ciudades.",
        selectCityPrompt: "Selecciona una ciudad en el mapa para ver la hora local.",
        selectFromDropdown: "Selecciona ciudades en el desplegable para mostrarlas en el mapa.",
        favoriteEmpty: "Marca tarjetas como favoritas para fijarlas aqui.",
        countryTriviaLabel: "¿Sabías que?",
        countryTriviaFallback: "Elige una ciudad para descubrir un dato curioso del país.",
        localNewsLabel: "Noticias locales",
        localNewsFallback: "Elige una ciudad para ver el titular local más reciente.",
        localNewsLoading: "Cargando el último titular de {country}...",
        localNewsStatus: "Titulares de {country}",
        localNewsUnavailable: "El último titular no está disponible ahora.",
        noCitiesSelected: "No hay ciudades seleccionadas.",
        citySingular: "ciudad",
        cityPlural: "ciudades",
        selected: "seleccionadas",
        waitingData: "Esperando datos de ciudad",
        meetingPending: "Ventana de reunion pendiente",
        addCitiesSpread: "Agrega ciudades para comparar la diferencia horaria",
        addCitiesMeeting: "Agrega ciudades para ver reuniones",
        hourSpread: "Diferencia de {spread} horas entre ciudades seleccionadas",
        allWorkHours: "Todas las ciudades seleccionadas estan en horario laboral",
        someWorkHours: "{count}/{total} ciudades seleccionadas estan en horario laboral",
        workHours: "Horario laboral",
        afterHours: "Fuera de horario",
        workOk: "Laboral OK",
        removeFavorite: "Quitar {city} de favoritos",
        addFavorite: "Agregar {city} a favoritos",
        shareCopied: "Enlace copiado",
        sunrise: "Amanecer",
        sunset: "Atardecer"
    },
    fr: {
        heroEyebrow: "Tableau horaire mondial en direct",
        appTitle: "Horloge Mondiale",
        themeAria: "Theme couleur",
        themeAurora: "Aurore",
        themeSunset: "Coucher",
        themeMidnight: "Minuit",
        modeAria: "Mode d'affichage",
        modeDark: "Sombre",
        modeLight: "Clair",
        serverDate: "Date serveur",
        serverTime: "Heure serveur",
        serverTimezone: "Fuseau serveur :",
        analogClock: "Horloge analogique",
        focusedLocationClock: "Heure locale",
        loading: "Chargement...",
        refreshesEverySecond: "Actualisation chaque seconde",
        favoriteCities: "Villes favorites",
        copyShareLink: "Copier le lien",
        autosaveStatus: "Selections enregistrees automatiquement",
        languageLabel: "Langue",
        locationLabel: "Lieu cible",
        cityPickerLabel: "Choisir les villes a afficher sur la carte",
        cityHelp: "Maintenez Cmd sur Mac ou Ctrl sur Windows pour choisir plusieurs villes. Cliquez une carte ou une epingle pour cibler une ville.",
        mapHeading: "Villes selectionnees sur la carte",
        mapAria: "Carte mondiale interactive",
        legendAria: "Legende jour et nuit",
        calculatingSunlight: "Calcul de la lumiere solaire",
        day: "Jour",
        twilight: "Crepuscule",
        night: "Nuit",
        mapShadow: "Ombre carte",
        selectedTimeZones: "Fuseaux horaires selectionnes",
        refreshNow: "Actualiser",
        mapOffline: "Carte hors ligne",
        cardsStillLive: "Les cartes de ville restent a jour.",
        sunlightStatus: "Ligne courbe jour/nuit · soleil sur {latitude} {longitude}",
        unavailable: "Indisponible",
        backendCheck: "Verifier le backend Java",
        unableTimeZones: "Impossible de charger les fuseaux horaires.",
        unableCityTimes: "Impossible de charger les heures des villes.",
        selectCityPrompt: "Selectionnez une ville sur la carte pour voir l'heure locale.",
        selectFromDropdown: "Selectionnez des villes dans la liste pour les afficher sur la carte.",
        favoriteEmpty: "Marquez des cartes comme favorites pour les epingler ici.",
        countryTriviaLabel: "Le saviez-vous ?",
        countryTriviaFallback: "Choisissez une ville pour découvrir un fait intéressant sur le pays.",
        localNewsLabel: "Actualités locales",
        localNewsFallback: "Choisissez une ville pour voir le dernier titre local.",
        localNewsLoading: "Chargement du dernier titre de {country}...",
        localNewsStatus: "Titres de {country}",
        localNewsUnavailable: "Le dernier titre est indisponible pour le moment.",
        noCitiesSelected: "Aucune ville selectionnee.",
        citySingular: "ville",
        cityPlural: "villes",
        selected: "selectionnees",
        waitingData: "En attente des donnees de ville",
        meetingPending: "Fenetre de reunion en attente",
        addCitiesSpread: "Ajoutez des villes pour comparer l'ecart horaire",
        addCitiesMeeting: "Ajoutez des villes pour l'indice de reunion",
        hourSpread: "Ecart de {spread} heures entre les villes selectionnees",
        allWorkHours: "Toutes les villes selectionnees sont en heures de travail",
        someWorkHours: "{count}/{total} villes selectionnees sont en heures de travail",
        workHours: "Heures de travail",
        afterHours: "Hors horaires",
        workOk: "Travail OK",
        removeFavorite: "Retirer {city} des favoris",
        addFavorite: "Ajouter {city} aux favoris",
        shareCopied: "Lien copie",
        sunrise: "Lever du soleil",
        sunset: "Coucher du soleil"
    },
    hi: {
        heroEyebrow: "लाइव वैश्विक समय बोर्ड",
        appTitle: "विश्व घड़ी",
        themeAria: "रंग थीम",
        themeAurora: "ऑरोरा",
        themeSunset: "सूर्यास्त",
        themeMidnight: "मिडनाइट",
        modeAria: "डिस्प्ले मोड",
        modeDark: "डार्क",
        modeLight: "लाइट",
        serverDate: "सर्वर तारीख",
        serverTime: "सर्वर समय",
        serverTimezone: "सर्वर समय क्षेत्र:",
        analogClock: "एनालॉग घड़ी",
        focusedLocationClock: "स्थानीय समय",
        loading: "लोड हो रहा है...",
        refreshesEverySecond: "हर सेकंड अपडेट होता है",
        favoriteCities: "पसंदीदा शहर",
        copyShareLink: "शेयर लिंक कॉपी करें",
        autosaveStatus: "चयन अपने आप सेव होते हैं",
        languageLabel: "भाषा",
        locationLabel: "मुख्य स्थान",
        cityPickerLabel: "मैप पर दिखाने के लिए शहर चुनें",
        cityHelp: "कई शहर चुनने के लिए Mac पर Cmd या Windows पर Ctrl दबाएं। किसी शहर को हाइलाइट करने के लिए कार्ड या पिन पर क्लिक करें।",
        mapHeading: "मैप पर चुने गए शहर",
        mapAria: "इंटरैक्टिव विश्व मैप",
        legendAria: "दिन और रात की लेजेंड",
        calculatingSunlight: "सूर्य प्रकाश की गणना हो रही है",
        day: "दिन",
        twilight: "संध्या",
        night: "रात",
        mapShadow: "मैप शैडो",
        selectedTimeZones: "चुने गए समय क्षेत्र",
        refreshNow: "अभी रिफ्रेश करें",
        mapOffline: "मैप ऑफलाइन है",
        cardsStillLive: "शहर कार्ड फिर भी लाइव अपडेट होते हैं।",
        sunlightStatus: "मुड़ी दिन/रात रेखा · सूरज {latitude} {longitude} पर",
        unavailable: "उपलब्ध नहीं",
        backendCheck: "Java backend जांचें",
        unableTimeZones: "समय क्षेत्र लोड नहीं हो सके।",
        unableCityTimes: "शहरों के समय लोड नहीं हो सके।",
        selectCityPrompt: "लोकल समय देखने के लिए मैप पर शहर चुनें।",
        selectFromDropdown: "मैप पर दिखाने के लिए dropdown से शहर चुनें।",
        favoriteEmpty: "यहां पिन करने के लिए कार्ड को favorite करें।",
        countryTriviaLabel: "क्या आप जानते हैं?",
        countryTriviaFallback: "देश के बारे में रोचक तथ्य जानने के लिए कोई शहर चुनें।",
        localNewsLabel: "स्थानीय समाचार",
        localNewsFallback: "ताज़ा स्थानीय हेडलाइन देखने के लिए कोई शहर चुनें।",
        localNewsLoading: "{country} से ताज़ा हेडलाइन लोड हो रही है...",
        localNewsStatus: "{country} की प्रमुख खबरें",
        localNewsUnavailable: "ताज़ा हेडलाइन अभी उपलब्ध नहीं है।",
        noCitiesSelected: "कोई शहर चयनित नहीं।",
        citySingular: "शहर",
        cityPlural: "शहर",
        selected: "चयनित",
        waitingData: "शहर डेटा की प्रतीक्षा",
        meetingPending: "मीटिंग विंडो लंबित",
        addCitiesSpread: "समय अंतर की तुलना के लिए शहर जोड़ें",
        addCitiesMeeting: "मीटिंग संकेत के लिए शहर जोड़ें",
        hourSpread: "चुने शहरों में {spread} घंटे का अंतर",
        allWorkHours: "सभी चुने शहर work hours में हैं",
        someWorkHours: "{count}/{total} चुने शहर work hours में हैं",
        workHours: "Work hours",
        afterHours: "After hours",
        workOk: "Work OK",
        removeFavorite: "{city} favorite हटाएं",
        addFavorite: "{city} favorite जोड़ें",
        shareCopied: "शेयर लिंक कॉपी हुआ",
        sunrise: "सूर्योदय",
        sunset: "सूर्यास्त"
    },
    ja: {
        heroEyebrow: "ライブ世界タイムボード",
        appTitle: "世界時計",
        themeAria: "カラーテーマ",
        themeAurora: "オーロラ",
        themeSunset: "サンセット",
        themeMidnight: "ミッドナイト",
        modeAria: "表示モード",
        modeDark: "ダーク",
        modeLight: "ライト",
        serverDate: "サーバー日付",
        serverTime: "サーバー時刻",
        serverTimezone: "サーバータイムゾーン:",
        analogClock: "アナログ時計",
        focusedLocationClock: "現地時刻",
        loading: "読み込み中...",
        refreshesEverySecond: "毎秒更新",
        favoriteCities: "お気に入り都市",
        copyShareLink: "共有リンクをコピー",
        autosaveStatus: "選択は自動保存されます",
        languageLabel: "言語",
        locationLabel: "フォーカス地点",
        cityPickerLabel: "地図に表示する都市を選択",
        cityHelp: "複数選択はMacではCmd、WindowsではCtrlを押します。カードまたはピンをクリックすると都市を強調します。",
        mapHeading: "地図上の選択都市",
        mapAria: "インタラクティブ世界地図",
        legendAria: "昼夜凡例",
        calculatingSunlight: "日照を計算中",
        day: "昼",
        twilight: "薄明",
        night: "夜",
        mapShadow: "地図の影",
        selectedTimeZones: "選択したタイムゾーン",
        refreshNow: "今すぐ更新",
        mapOffline: "地図はオフラインです",
        cardsStillLive: "都市カードはライブ更新されます。",
        sunlightStatus: "曲線の昼夜ライン · 太陽は {latitude} {longitude} 上",
        unavailable: "利用不可",
        backendCheck: "Javaバックエンドを確認してください",
        unableTimeZones: "タイムゾーンを読み込めません。",
        unableCityTimes: "都市時刻を読み込めません。",
        selectCityPrompt: "地図で都市を選択すると現地時刻が表示されます。",
        selectFromDropdown: "地図に表示する都市をドロップダウンから選択してください。",
        favoriteEmpty: "カードをお気に入りにするとここに固定されます。",
        countryTriviaLabel: "知っていましたか？",
        countryTriviaFallback: "国の面白い豆知識を見るには都市を選んでください。",
        localNewsLabel: "現地ニュース",
        localNewsFallback: "最新の現地見出しを見るには都市を選択してください。",
        localNewsLoading: "{country} の最新見出しを読み込み中...",
        localNewsStatus: "{country} のトップニュース",
        localNewsUnavailable: "最新見出しは現在利用できません。",
        noCitiesSelected: "都市が選択されていません。",
        citySingular: "都市",
        cityPlural: "都市",
        selected: "選択中",
        waitingData: "都市データを待機中",
        meetingPending: "会議時間の確認待ち",
        addCitiesSpread: "時差を比較する都市を追加してください",
        addCitiesMeeting: "会議の目安を見る都市を追加してください",
        hourSpread: "選択都市間の時差は{spread}時間",
        allWorkHours: "選択したすべての都市が勤務時間内です",
        someWorkHours: "{count}/{total} の都市が勤務時間内です",
        workHours: "勤務時間",
        afterHours: "時間外",
        workOk: "勤務OK",
        removeFavorite: "{city}をお気に入りから削除",
        addFavorite: "{city}をお気に入りに追加",
        shareCopied: "共有リンクをコピーしました",
        sunrise: "日の出",
        sunset: "日の入り"
    },
    ko: {
        heroEyebrow: "실시간 세계 시간판",
        appTitle: "세계 시계",
        themeAria: "색상 테마",
        themeAurora: "오로라",
        themeSunset: "석양",
        themeMidnight: "자정",
        modeAria: "표시 모드",
        modeDark: "어둡게",
        modeLight: "밝게",
        serverDate: "서버 날짜",
        serverTime: "서버 시간",
        serverTimezone: "서버 시간대:",
        analogClock: "아날로그 시계",
        focusedLocationClock: "현지 시간",
        loading: "불러오는 중...",
        refreshesEverySecond: "매초 업데이트",
        favoriteCities: "즐겨찾는 도시",
        copyShareLink: "공유 링크 복사",
        autosaveStatus: "선택 항목이 자동 저장됩니다",
        languageLabel: "언어",
        locationLabel: "선택 위치",
        cityPickerLabel: "지도에 표시할 도시 선택",
        cityHelp: "여러 도시를 선택하려면 Mac에서는 Cmd, Windows에서는 Ctrl을 누르세요. 카드나 지도 핀을 클릭하면 도시가 강조됩니다.",
        mapHeading: "지도에 선택된 도시",
        mapAria: "인터랙티브 세계 지도",
        legendAria: "낮과 밤 범례",
        calculatingSunlight: "햇빛 계산 중",
        day: "낮",
        twilight: "황혼",
        night: "밤",
        mapShadow: "지도 그림자",
        selectedTimeZones: "선택한 시간대",
        refreshNow: "지금 새로고침",
        mapOffline: "지도가 오프라인입니다",
        cardsStillLive: "도시 카드는 계속 실시간으로 업데이트됩니다.",
        sunlightStatus: "곡선형 낮/밤 경계 · 태양 위치 {latitude} {longitude}",
        unavailable: "사용할 수 없음",
        backendCheck: "Java 백엔드를 확인하세요",
        unableTimeZones: "시간대를 불러올 수 없습니다.",
        unableCityTimes: "도시 시간을 불러올 수 없습니다.",
        selectCityPrompt: "현지 시간을 보려면 지도에서 도시를 선택하세요.",
        selectFromDropdown: "지도에 표시할 도시를 드롭다운에서 선택하세요.",
        favoriteEmpty: "카드를 즐겨찾기로 표시하면 여기에 고정됩니다.",
        countryTriviaLabel: "알고 있었나요?",
        countryTriviaFallback: "나라에 대한 흥미로운 사실을 보려면 도시를 선택하세요.",
        localNewsLabel: "현지 뉴스",
        localNewsFallback: "최신 현지 헤드라인을 보려면 도시를 선택하세요.",
        localNewsLoading: "{country}의 최신 헤드라인을 불러오는 중...",
        localNewsStatus: "{country} 주요 뉴스",
        localNewsUnavailable: "최신 헤드라인을 지금 불러올 수 없습니다.",
        noCitiesSelected: "선택한 도시가 없습니다.",
        citySingular: "도시",
        cityPlural: "도시",
        selected: "선택됨",
        waitingData: "도시 데이터 대기 중",
        meetingPending: "회의 시간 확인 대기 중",
        addCitiesSpread: "시간 차이를 비교할 도시를 추가하세요",
        addCitiesMeeting: "회의 정보를 보려면 도시를 추가하세요",
        hourSpread: "선택한 도시 간 {spread}시간 차이",
        allWorkHours: "선택한 모든 도시가 근무 시간입니다",
        someWorkHours: "선택한 도시 중 {count}/{total}곳이 근무 시간입니다",
        workHours: "근무 시간",
        afterHours: "근무 외 시간",
        workOk: "근무 가능",
        removeFavorite: "{city} 즐겨찾기 제거",
        addFavorite: "{city} 즐겨찾기 추가",
        shareCopied: "공유 링크가 복사되었습니다",
        sunrise: "일출",
        sunset: "일몰"
    }
};

const defaultSelectedCities = ["Austin", "New York", "London", "Hyderabad", "Tokyo", "Sydney"];
const workdayStartHour = 9;
const workdayEndHour = 17;
const daylightRenderScale = 0.5;

let latestTimeZones = [];
let selectedCity = loadInitialLocation();
let selectedCities = loadInitialCities();
let favoriteCities = loadFavoriteCities();
let currentLanguage = loadInitialLanguage();
let worldMap;
let cityMarkers = {};
let mapAvailable = false;
let daylightAnimationFrame;
let dateTimeLoadInProgress = false;
let selectedTriviaCity = "";
let selectedTriviaCountry = "";
let selectedTriviaText = "";
let selectedTriviaLanguage = "";
const newsHeadlineCache = new Map();
const loadingNewsCountries = new Set();

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function loadInitialCities() {
    const sharedCities = new URLSearchParams(window.location.search).get("cities");
    if (sharedCities) {
        return sharedCities.split(",").filter(Boolean);
    }

    const savedCities = JSON.parse(localStorage.getItem("worldClockSelectedCities") || "null");
    return Array.isArray(savedCities) && savedCities.length > 0 ? savedCities : [...defaultSelectedCities];
}

function loadInitialLocation() {
    return new URLSearchParams(window.location.search).get("location")
        || localStorage.getItem("worldClockLocation")
        || "Austin";
}

function loadInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    const sharedLanguage = params.get("lang");
    const savedLanguage = localStorage.getItem("worldClockLanguage");
    const browserLanguage = navigator.language?.slice(0, 2);
    return [sharedLanguage, savedLanguage, browserLanguage, "en"].find(language => translations[language]) || "en";
}

function loadFavoriteCities() {
    const savedFavorites = JSON.parse(localStorage.getItem("worldClockFavoriteCities") || "null");
    return Array.isArray(savedFavorites) ? savedFavorites : ["Austin", "London"];
}

function persistSelections() {
    localStorage.setItem("worldClockSelectedCities", JSON.stringify(selectedCities));
    localStorage.setItem("worldClockFavoriteCities", JSON.stringify(favoriteCities));
    localStorage.setItem("worldClockLocation", selectedCity);
    localStorage.setItem("worldClockLanguage", currentLanguage);
}

function updateUrlState() {
    const url = new URL(window.location.href);
    url.searchParams.set("cities", selectedCities.join(","));
    url.searchParams.set("theme", document.body.dataset.theme || "aurora");
    url.searchParams.set("mode", document.body.dataset.mode || "dark");
    url.searchParams.set("lang", currentLanguage);
    if (selectedCity) {
        url.searchParams.set("location", selectedCity);
    }
    window.history.replaceState({}, "", url);
}

function translate(key, values = {}) {
    const phrase = translations[currentLanguage]?.[key] || translations.en[key] || key;
    return phrase.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function getCityLabel(city) {
    return localizedCityNames[currentLanguage]?.[city] || city;
}

function getCountryName(city) {
    return cityCountries[city] || "";
}

function getLocalizedCountryName(countryName) {
    return localizedCountryNames[currentLanguage]?.[countryName] || countryName;
}

function getCountryTrivia(city) {
    const countryName = getCountryName(city);
    const factsByLanguage = countryTriviaFactsByLanguage[currentLanguage] || countryTriviaFactsByLanguage.en;
    const facts = factsByLanguage[countryName] || countryTriviaFactsByLanguage.en[countryName] || [];

    if (facts.length === 0) {
        selectedTriviaCity = city;
        selectedTriviaCountry = countryName;
        selectedTriviaText = "";
        selectedTriviaLanguage = currentLanguage;
        return "";
    }

    if (
        city === selectedTriviaCity
        && countryName === selectedTriviaCountry
        && currentLanguage === selectedTriviaLanguage
        && selectedTriviaText
    ) {
        return selectedTriviaText;
    }

    const availableFacts = facts.filter(fact => fact !== selectedTriviaText);
    selectedTriviaText = availableFacts.length > 0
        ? availableFacts[Math.floor(Math.random() * availableFacts.length)]
        : facts[0];
    selectedTriviaCity = city;
    selectedTriviaCountry = countryName;
    selectedTriviaLanguage = currentLanguage;

    return selectedTriviaText;
}

function getLanguageLabel(language) {
    return languageLabels[currentLanguage]?.[language] || languageLabels.en[language] || language;
}

function renderLanguageOptions() {
    if (!languageSelectElement) {
        return;
    }

    Array.from(languageSelectElement.options).forEach(option => {
        option.textContent = getLanguageLabel(option.value);
    });
    languageSelectElement.value = currentLanguage;
}

function applyLanguage(language) {
    currentLanguage = translations[language] ? language : "en";
    selectedTriviaText = "";
    document.documentElement.lang = currentLanguage;
    renderLanguageOptions();

    document.querySelectorAll("[data-i18n]").forEach(element => {
        element.textContent = translate(element.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach(element => {
        element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
    });

    if (latestTimeZones.length > 0) {
        renderCitySelect(latestTimeZones);
        renderLocationSelect(latestTimeZones);
        syncCitySelect();
        syncLocationSelect();
        renderSelectedView();
        updateInsights();
        scheduleDaylightRender();
    }

    persistSelections();
    updateUrlState();
}

function getDayPhase(dateTime) {
    const hour = getHourFromDateTime(dateTime);

    if (hour >= 6 && hour < 18) {
        return { icon: "☀", label: translate("day"), value: "day" };
    }

    if ((hour >= 5 && hour < 6) || (hour >= 18 && hour < 20)) {
        return { icon: "◐", label: translate("twilight"), value: "twilight" };
    }

    return { icon: "☾", label: translate("night"), value: "night" };
}

function getWorkWindow(dateTime) {
    const hour = getHourFromDateTime(dateTime);
    const friendly = hour >= workdayStartHour && hour < workdayEndHour;
    return {
        friendly,
        label: friendly ? translate("workHours") : translate("afterHours"),
        badge: friendly ? translate("workOk") : translate("afterHours")
    };
}

function applyTheme(theme) {
    document.body.dataset.theme = theme;
    themeButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.theme === theme));
    });
    localStorage.setItem("worldClockTheme", theme);
    updateUrlState();
}

function applyMode(mode) {
    const resolvedMode = mode === "light" ? "light" : "dark";
    document.body.dataset.mode = resolvedMode;
    modeButtons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.mode === resolvedMode));
    });
    localStorage.setItem("worldClockMode", resolvedMode);
    updateUrlState();
}

function initializeMap() {
    if (typeof L === "undefined") {
        document.querySelector("#world-map").innerHTML = `
            <div class="map-fallback">
                <span>${translate("mapOffline")}</span>
                <strong>${translate("cardsStillLive")}</strong>
            </div>
        `;
        scheduleDaylightRender();
        return;
    }

    worldMap = L.map("world-map", {
        worldCopyJump: true,
        scrollWheelZoom: false
    }).setView([20, 10], 2);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 6,
        minZoom: 2,
        attribution: "&copy; OpenStreetMap contributors"
    }).addTo(worldMap);

    worldMap.on("move zoom resize", scheduleDaylightRender);
    mapAvailable = true;
    scheduleDaylightRender();
}

function scheduleDaylightRender() {
    if (daylightAnimationFrame) {
        cancelAnimationFrame(daylightAnimationFrame);
    }

    daylightAnimationFrame = requestAnimationFrame(renderDaylightTerminator);
}

function renderDaylightTerminator() {
    daylightAnimationFrame = null;

    if (!daylightCanvasElement) {
        return;
    }

    const mapElement = document.querySelector("#world-map");
    const bounds = mapElement.getBoundingClientRect();
    const width = Math.max(1, Math.floor(bounds.width * daylightRenderScale));
    const height = Math.max(1, Math.floor(bounds.height * daylightRenderScale));

    daylightCanvasElement.width = width;
    daylightCanvasElement.height = height;

    const context = daylightCanvasElement.getContext("2d", { willReadFrequently: true });
    const image = context.createImageData(width, height);
    const solar = getSolarPosition(new Date());

    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
            const point = [x / daylightRenderScale, y / daylightRenderScale];
            const latLng = mapAvailable
                ? worldMap.containerPointToLatLng(point)
                : approximateLatLngFromPixel(x, y, width, height);
            const altitude = getSolarAltitude(latLng.lat, latLng.lng, solar);
            const index = (y * width + x) * 4;
            const shade = getDaylightShade(altitude);

            image.data[index] = shade[0];
            image.data[index + 1] = shade[1];
            image.data[index + 2] = shade[2];
            image.data[index + 3] = shade[3];
        }
    }

    context.putImageData(image, 0, 0);

    if (sunlightStatusElement) {
        sunlightStatusElement.textContent = translate("sunlightStatus", {
            latitude: formatLatitude(solar.declination),
            longitude: formatLongitude(solar.subsolarLongitude)
        });
    }
}

function getSolarPosition(date) {
    const dayStart = Date.UTC(date.getUTCFullYear(), 0, 0);
    const dayOfYear = Math.floor((date.getTime() - dayStart) / 86400000);
    const utcHours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    const gamma = (2 * Math.PI / 365) * (dayOfYear - 1 + (utcHours - 12) / 24);
    const declination = 0.006918
        - 0.399912 * Math.cos(gamma)
        + 0.070257 * Math.sin(gamma)
        - 0.006758 * Math.cos(2 * gamma)
        + 0.000907 * Math.sin(2 * gamma)
        - 0.002697 * Math.cos(3 * gamma)
        + 0.00148 * Math.sin(3 * gamma);
    const equationOfTime = 229.18 * (
        0.000075
        + 0.001868 * Math.cos(gamma)
        - 0.032077 * Math.sin(gamma)
        - 0.014615 * Math.cos(2 * gamma)
        - 0.040849 * Math.sin(2 * gamma)
    );
    const subsolarLongitude = normalizeLongitude((720 - utcHours * 60 - equationOfTime) / 4);

    return { declination: toDegrees(declination), subsolarLongitude };
}

function getSolarAltitude(latitude, longitude, solar) {
    const lat = toRadians(Math.max(-85, Math.min(85, latitude)));
    const declination = toRadians(solar.declination);
    const hourAngle = toRadians(normalizeLongitude(longitude - solar.subsolarLongitude));
    const altitude = Math.asin(
        Math.sin(lat) * Math.sin(declination)
        + Math.cos(lat) * Math.cos(declination) * Math.cos(hourAngle)
    );

    return toDegrees(altitude);
}

function getDaylightShade(altitude) {
    if (altitude >= 8) {
        const glow = Math.min(1, (altitude - 8) / 28);
        return [255, 235, 172, Math.round(18 + glow * 30)];
    }

    if (altitude >= -6) {
        const twilight = (altitude + 6) / 14;
        return [38, 84, 132, Math.round(124 - twilight * 84)];
    }

    const depth = Math.min(1, Math.abs(altitude + 6) / 22);
    return [0, 8, 24, Math.round(128 + depth * 82)];
}

function approximateLatLngFromPixel(x, y, width, height) {
    return {
        lat: 85 - (y / height) * 170,
        lng: -180 + (x / width) * 360
    };
}

function formatLongitude(longitude) {
    const absoluteLongitude = Math.round(Math.abs(longitude));
    if (absoluteLongitude === 0 || absoluteLongitude === 180) {
        return `${absoluteLongitude}°`;
    }

    return longitude > 0 ? `${absoluteLongitude}°E` : `${absoluteLongitude}°W`;
}

function formatLatitude(latitude) {
    const absoluteLatitude = Math.round(Math.abs(latitude));
    if (absoluteLatitude === 0) {
        return "0°";
    }

    return latitude > 0 ? `${absoluteLatitude}°N` : `${absoluteLatitude}°S`;
}

function normalizeLongitude(longitude) {
    return ((longitude + 540) % 360) - 180;
}

function toRadians(degrees) {
    return degrees * Math.PI / 180;
}

function toDegrees(radians) {
    return radians * 180 / Math.PI;
}

async function loadDateTime() {
    if (dateTimeLoadInProgress) {
        return;
    }

    dateTimeLoadInProgress = true;

    try {
        const [dateTimeResponse, timeZonesResponse] = await Promise.all([
            fetch("/api/datetime"),
            fetch("/api/timezones")
        ]);

        if (!dateTimeResponse.ok || !timeZonesResponse.ok) {
            throw new Error("Could not load date and time");
        }

        const dateTime = await dateTimeResponse.json();
        const timeZones = await timeZonesResponse.json();
        const shouldRenderSelectors = latestTimeZones.length !== timeZones.length
            || latestTimeZones.some((timeZone, index) => timeZone.city !== timeZones[index]?.city);
        latestTimeZones = timeZones;
        selectedCities = selectedCities.filter(city => latestTimeZones.some(timeZone => timeZone.city === city));
        if (selectedCities.length === 0) {
            selectedCities = [...defaultSelectedCities];
        }
        if (!latestTimeZones.some(timeZone => timeZone.city === selectedCity)) {
            selectedCity = selectedCities[0] || latestTimeZones[0]?.city || "";
        }
        if (selectedCity && !selectedCities.includes(selectedCity)) {
            selectedCities = [...selectedCities, selectedCity];
        }

        dateElement.textContent = dateTime.date;
        timeElement.textContent = dateTime.time;
        timezoneElement.textContent = dateTime.timeZone;
        if (shouldRenderSelectors) {
            renderCitySelect(latestTimeZones);
            renderLocationSelect(latestTimeZones);
        }
        syncCitySelect();
        syncLocationSelect();
        renderSelectedView();
        updateInsights();
        scheduleDaylightRender();
        persistSelections();
        updateUrlState();
    } catch (error) {
        dateElement.textContent = translate("unavailable");
        timeElement.textContent = translate("unavailable");
        timezoneElement.textContent = translate("backendCheck");
        timezoneListElement.innerHTML = `<p class='error'>${translate("unableTimeZones")}</p>`;
        selectedTimeElement.textContent = translate("unableCityTimes");
        console.error(error);
    } finally {
        dateTimeLoadInProgress = false;
    }
}

function renderCitySelect(timeZones) {
    citySelectElement.innerHTML = timeZones
        .map(timeZone => `
            <option value="${escapeHtml(timeZone.city)}" ${selectedCities.includes(timeZone.city) ? "selected" : ""}>
                ${escapeHtml(getCityLabel(timeZone.city))}
            </option>
        `)
        .join("");
}

function renderLocationSelect(timeZones) {
    if (!locationSelectElement) {
        return;
    }

    locationSelectElement.innerHTML = timeZones
        .map(timeZone => `
            <option value="${escapeHtml(timeZone.city)}">
                ${escapeHtml(getCityLabel(timeZone.city))}
            </option>
        `)
        .join("");
}

function syncCitySelect() {
    Array.from(citySelectElement.options).forEach(option => {
        option.selected = selectedCities.includes(option.value);
    });
}

function syncLocationSelect() {
    if (locationSelectElement) {
        locationSelectElement.value = selectedCity;
    }
}

function getSelectedTimeZones() {
    return latestTimeZones.filter(timeZone => selectedCities.includes(timeZone.city));
}

function renderSelectedView() {
    const selectedTimeZones = getSelectedTimeZones();

    if (!selectedTimeZones.some(timeZone => timeZone.city === selectedCity)) {
        selectedCity = selectedTimeZones[0]?.city || "";
        selectedTriviaText = "";
    }

    renderFavorites();
    renderMapMarkers(selectedTimeZones);
    renderTimeZones(selectedTimeZones);
    showSelectedCity(selectedCity);
    syncLocationSelect();
}

function renderMapMarkers(timeZones) {
    if (!mapAvailable) {
        return;
    }

    Object.values(cityMarkers).forEach(marker => marker.remove());
    cityMarkers = {};

    timeZones
        .filter(timeZone => cityCoordinates[timeZone.city])
        .forEach(timeZone => {
            const phase = getDayPhase(timeZone.dateTime);
            const workWindow = getWorkWindow(timeZone.dateTime);
            const cityLabel = getCityLabel(timeZone.city);
            const marker = L.marker(cityCoordinates[timeZone.city], {
                icon: L.divIcon({
                    className: "day-night-marker-wrap",
                    html: `
                        <span class="day-night-marker is-${phase.value}" aria-label="${escapeHtml(cityLabel)} is in ${escapeHtml(phase.label.toLowerCase())}">
                            ${phase.icon}
                        </span>
                    `,
                    iconSize: [38, 38],
                    iconAnchor: [19, 19],
                    tooltipAnchor: [0, -18]
                })
            })
                .addTo(worldMap)
                .bindTooltip(escapeHtml(`${cityLabel}: ${timeZone.time} · ${phase.label} · ${workWindow.label}`), {
                    direction: "top",
                    offset: [0, -12]
                })
                .on("click", () => focusLocation(timeZone.city, { shouldPan: false }));

            cityMarkers[timeZone.city] = marker;
        });
}

function showSelectedCity(city) {
    const timeZone = latestTimeZones.find(item => item.city === city);

    if (!timeZone) {
        selectedTimeElement.textContent = latestTimeZones.length > 0 ? translate("selectFromDropdown") : translate("selectCityPrompt");
        renderFocusTrivia();
        renderAnalogClock();
        return;
    }

    const workWindow = getWorkWindow(timeZone.dateTime);
    selectedTimeElement.innerHTML = `
        <span class="city">${escapeHtml(getCityLabel(timeZone.city))}</span>
        <strong>${escapeHtml(timeZone.time)}</strong>
        <span>${escapeHtml(timeZone.date)}</span>
        <span>${escapeHtml(getDayPhase(timeZone.dateTime).label)} · ${escapeHtml(workWindow.label)}</span>
        ${renderSolarTimes(timeZone)}
        <small>${escapeHtml(timeZone.zoneId)}</small>
    `;

    const marker = cityMarkers[timeZone.city];
    if (marker) {
        marker.openTooltip();
    }

    document.querySelectorAll(".timezone-card").forEach(card => {
        card.classList.toggle("is-active", card.dataset.city === timeZone.city);
    });
    syncLocationSelect();
    renderFocusTrivia(timeZone.city);
    renderAnalogClock(timeZone);
}

function renderFocusTrivia(city) {
    if (!focusTriviaCountryElement || !focusTriviaFactElement) {
        return;
    }

    if (!city) {
        const fallback = translate("countryTriviaFallback");
        focusTriviaCountryElement.textContent = fallback;
        focusTriviaFactElement.textContent = fallback;
        renderFocusNews();
        return;
    }

    const countryName = getCountryName(city);
    const localizedCountryName = getLocalizedCountryName(countryName);
    const countryTrivia = getCountryTrivia(city);
    const fallback = translate("countryTriviaFallback");

    focusTriviaCountryElement.textContent = localizedCountryName || fallback;
    focusTriviaFactElement.textContent = countryTrivia || fallback;
    renderFocusNews(countryName, localizedCountryName);
}

function renderFocusNews(countryName, localizedCountryName = getLocalizedCountryName(countryName)) {
    if (!focusNewsStatusElement || !focusNewsHeadlineElement) {
        return;
    }

    if (!countryName) {
        focusNewsStatusElement.textContent = translate("localNewsFallback");
        focusNewsHeadlineElement.textContent = translate("loading");
        return;
    }

    const displayCountry = localizedCountryName || countryName;
    const cacheKey = `${countryName}|${currentLanguage}`;

    focusNewsStatusElement.textContent = translate("localNewsStatus", { country: displayCountry });

    if (newsHeadlineCache.has(cacheKey)) {
        const headline = newsHeadlineCache.get(cacheKey);
        focusNewsHeadlineElement.textContent = headline || translate("localNewsUnavailable");
        return;
    }

    focusNewsHeadlineElement.textContent = translate("localNewsLoading", { country: displayCountry });
    fetchLatestHeadlineForCountry(countryName, displayCountry, cacheKey);
}

async function fetchLatestHeadlineForCountry(countryName, localizedQueryText, cacheKey) {
    if (!countryName || !cacheKey || loadingNewsCountries.has(cacheKey)) {
        return;
    }

    loadingNewsCountries.add(cacheKey);

    try {
        const response = await fetch(
            `/api/news?country=${encodeURIComponent(countryName)}&lang=${encodeURIComponent(currentLanguage)}&query=${encodeURIComponent(localizedQueryText || countryName)}`
        );
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const payload = await response.json();
        const headline = typeof payload.headline === "string" ? payload.headline.trim() : "";
        newsHeadlineCache.set(cacheKey, headline);
    } catch (error) {
        newsHeadlineCache.set(cacheKey, "");
    } finally {
        loadingNewsCountries.delete(cacheKey);
        const focusedCountry = getCountryName(selectedCity);
        if (focusedCountry === countryName) {
            renderFocusNews(countryName);
        }
    }
}

function renderAnalogClock(timeZone) {
    if (!analogClockCaptionElement || !analogHourHandElement || !analogMinuteHandElement || !analogSecondHandElement) {
        return;
    }

    if (!timeZone) {
        analogClockCaptionElement.textContent = translate("loading");
        return;
    }

    const [hourValue = 0, minuteValue = 0, secondValue = 0] = timeZone.time24Hour.split(":").map(Number);
    const hours = hourValue % 12;
    const minutes = minuteValue;
    const seconds = secondValue;
    const milliseconds = 0;
    const preciseSeconds = seconds + milliseconds / 1000;
    const preciseMinutes = minutes + preciseSeconds / 60;
    const preciseHours = hours + preciseMinutes / 60;

    analogHourHandElement.style.transform = `translateX(-50%) rotate(${preciseHours * 30}deg)`;
    analogMinuteHandElement.style.transform = `translateX(-50%) rotate(${preciseMinutes * 6}deg)`;
    analogSecondHandElement.style.transform = `translateX(-50%) rotate(${preciseSeconds * 6}deg)`;
    analogClockCaptionElement.textContent = `${getCityLabel(timeZone.city)} · ${timeZone.time} · ${timeZone.zoneId}`;
}

function focusLocation(city, options = {}) {
    if (!city) {
        return;
    }

    selectedTriviaText = "";
    selectedTriviaCity = "";
    selectedTriviaCountry = "";

    selectedCity = city;
    if (!selectedCities.includes(city)) {
        selectedCities = [...selectedCities, city];
        syncCitySelect();
    }

    renderSelectedView();
    updateInsights();
    persistSelections();
    updateUrlState();

    if (options.shouldPan !== false && mapAvailable && cityCoordinates[city]) {
        worldMap.flyTo(cityCoordinates[city], Math.max(worldMap.getZoom(), 4), { duration: 0.8 });
    }
}

function renderFavorites() {
    if (favoriteCities.length === 0) {
        favoriteListElement.innerHTML = `<span class='favorite-empty'>${translate("favoriteEmpty")}</span>`;
        return;
    }

    favoriteListElement.innerHTML = favoriteCities
        .filter(city => latestTimeZones.some(timeZone => timeZone.city === city))
        .map(city => `
            <button class="favorite-chip" type="button" data-city="${escapeHtml(city)}">
                ${escapeHtml(getCityLabel(city))}
            </button>
        `)
        .join("");

    favoriteListElement.querySelectorAll(".favorite-chip").forEach(button => {
        button.addEventListener("click", () => focusLocation(button.dataset.city));
    });
}

function renderTimeZones(timeZones) {
    if (timeZones.length === 0) {
        timezoneListElement.innerHTML = `<p class='error'>${translate("noCitiesSelected")}</p>`;
        return;
    }

    const focusedControl = document.activeElement;
    const focusedCard = focusedControl instanceof HTMLElement
        ? focusedControl.closest(".timezone-card")
        : null;
    const focusedCity = focusedCard?.dataset.city;
    const focusedControlClass = focusedControl?.classList.contains("favorite-button")
        ? "favorite-button"
        : "timezone-card-main";

    timezoneListElement.innerHTML = timeZones
        .map(timeZone => {
            const phase = getDayPhase(timeZone.dateTime);
            const workWindow = getWorkWindow(timeZone.dateTime);
            const favorite = favoriteCities.includes(timeZone.city);
            const cityLabel = getCityLabel(timeZone.city);
            return `
            <article class="timezone-card is-${phase.value} ${workWindow.friendly ? "is-work-friendly" : "is-after-hours"}" data-city="${escapeHtml(timeZone.city)}" data-work-label="${escapeHtml(workWindow.badge)}">
                <button class="favorite-button" type="button" aria-pressed="${favorite}" aria-label="${escapeHtml(favorite ? translate("removeFavorite", { city: cityLabel }) : translate("addFavorite", { city: cityLabel }))}" data-city="${escapeHtml(timeZone.city)}">
                    ${favorite ? "★" : "☆"}
                </button>
                <button class="timezone-card-main" type="button" data-city="${escapeHtml(timeZone.city)}">
                    <span class="city">${escapeHtml(cityLabel)}</span>
                    <strong>${escapeHtml(timeZone.time)}</strong>
                    <span>${escapeHtml(timeZone.date)}</span>
                    <span>${escapeHtml(phase.label)} · ${escapeHtml(workWindow.label)}</span>
                    ${renderSolarTimes(timeZone)}
                    <small>${escapeHtml(timeZone.zoneId)}</small>
                </button>
            </article>
        `;
        })
        .join("");

    timezoneListElement.querySelectorAll(".timezone-card-main").forEach(card => {
        card.addEventListener("click", () => focusLocation(card.dataset.city));
    });

    timezoneListElement.querySelectorAll(".favorite-button").forEach(button => {
        button.addEventListener("click", () => toggleFavorite(button.dataset.city));
    });

    if (focusedCity) {
        Array.from(timezoneListElement.querySelectorAll(`.${focusedControlClass}`))
            .find(control => control.dataset.city === focusedCity)
            ?.focus();
    }
}

function renderSolarTimes(timeZone) {
    return `
        <span class="solar-times">
            <span><b>${escapeHtml(translate("sunrise"))}</b> ${escapeHtml(timeZone.sunrise)}</span>
            <span><b>${escapeHtml(translate("sunset"))}</b> ${escapeHtml(timeZone.sunset)}</span>
        </span>
    `;
}

function toggleFavorite(city) {
    favoriteCities = favoriteCities.includes(city)
        ? favoriteCities.filter(item => item !== city)
        : [...favoriteCities, city];

    renderFavorites();
    renderTimeZones(getSelectedTimeZones());
    showSelectedCity(selectedCity);
    persistSelections();
}

function getHourFromDateTime(dateTime) {
    return Number(dateTime.match(/T(\d{2})/)?.[1] || 0);
}

function updateInsights() {
    const selectedTimeZones = getSelectedTimeZones();
    const cityLabel = selectedTimeZones.length === 1 ? translate("citySingular") : translate("cityPlural");

    cityCountElement.textContent = `${selectedTimeZones.length} ${cityLabel} ${translate("selected")}`;

    if (selectedTimeZones.length < 2) {
        timeSpreadElement.textContent = translate("addCitiesSpread");
        meetingWindowElement.textContent = translate("addCitiesMeeting");
        return;
    }

    const hours = selectedTimeZones
        .map(timeZone => getHourFromDateTime(timeZone.dateTime))
        .sort((first, second) => first - second);
    const gaps = hours.map((hour, index) => {
        const nextHour = hours[(index + 1) % hours.length];
        return (nextHour - hour + 24) % 24;
    });
    const spread = 24 - Math.max(...gaps);
    const workFriendlyCount = selectedTimeZones.filter(timeZone => getWorkWindow(timeZone.dateTime).friendly).length;

    timeSpreadElement.textContent = translate("hourSpread", { spread });
    meetingWindowElement.textContent = workFriendlyCount === selectedTimeZones.length
        ? translate("allWorkHours")
        : translate("someWorkHours", { count: workFriendlyCount, total: selectedTimeZones.length });
}

function copyShareLink() {
    updateUrlState();
    const shareUrl = window.location.href;

    if (navigator.clipboard) {
        navigator.clipboard.writeText(shareUrl)
            .then(() => {
                shareStatusElement.textContent = translate("shareCopied");
            })
            .catch(() => {
                shareStatusElement.textContent = shareUrl;
            });
        return;
    }

    shareStatusElement.textContent = shareUrl;
}

citySelectElement.addEventListener("change", () => {
    selectedCities = Array.from(citySelectElement.selectedOptions).map(option => option.value);
    renderSelectedView();
    updateInsights();
    persistSelections();
    updateUrlState();
});

languageSelectElement.addEventListener("change", () => applyLanguage(languageSelectElement.value));
locationSelectElement.addEventListener("change", () => focusLocation(locationSelectElement.value));
refreshButton.addEventListener("click", loadDateTime);
shareButton.addEventListener("click", copyShareLink);
themeButtons.forEach(button => {
    button.addEventListener("click", () => applyTheme(button.dataset.theme));
});
modeButtons.forEach(button => {
    button.addEventListener("click", () => applyMode(button.dataset.mode));
});

applyLanguage(currentLanguage);
applyTheme(new URLSearchParams(window.location.search).get("theme") || localStorage.getItem("worldClockTheme") || "aurora");
applyMode(new URLSearchParams(window.location.search).get("mode") || localStorage.getItem("worldClockMode") || "dark");
initializeMap();
loadDateTime();
setInterval(() => {
    if (document.visibilityState === "visible") {
        loadDateTime();
    }
}, 1000);
setInterval(scheduleDaylightRender, 60000);
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        loadDateTime();
        scheduleDaylightRender();
    }
});
