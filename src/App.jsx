import React, { useState, useEffect, useMemo } from 'react';

import { 

  Plane, MapPin, Coffee, Camera, ShoppingBag, 

  Calendar, Clock, Info, Sun, Moon, Utensils, 

  Bus, Train, Globe, Shield, Wallet, AlertTriangle, 

  ChevronDown, ChevronRight, CloudSun, Flag, Star, Music, Anchor, Calculator, X

} from 'lucide-react';



// --- 환율 정보 (2025 예상치/현재 기준) ---

const EXCHANGE_RATES = {

  "CAD": 980,

  "PEN": 370,

  "BOB": 200,

  "CLP": 1.45,

  "ARS": 1.5, // 블루달러 기준 (변동성 큼)

  "BRL": 240,

  "EUR": 1480

};



// --- 헬퍼 함수: 국가별 테마 (은은한 파스텔 & 글래스모피즘) ---

const getCountryTheme = (countryName) => {

  const baseStyle = {

    cardBg: "bg-white/60 backdrop-blur-md border border-white/50 shadow-lg", // 공통 글래스 스타일

    badge: "bg-white/80 backdrop-blur-sm shadow-sm"

  };



  if (countryName.includes("캐나다")) return { 

    ...baseStyle,

    bgGradient: "from-red-100/40 to-orange-50/40", 

    sidebarBg: "bg-gradient-to-b from-red-400/90 to-orange-400/90",

    text: "text-red-900/80", 

    accent: "bg-red-400", 

    icon: "text-red-400", 

    code: "ca", 

    currency: "CAD"

  };

  if (countryName.includes("페루")) return { 

    ...baseStyle,

    bgGradient: "from-rose-100/40 to-pink-50/40", 

    sidebarBg: "bg-gradient-to-b from-rose-400/90 to-pink-500/90",

    text: "text-rose-900/80", 

    accent: "bg-rose-400", 

    icon: "text-rose-400", 

    code: "pe",

    currency: "PEN"

  };

  if (countryName.includes("볼리비아")) return { 

    ...baseStyle,

    bgGradient: "from-emerald-100/40 to-teal-50/40", 

    sidebarBg: "bg-gradient-to-b from-emerald-400/90 to-teal-500/90",

    text: "text-emerald-900/80", 

    accent: "bg-emerald-400", 

    icon: "text-emerald-400", 

    code: "bo",

    currency: "BOB"

  };

  if (countryName.includes("칠레")) return { 

    ...baseStyle,

    bgGradient: "from-blue-100/40 to-indigo-50/40", 

    sidebarBg: "bg-gradient-to-b from-blue-400/90 to-indigo-500/90",

    text: "text-blue-900/80", 

    accent: "bg-blue-400", 

    icon: "text-blue-400", 

    code: "cl",

    currency: "CLP"

  };

  if (countryName.includes("아르헨티나")) return { 

    ...baseStyle,

    bgGradient: "from-sky-100/40 to-cyan-50/40", 

    sidebarBg: "bg-gradient-to-b from-sky-400/90 to-cyan-500/90",

    text: "text-sky-900/80", 

    accent: "bg-sky-400", 

    icon: "text-sky-400", 

    code: "ar", 

    currency: "ARS"

  };

  if (countryName.includes("브라질")) return { 

    ...baseStyle,

    bgGradient: "from-green-100/40 to-lime-50/40", 

    sidebarBg: "bg-gradient-to-b from-green-400/90 to-lime-500/90",

    text: "text-green-900/80", 

    accent: "bg-green-400", 

    icon: "text-green-400", 

    code: "br",

    currency: "BRL"

  };

  if (countryName.includes("포르투갈")) return { 

    ...baseStyle,

    bgGradient: "from-teal-100/40 to-emerald-50/40", 

    sidebarBg: "bg-gradient-to-b from-teal-400/90 to-emerald-500/90",

    text: "text-teal-900/80", 

    accent: "bg-teal-400", 

    icon: "text-teal-400", 

    code: "pt",

    currency: "EUR"

  };

  if (countryName.includes("스페인")) return { 

    ...baseStyle,

    bgGradient: "from-orange-100/40 to-amber-50/40", 

    sidebarBg: "bg-gradient-to-b from-orange-400/90 to-amber-500/90",

    text: "text-orange-900/80", 

    accent: "bg-orange-400", 

    icon: "text-orange-400", 

    code: "es",

    currency: "EUR"

  };

  return { 

    ...baseStyle,

    bgGradient: "from-gray-100/40 to-slate-50/40", 

    sidebarBg: "bg-gray-600",

    text: "text-gray-800", 

    accent: "bg-gray-400", 

    icon: "text-gray-400", 

    code: "kr",

    currency: "KRW"

  };

};



// --- DATA SECTION ---

const ITINERARY_DATA = [

  // --- CANADA (3/3 ~ 3/7) ---

  {

    id: 1,

    date: "3일 (월)",

    city: "인천 → 토론토",

    country: "캐나다",

    countryProfile: {

      capital: "오타와",

      currency: "CAD",

      visa: "eTA 필수",

      voltage: "110V (11자)",

      timezone: "-13시간",

      tip: "15~20% 필수",

      priceLevel: "높음 (한국 1.5배)"

    },

    weather: { temp: "-2°C ~ 5°C", desc: "겨울 끝자락이라 여전히 춥습니다.", wear: "히트텍, 두꺼운 코트, 장갑 필수" },

    summary: "대장정의 서막, 북미 대륙에 첫발을 내딛다",

    intro: "긴 비행 끝에 만나는 캐나다의 첫인상. 시차 적응을 위해 무리하지 않고 편안하게 휴식하며 내일을 준비하는 날입니다.",

    safety: { level: "안전", area: "다운타운 Union Station 인근", budget: "1박 15~20만원" },

    dailyTips: [

      "공항에서 'Presto Card'를 구매하면 대중교통 이용이 편리합니다. 보증금은 나중에 환불되지 않으니 참고하세요.",

      "토론토의 3월은 바람이 매섭습니다. 겉옷 안에 얇은 옷을 여러 겹 입는 레이어드 룩이 체온 유지에 유리합니다.",

      "입국 심사 시 키오스크를 이용하면 빠르게 통과할 수 있습니다. 한국어 지원이 되니 걱정하지 마세요.",

      "숙소 근처 마트(Loblaws, Metro)에서 물과 간단한 간식을 사두면 여행 경비를 아낄 수 있습니다."

    ],

    food: {

      mustEat: [{ name: "팀홀튼 (Tim Hortons)", desc: "캐나다의 국민 카페입니다. 달달한 아이스캡(Iced Capp)과 팀빗(Timbits) 도넛으로 당 충전을 해보세요.", details: { info: "캐나다 전역 어디서나 볼 수 있는 국민 카페 브랜드입니다.", price: "$2 CAD (약 2,000원)", tips: ["'Double Double'은 설탕 둘, 크림 둘을 넣은 커피를 말합니다.", "아침 메뉴인 '파머스 랩(Farmer's Wrap)'도 든든하고 맛있습니다.", "팀빗은 한 입 크기 도넛으로 여러 가지 맛을 섞어서 주문하세요."] } }],

      street: [{ name: "푸틴 (Poutine)", desc: "감자튀김 위에 그레이비소스와 치즈 커드를 듬뿍 올린 캐나다 소울 푸드입니다.", details: { info: "퀘벡 주에서 유래한 캐나다 대표 패스트푸드입니다.", price: "$10 CAD (약 10,000원)", tips: ["치즈 커드가 '뽀득뽀득' 소리가 나야 신선한 것입니다.", "식으면 맛이 덜하니 따뜻할 때 바로 드세요.", "처음엔 기본(Classic)을 먹고 나중에 토핑 추가 버전을 드세요."] } }],

      shop: [{ name: "메이플 쿠키", desc: "단풍국 필수 쇼핑템. 선물용으로 최고입니다.", details: { info: "메이플 시럽 크림이 샌드된 단풍잎 모양 쿠키입니다.", price: "박스당 $4 CAD (약 4,000원)", tips: ["'Dare' 브랜드가 가장 무난하고 맛있습니다.", "공항 면세점보다 시내 일반 마트(Loblaws, Metro 등)가 훨씬 저렴합니다.", "부피가 크니 캐리어 공간을 잘 확보하세요."] } }]

    },

    logistics: { taxi: "우버 (약 6만원)", transport: "UP Express (1.2만원)" },

    activities: [

      { time: "20:10", type: "flight", title: "인천국제공항 출발", desc: "설레는 마음을 안고 비행기에 탑승합니다. 약 13시간의 긴 비행 동안 편안한 복장으로 푹 쉬세요.", icon: Plane },

      { time: "19:25", type: "flight", title: "토론토 피어슨 공항 도착", desc: "입국 심사를 마치고 짐을 찾습니다. 공항 표지판을 따라 'UP Express' 탑승장으로 이동합니다. 시차를 고려해 현지 시각 19:25 도착입니다.", icon: MapPin },

      { time: "20:30", type: "transport", title: "시내로 이동 (UP Express)", desc: "공항에서 다운타운의 유니온 역(Union Station)까지 25분 컷! 가장 빠르고 쾌적한 이동 수단입니다.", icon: Train },

      { time: "21:30", type: "rest", title: "숙소 체크인 및 휴식", desc: "숙소에 짐을 풀고 가볍게 씻습니다. 장시간 비행으로 피곤하실 테니, 근처 편의점에서 간식만 사서 일찍 주무세요.", icon: Moon }

    ]

  },

  {

    id: 2,

    date: "4일 (화)",

    city: "토론토",

    country: "캐나다",

    weather: { temp: "-1°C ~ 4°C", desc: "물보라 때문에 체감온도가 낮아요.", wear: "방수 겉옷, 미끄럼 방지 신발" },

    summary: "웅장한 대자연, 나이아가라 폭포",

    intro: "세계 3대 폭포 중 하나인 나이아가라의 압도적인 스케일을 경험하는 날입니다. 쏟아지는 물줄기 소리와 물보라 속에서 대자연의 경이로움을 느껴보세요.",

    safety: { level: "안전", area: "관광지라 치안 좋음", budget: "1박 15~20만원" },

    dailyTips: [

      "나이아가라 폭포 주변은 물보라 때문에 맑은 날에도 비가 오는 것처럼 젖을 수 있습니다. 우비나 방수 재킷을 꼭 챙기세요.",

      "3월에는 보트 투어가 운영하지 않을 확률이 높습니다. 대신 'Journey Behind the Falls'를 예약하면 폭포 뒤쪽을 볼 수 있습니다.",

      "카지노 셔틀버스를 이용하면 토론토에서 나이아가라까지 저렴하게 이동할 수 있는 방법도 있으니 알아보세요(멤버십 필요).",

      "클리프턴 힐은 유원지 같은 분위기라 식당 가격이 비싼 편입니다. 가성비를 원한다면 샌드위치를 싸가는 것도 좋습니다."

    ],

    food: {

      mustEat: [{ name: "비버테일 (BeaverTails)", desc: "비버 꼬리 모양 튀김 빵. 시나몬 슈가 맛이 진리!", details: { info: "캐나다를 대표하는 페이스트리 디저트입니다.", price: "$8 CAD (약 8,000원)", tips: ["'Killaloe Sunrise' (시나몬+설탕+레몬) 맛이 가장 인기 있습니다.", "하나 양이 꽤 많으니 둘이서 나눠 먹고 다른 간식도 드세요.", "갓 튀겨져 나왔을 때가 가장 맛있으니 바로 드세요."] } }],

      street: [{ name: "길거리 핫도그", desc: "폭포 보고 나와서 먹는 따끈한 핫도그는 꿀맛입니다.", details: { info: "토론토 및 나이아가라 거리 곳곳에 있는 푸드 트럭 핫도그입니다.", price: "$6 CAD (약 6,000원)", tips: ["소시지가 굵고 육즙이 풍부합니다.", "원하는 소스와 토핑을 마음껏 뿌려 드세요.", "현금만 받는 경우도 있으니 잔돈을 준비하세요."] } }],

      shop: [{ name: "아이스와인", desc: "캐나다 겨울이 빚은 달콤한 선물. 현지 와이너리 제품 추천.", details: { info: "언 포도를 수확해 만든 당도 높고 풍미 깊은 디저트 와인입니다.", price: "$40 CAD~ (약 4만원~)", tips: ["'VQA' 마크가 있는 것이 품질이 보증된 제품입니다.", "이니스킬린(Inniskillin) 브랜드가 가장 유명합니다.", "공항 면세점보다 시내 LCBO(주류 판매점)가 종류가 더 많을 수 있습니다."] } }]

    },

    logistics: { taxi: "우버", transport: "Megabus (왕복 약 4만원)" },

    activities: [

      { time: "08:30", type: "transport", title: "나이아가라 폭포로 이동", desc: "유니온 역에서 Megabus 탑승! 직통이라 빠르고 편합니다. (약 2시간 소요)", icon: Bus },

      { time: "11:00", type: "sightseeing", title: "Journey Behind the Falls", desc: "3월엔 유람선이 안 뜰 수 있어요. 대신 폭포 뒤쪽 터널로 들어가서 엄청난 굉음을 몸으로 느껴보세요!", icon: Camera },

      { time: "13:00", type: "meal", title: "폭포 뷰 점심 식사", desc: "'Table Rock House'에서 폭포를 보며 식사하거나, 클리프턴 힐에서 간단히 해결하세요.", icon: Utensils },

      { time: "19:30", type: "meal", title: "디스틸러리 디스트릭트 저녁", desc: "토론토로 돌아와 옛 양조장 거리를 구경하고, 힙한 분위기의 'El Catrin'에서 타코를 즐깁니다.", icon: Utensils }

    ]

  },

  {

    id: 3,

    date: "5일 (수)",

    city: "토론토 → 몬트리올",

    country: "캐나다",

    weather: { temp: "-3°C ~ 3°C", desc: "토론토보다 더 북쪽이라 바람이 차갑습니다.", wear: "목도리, 장갑 필수" },

    summary: "유럽을 닮은 도시, 몬트리올로 이동",

    intro: "영어와 불어가 공존하는 매력적인 도시 몬트리올로 향합니다. 오래된 건축물과 현대적인 감각이 어우러진 독특한 분위기를 느껴보세요.",

    safety: { level: "안전", area: "Berri-UQAM 역 근처", budget: "1박 12~15만원" },

    dailyTips: [

      "몬트리올은 불어권이지만 관광지에서는 영어가 잘 통합니다. 하지만 'Bonjour(안녕하세요)', 'Merci(감사합니다)' 정도는 써보세요.",

      "대중교통 이용 시 'Opus Card'를 구매하면 편리합니다. 공항버스(747번) 티켓은 24시간 무제한 교통권 기능이 포함되어 있습니다.",

      "올드 몬트리올의 자갈길은 울퉁불퉁하니 편안한 운동화를 신는 것이 좋습니다.",

      "저녁 식사 장소인 'La Banquise'는 24시간 운영하지만 식사 시간에는 대기가 길 수 있으니 조금 일찍 가거나 늦게 가는 것을 추천합니다."

    ],

    food: {

      mustEat: [{ name: "스모크 미트 샌드위치", desc: "훈제한 고기를 겹겹이 쌓아 올린 샌드위치로 몬트리올의 명물입니다.", details: { info: "유대인 이민자들에 의해 전파된 몬트리올 스타일 훈제 고기 샌드위치입니다.", price: "$14 CAD (약 14,000원)", tips: ["'Schwartz's Deli'가 가장 유명하며 항상 줄이 깁니다.", "고기 양이 많으니 'Medium Fat'으로 주문하면 부드럽고 맛있습니다.", "체리 콜라와 함께 먹는 것이 국룰입니다."] } }],

      street: [{ name: "몬트리올 베이글", desc: "화덕에 구워 쫄깃하고 고소한 맛이 일품입니다.", details: { info: "꿀물에 데쳐 장작 화덕에 구워낸 몬트리올 스타일 베이글입니다.", price: "$1.5 CAD (약 1,500원)", tips: ["St-Viateur와 Fairmount 두 곳이 양대 산맥입니다.", "크림치즈를 따로 사서 갓 구운 베이글에 발라 드세요.", "현금 결제만 가능한 경우가 많습니다."] } }],

      shop: []

    },

    logistics: { taxi: "우버", transport: "국내선 항공편 (1시간 15분)" },

    activities: [

      { time: "12:30", type: "flight", title: "몬트리올행 비행기 탑승", desc: "토론토 공항에서 몬트리올로 이동합니다. 짧은 비행이지만 창밖으로 보이는 캐나다의 설경이 아름답습니다.", icon: Plane },

      { time: "16:00", type: "sightseeing", title: "올드 몬트리올 산책", desc: "자갈이 깔린 좁은 골목길과 고풍스러운 건물들이 마치 유럽에 온 듯한 착각을 불러일으킵니다. 자크 카르티에 광장에서 거리 예술가들의 공연을 구경합니다.", icon: MapPin },

      { time: "19:00", type: "meal", title: "저녁: 라 방키즈 푸틴", desc: "몬트리올에서 가장 유명한 푸틴 맛집 'La Banquise'를 방문합니다. 30가지가 넘는 다양한 토핑의 푸틴 중 취향에 맞는 메뉴를 골라보세요.", icon: Utensils }

    ]

  },

  {

    id: 4,

    date: "6일 (목)",

    city: "몬트리올",

    country: "캐나다",

    weather: { temp: "-2°C ~ 4°C", desc: "눈이 녹아 질척일 수 있습니다.", wear: "방수 부츠 추천" },

    summary: "몬트리올의 랜드마크, 몽루아얄과 대성당",

    intro: "몬트리올의 상징적인 장소들을 둘러보는 날입니다. 도시 전체를 조망할 수 있는 언덕과 화려한 내부 장식으로 유명한 대성당을 방문합니다.",

    safety: { level: "안전", area: "플라토 몽루아얄", budget: "1박 12~15만원" },

    dailyTips: [

      "몽루아얄 공원은 꽤 넓고 경사가 있으니 편한 신발을 신고, 물을 챙겨가세요.",

      "언더그라운드 시티(RÉSO)는 지도가 복잡할 수 있으니 주요 입구를 미리 확인하거나 안내 표지판을 잘 따라가세요.",

      "노트르담 대성당은 미사 시간에는 관광객 입장이 제한될 수 있으니 방문 전 운영 시간을 확인하세요.",

      "플라토 몽루아얄 지역은 알록달록한 집들과 벽화가 많아 사진 찍기 좋은 숨은 명소들이 많습니다."

    ],

    food: {

      mustEat: [{ name: "페어마운트 베이글", desc: "몬트리올 3대 베이글 중 하나입니다. 갓 구운 참깨 베이글에 크림치즈를 듬뿍 발라 드세요.", details: { info: "24시간 운영되는 베이글 명가입니다.", price: "$1.5 CAD (약 1,500원)", tips: ["세서미(Sesame) 베이글이 가장 기본이자 인기 메뉴입니다.", "다양한 크림치즈 종류가 있으니 취향껏 고르세요.", "따뜻할 때 길거리에서 바로 먹는 게 제일 맛있습니다."] } }],

      street: [{ name: "메이플 태피", desc: "눈 위에 뜨거운 메이플 시럽을 부어 굳혀 먹는 달콤한 사탕입니다.", details: { info: "캐나다의 겨울 전통 간식입니다.", price: "$3 CAD (약 3,000원)", tips: ["몽루아얄 공원이나 올드 몬트리올 광장 등 관광지 주변에서 볼 수 있습니다.", "나무 막대기로 돌돌 말아 먹는 재미가 있습니다.", "너무 많이 먹으면 달 수 있으니 하나만 맛보세요."] } }],

      shop: [{ name: "메이플 시럽", desc: "현지 시장이나 마트에서 품질 좋은 메이플 시럽을 저렴하게 구매할 수 있습니다.", details: { info: "퀘벡 주는 전 세계 메이플 시럽 생산량의 대부분을 차지합니다.", price: "$10~20 CAD (약 1~2만원)", tips: ["색이 진할수록 풍미가 강합니다 (Dark, Amber 등 등급 확인).", "캔에 든 제품이 깨질 염려가 없어 가져가기 좋습니다.", "장 탈롱 시장(Jean Talon Market)이 종류도 많고 시식도 가능합니다."] } }]

    },

    logistics: { taxi: "우버", transport: "도보/지하철" },

    activities: [

      { time: "11:00", type: "sightseeing", title: "몽루아얄 공원 (Mont Royal)", desc: "완만한 경사의 공원을 산책하며 전망대(Chalet du Mont-Royal)로 올라갑니다. 탁 트인 몬트리올 시내의 전경과 세인트로렌스강을 한눈에 담아봅니다.", icon: Camera },

      { time: "15:00", type: "shopping", title: "언더그라운드 시티 (RÉSO)", desc: "추운 날씨를 피해 지하로 연결된 거대한 쇼핑몰 네트워크를 탐방합니다. 쇼핑뿐만 아니라 다양한 먹거리와 볼거리가 가득합니다.", icon: ShoppingBag },

      { time: "18:00", type: "sightseeing", title: "노트르담 대성당", desc: "셀린 디온이 결혼식을 올린 곳으로 유명합니다. 겉모습보다 내부의 화려한 푸른빛 조명과 정교한 조각들이 주는 압도감이 대단합니다.", icon: Info }

    ]

  },

  {

    id: 5,

    date: "7일 (금)",

    city: "몬트리올 → 리마",

    country: "캐나다/페루",

    weather: { temp: "기내", desc: "이동일이라 날씨 영향 적음", wear: "장시간 비행에 편한 옷" },

    summary: "북미에서 남미로, 대륙을 건너는 여정",

    intro: "캐나다 일정을 마무리하고 남미 페루로 떠나는 날입니다. 몬트리올의 마지막 명소를 둘러보고 긴 비행을 준비하세요.",

    safety: { level: "이동 중", area: "공항", budget: "-" },

    dailyTips: [

      "성 요셉 대성당은 높은 곳에 위치해 있어 바람이 많이 불 수 있습니다. 옷을 따뜻하게 입으세요.",

      "남미행 비행기 탑승 전, 필요한 비상약(소화제, 고산병 약 등)이나 한국 음식을 한인 마트에서 보충하는 것도 좋습니다.",

      "몬트리올 공항 면세점에서는 아이스와인이나 메이플 쿠키를 마지막으로 구매할 수 있습니다.",

      "리마 도착 시간이 새벽이므로, 공항 픽업 서비스나 안전한 이동 수단을 미리 예약해두는 것이 좋습니다."

    ],

    food: { mustEat: [], street: [], shop: [] },

    logistics: { taxi: "747 공항버스", transport: "장거리 국제선 (약 9시간)" },

    activities: [

      { time: "11:00", type: "sightseeing", title: "성 요셉 대성당", desc: "캐나다 최대 규모의 성당으로, 거대한 돔 지붕이 인상적입니다. 기적의 치유사 안드레 수사를 기리는 곳으로, 많은 순례자가 찾는 곳입니다.", icon: MapPin },

      { time: "15:00", type: "transport", title: "몬트리올 공항으로 이동", desc: "시내에서 747번 버스를 타고 공항으로 이동합니다. 남미행 비행기는 짐 검사가 까다로울 수 있으니 여유 있게 도착하는 것이 좋습니다.", icon: Bus },

      { time: "18:00", type: "flight", title: "리마행 비행기 출발", desc: "약 9시간의 비행이 시작됩니다. 기내식을 든든히 챙겨 먹고, 남미 여행 가이드북을 읽으며 설레는 마음을 달래봅니다.", icon: Plane }

    ]

  },



  // --- PERU (3/8 ~ 3/14) ---

  {

    id: 6,

    date: "8일 (토)",

    city: "리마",

    country: "페루",

    countryProfile: {

      capital: "리마",

      currency: "PEN",

      visa: "무비자 90일",

      voltage: "220V (11자/돼지코)",

      timezone: "-14시간",

      tip: "10% 권장",

      priceLevel: "저렴 (한국 60%)"

    },

    weather: { temp: "20°C ~ 27°C", desc: "덥고 습한 여름 날씨!", wear: "반팔, 선글라스" },

    summary: "남미 미식의 수도, 리마 도착",

    intro: "미식의 도시 리마에 오신 걸 환영합니다! 해안 절벽 뷰와 세계 최고의 세비체를 즐겨보세요.",

    safety: { level: "주의", area: "미라플로레스 (안전)", budget: "2인 5~6만원" },

    dailyTips: [

      "리마 공항은 치안이 좋지 않기로 유명합니다. 호객꾼을 무시하고 공항 내부 카운터에서 'Taxi Green'을 이용하거나 'Airport Express' 버스를 타세요.",

      "환전은 공항보다 미라플로레스 시내의 환전소(Casa de Cambio)가 환율이 훨씬 좋습니다. 위조지폐 감별법을 미리 익혀두세요.",

      "페루의 식사량은 한국보다 많은 편입니다. 2명이서 메인 메뉴 2개를 시키면 남길 수 있으니 전채요리 1개, 메인 1개를 시켜 쉐어해보세요.",

      "미라플로레스 해변 산책로에서는 패러글라이딩을 즐기는 사람들을 볼 수 있습니다. 원한다면 즉석에서 체험도 가능합니다."

    ],

    food: {

      mustEat: [{ name: "푼토 아줄 (Punto Azul)", desc: "리마 세비체 1등 맛집. '세비체 푼토 아줄' 강추!", details: { info: "리마에서 가장 유명한 세비체 전문점 중 하나입니다. 현지인과 관광객 모두에게 사랑받습니다.", price: "55솔 (약 20,000원)", tips: ["점심시간(1시~3시)에는 대기가 기니 12시쯤 가세요.", "'Arroz con Mariscos'(해산물 밥)도 같이 시켜 드세요.", "세비체 국물(Leche de Tigre)은 남미의 정력제로 불립니다."] } }, { name: "알 토케 페즈", desc: "가성비 끝판왕 숨은 맛집. 세비체 콤보가 단돈 35솔!", details: { info: "작고 허름해 보이지만 맛은 미슐랭급인 '와리케(숨은 맛집)'입니다. 셰프 토시의 손맛이 일품입니다.", price: "35솔 (약 13,000원)", tips: ["오후 3시 반이면 문을 닫으니 점심에만 갈 수 있습니다.", "좌석이 몇 개 없어서 합석은 기본입니다.", "현금만 받는 경우가 많으니 현금을 준비하세요."] } }],

      street: [{ name: "피카로네스", desc: "호박 도넛에 달콤한 시럽 듬뿍! 길거리 간식으로 최고.", details: { info: "호박과 고구마 반죽을 튀겨 꿀 시럽(Chancaca)을 뿌려 먹는 페루식 도넛입니다.", price: "6솔 (약 2,200원)", tips: ["사랑의 공원 근처나 미라플로레스 케네디 공원에서 쉽게 볼 수 있습니다.", "갓 튀겨서 따뜻할 때 먹어야 제맛입니다.", "손에 끈적한 시럽이 묻으니 물티슈 필수!"] } }],

      shop: [{ name: "잉카콜라", desc: "노란색 뽕따 맛 탄산음료. 페루에선 물처럼 마셔요.", details: { info: "페루의 국민 음료수입니다. 코카콜라가 유일하게 이기지 못한 탄산음료로 유명합니다.", price: "3솔 (약 1,100원)", tips: ["기름진 페루 음식과 찰떡궁합입니다.", "제로 칼로리 버전도 있습니다.", "기념품으로 작은 페트병 하나 챙겨가세요."] } }]

    },

    logistics: { taxi: "공항 택시 (Green Taxi)", transport: "Airport Express Bus" },

    activities: [

      { time: "02:15", type: "flight", title: "리마 공항 도착 (치안 주의!)", desc: "새벽 도착입니다. 절대 밖에서 택시 잡지 마세요! 공항 안 'Taxi Green' 부스나 'Airport Express' 버스를 이용해 미라플로레스 숙소로 바로 이동하세요.", icon: MapPin },

      { time: "12:00", type: "rest", title: "느긋한 기상 & 환전", desc: "푹 자고 일어나 케네디 공원 환전소에서 달러를 솔(PEN)로 바꿉니다. 위조지폐 확인 필수!", icon: Wallet },

      { time: "13:30", type: "meal", title: "점심: 푼토 아줄 세비체", desc: "상큼 매콤한 세비체와 해산물 리조또! 한국인 입맛에도 딱 맞아요.", icon: Utensils },

      { time: "15:30", type: "sightseeing", title: "사랑의 공원 & 라르코마르", desc: "해안 절벽 산책로를 걷고, 절벽 위 쇼핑몰 라르코마르에서 태평양 뷰 커피 한 잔!", icon: Coffee }

    ]

  },

  {

    id: 7,

    date: "9일 (일)",

    city: "리마 → 쿠스코",

    country: "페루",

    weather: { temp: "6°C ~ 18°C", desc: "고산지대라 일교차 커요.", wear: "레이어드 (바람막이, 경량패딩)" },

    summary: "잉카의 심장, 해발 3,400m 쿠스코",

    intro: "고산병 주의! 공기가 얇아집니다. 천천히 움직이며 붉은 지붕이 아름다운 쿠스코에 적응하는 날입니다.",

    safety: { level: "주의(고산병)", area: "아르마스 광장", budget: "2인 4~5만원" },

    dailyTips: [

      "쿠스코 공항에 도착하면 바로 코카 잎을 씹거나 코카 차를 마시세요. 고산 증세 완화에 도움이 됩니다.",

      "첫날은 샤워를 피하고, 알코올 섭취를 자제하며, 무리하게 걷지 않는 것이 중요합니다. 천천히 호흡하세요.",

      "숙소는 아르마스 광장 근처가 편리하지만, 오르막길이 없는 평지 쪽으로 잡는 것이 체력 소모를 줄이는 팁입니다.",

      "12각돌은 잉카 로카 궁전의 벽 일부입니다. 종이 한 장도 들어가지 않는 정교함에 놀라실 거예요."

    ],

    food: {

      mustEat: [{ name: "코카차", desc: "고산병 완화에 좋은 차. 호텔 로비에서 수시로 마시세요.", details: { info: "코카 잎을 우려낸 차로, 페루 고산지대에서 물처럼 마시는 음료입니다.", price: "무료 또는 5솔", tips: ["카페인이 약간 있으니 너무 늦은 밤에는 피하세요.", "잎을 직접 씹을 때는 쓴맛이 날 수 있습니다.", "고산병 약과 함께 복용해도 괜찮습니다."] } }],

      street: [{ name: "안티쿠초", desc: "소 심장 꼬치구이. 쫄깃하고 맛있어요!", details: { info: "잉카 시대부터 먹어온 전통 요리입니다. 양념된 소 염통을 숯불에 구워 감자와 함께 냅니다.", price: "10솔 (약 3,700원)", tips: ["저녁 시간에 길거리 포장마차에서 연기를 피우며 팝니다.", "매콤한 아히(Aji) 소스를 발라 드세요.", "처음엔 거부감이 들 수 있지만 맛은 소고기와 비슷합니다."] } }],

      shop: [{ name: "소로치필", desc: "페루 약국 필수템 고산병 약. 도착하자마자 사두세요.", details: { info: "페루에서 가장 유명한 고산병 예방 및 치료제입니다. 두통과 메스꺼움을 완화해줍니다.", price: "캡슐당 약 3~5솔", tips: ["쿠스코 공항이나 시내 약국(Inkafarma 등) 어디서나 살 수 있습니다.", "증상이 심해지기 전에 미리 드시는 것이 좋습니다.", "물을 많이 마시는 것도 중요합니다."] } }]

    },

    logistics: { taxi: "공항-시내 20솔", transport: "LATAM 항공" },

    activities: [

      { time: "08:00", type: "flight", title: "쿠스코행 비행기", desc: "1시간 30분 비행. 창가 자리에서 안데스 산맥을 내려다보세요. (결항 대비 LATAM 추천)", icon: Plane },

      { time: "10:30", type: "rest", title: "숙소 도착 & 절대 휴식", desc: "도착해서 바로 눕기! 샤워 금지, 음주 금지, 뛰기 금지. 고산 적응이 최우선입니다.", icon: Info },

      { time: "16:00", type: "sightseeing", title: "12각돌 & 시내 산책", desc: "컨디션이 괜찮다면 아주 살살 걸어서 12각돌을 구경하세요. 잉카의 돌 다루는 기술은 정말 신기해요.", icon: Camera }

    ]

  },

  {

    id: 8,

    date: "10일 (월)",

    city: "쿠스코 (성스러운 계곡)",

    country: "페루",

    weather: { temp: "8°C ~ 20°C", desc: "햇살은 따뜻, 그늘은 서늘.", wear: "입고 벗기 편한 옷" },

    summary: "잉카 유적 찾아 성스러운 계곡으로",

    intro: "마추픽추 가는 길, '파비앙 투어'를 이용해 거대한 잉카 유적들을 둘러봅니다. 계단식 경작지와 염전이 장관입니다.",

    safety: { level: "안전", area: "아구아스 칼리엔테스", budget: "2인 6~8만원" },

    dailyTips: [

      "성스러운 계곡 투어는 고도가 높은 곳(친제로)과 낮은 곳(오얀타이탐보)을 오가므로 컨디션 조절에 유의하세요.",

      "살리네라스 염전 입장료(10솔)는 투어비에 포함되지 않는 경우가 많으니 현금을 따로 준비하세요.",

      "오얀타이탐보에서 기차를 탈 때 큰 캐리어는 반입이 제한될 수 있습니다. 쿠스코 숙소에 맡기고 1박 2일 짐만 배낭에 챙기세요.",

      "파비앙 투어 예약 시 미리 한국어 설명 자료를 요청하면 유적지 이해에 큰 도움이 됩니다."

    ],

    food: {

      mustEat: [{ name: "우루밤바 뷔페", desc: "투어 중간에 들르는 현지식 뷔페. 다양한 페루 음식을 맛볼 수 있어요.", details: { info: "성스러운 계곡 투어 중 점심 식사로 들르는 뷔페입니다. 알파카 고기 요리도 맛볼 수 있습니다.", price: "투어비 포함 또는 약 40솔", tips: ["음료값은 별도인 경우가 많습니다.", "세비체나 로모 살타도 등 다양한 메뉴를 조금씩 맛보세요.", "화장실이 깨끗하니 식사 후 꼭 이용하세요."] } }],

      street: [{ name: "초클로 (Choclo)", desc: "알갱이가 엄~청 큰 옥수수에 치즈 한 조각! 고소하고 짭짤해요.", details: { info: "페루 안데스 지역의 자이언트 옥수수입니다. 삶은 옥수수에 짭짤한 치즈 한 조각을 곁들여 줍니다.", price: "5솔 (약 1,800원)", tips: ["알갱이가 커서 하나만 먹어도 배부릅니다.", "매콤한 소스(Uchucuta)를 달라고 해서 찍어 드세요.", "길거리 아주머니들이 파는 게 제일 맛있습니다."] } }],

      shop: [{ name: "물 & 간식", desc: "마추픽추 안에는 매점이 없어요. 미리 사가야 합니다.", details: { info: "내일 마추픽추 등반을 위한 비상식량입니다. 초콜릿, 에너지바, 물을 준비하세요.", price: "물 3솔, 초콜릿 5솔", tips: ["마추픽추 입구 자판기는 엄청 비쌉니다.", "아구아스 칼리엔테스 마을 슈퍼에서 미리 사두세요.", "쓰레기는 반드시 다시 가져와야 합니다."] } }]

    },

    logistics: { taxi: "-", transport: "파비앙 투어 (약 $30) + 잉카레일" },

    activities: [

      { time: "08:00", type: "sightseeing", title: "성스러운 계곡 투어 (파비앙)", desc: "파비앙 여행사의 성스러운 계곡 투어에 참여합니다. 친제로, 모라이, 살리네라스 염전, 오얀타이탐보까지 알차게 둘러보는 코스입니다. 가격은 약 $30 (입장료 별도) 입니다.", icon: Bus },

      { time: "16:36", type: "transport", title: "마추픽추행 기차", desc: "오얀타이탐보 역에서 투어 종료 후 바로 기차 탑승! 천장 창문으로 풍경을 보며 마추픽추 마을(아구아스 칼리엔테스)로 이동합니다.", icon: Train },

      { time: "18:30", type: "info", title: "셔틀버스 표 예매", desc: "내일 새벽에 탈 셔틀버스 표를 마을 매표소에서 미리 사둬야 아침에 덜 기다립니다. 여권 꼭 챙기세요!", icon: Info }

    ]

  },

  {

    id: 9,

    date: "11일 (화)",

    city: "마추픽추 → 쿠스코",

    country: "페루",

    weather: { temp: "10°C ~ 22°C", desc: "습하고 더워요. (샌드플라이 조심)", wear: "반팔, 모자, 기피제" },

    summary: "잃어버린 공중도시, 마추픽추",

    intro: "드디어 꿈에 그리던 마추픽추! 안개 걷힌 잉카의 도시를 만나는 감동적인 순간입니다.",

    safety: { level: "안전", area: "쿠스코 복귀", budget: "-" },

    dailyTips: [

      "마추픽추 입장권(서킷 2)은 3개월 전에 매진되니 한국에서 미리 예약해야 합니다.",

      "샌드플라이(흡혈 파리)가 많으니 긴바지를 입거나 기피제를 꼼꼼히 바르세요. 물리면 엄청 가렵습니다.",

      "유적지 내에는 화장실이 없습니다. 입장 전에 반드시 입구 화장실(유료)을 이용하세요.",

      "아구아스 칼리엔테스 마을 물가는 비싼 편입니다. 기념품은 쿠스코에서 사는 것이 더 저렴합니다."

    ],

    food: {

      mustEat: [{ name: "알파카 스테이크", desc: "등반 후엔 고기! 부드럽고 담백한 알파카 고기 드셔보세요.", details: { info: "소고기와 비슷하지만 지방이 적고 담백한 맛이 특징인 페루 고산지대 요리입니다.", price: "60~80솔 (약 2~3만원)", tips: ["미디엄 레어 굽기를 추천합니다.", "냄새가 거의 나지 않아 누구나 즐길 수 있습니다.", "'Indio Feliz' 레스토랑이 유명합니다."] } }],

      street: [{ name: "엠파난다", desc: "하산하고 먹는 따끈한 고기 파이는 꿀맛입니다.", details: { info: "페루식 고기 만두입니다. 닭고기나 소고기 속이 꽉 차 있습니다.", price: "5~8솔 (약 2~3천원)", tips: ["기차역 근처 베이커리에서 갓 구운 것을 사 드세요.", "레몬즙을 뿌려 먹으면 더 맛있습니다.", "간식으로 하나만 먹어도 든든합니다."] } }],

      shop: [{ name: "여권 스탬프", desc: "입구에서 마추픽추 기념 도장을 쾅! 찍을 수 있어요. (무료)", details: { info: "마추픽추 방문 기념 스탬프입니다. 여권 사증란에 찍을 수 있습니다.", price: "무료", tips: ["나가는 길에 스탬프 찍는 곳이 있습니다.", "여권 훼손이 걱정된다면 별도 종이에 찍으세요.", "잉크가 잘 마르도록 호호 불어주세요."] } }]

    },

    logistics: { taxi: "콜렉티보 밴", transport: "셔틀+기차+밴" },

    activities: [

      { time: "05:30", type: "transport", title: "오픈런 셔틀버스", desc: "새벽 4시 반부터 줄 서야 첫차 탑승 가능! 일출을 보려면 서두르세요.", icon: Bus },

      { time: "06:30", type: "sightseeing", title: "마추픽추 관람 (서킷 2)", desc: "'엽서 뷰'를 보려면 서킷 2 예약 필수! (3개월 전 매진). 웅장한 유적을 천천히 둘러보세요.", icon: Globe },

      { time: "14:30", type: "transport", title: "쿠스코 복귀", desc: "기차 타고 오얀타이탐보로 나와서, 밴(콜렉티보) 타고 쿠스코로 돌아옵니다. 꽤 기니까 푹 주무세요.", icon: Train }

    ]

  },

  {

    id: 10,

    date: "12일 (수)",

    city: "쿠스코",

    country: "페루",

    weather: { temp: "6°C ~ 18°C", desc: "쾌청하고 선선해요.", wear: "활동복" },

    summary: "쿠스코에서의 여유로운 휴식",

    intro: "고된 일정 뒤 꿀맛 휴식! 늦잠 자고 일어나 맛집 탐방하고 마사지 받으며 힐링하세요.",

    safety: { level: "안전", area: "쿠스코 시내", budget: "2인 4만원" },

    dailyTips: [

      "쿠스코 아르마스 광장 2층 카페(Starbucks 등) 창가 자리에 앉아 광장 뷰를 즐겨보세요.",

      "12각돌 근처에서는 잉카 전사 복장을 한 사람들과 사진을 찍을 수 있습니다(팁 요구함).",

      "산 페드로 시장에서 과일 주스를 마실 때는 'Yapa(덤)'를 외치면 조금 더 줍니다.",

      "저녁에는 아르마스 광장의 야경이 매우 아름답습니다. 치안도 비교적 안전하니 산책을 즐기세요."

    ],

    food: {

      mustEat: [{ name: "모레나 (Morena)", desc: "핫플 맛집. '로모 살타도'랑 퀴노아 리조또가 예술입니다. 저녁 예약 필수!", details: { info: "쿠스코에서 가장 세련되고 인기 있는 모던 페루비안 레스토랑입니다.", price: "65솔 (약 24,000원)", tips: ["인테리어가 예뻐서 사진이 잘 나옵니다.", "칵테일 메뉴도 훌륭합니다.", "예약 없이 가면 웨이팅이 깁니다."] } }, { name: "우추 (Uchu)", desc: "돌판에 구워 먹는 알파카 스테이크 맛집.", details: { info: "뜨거운 화산석에 직접 고기를 구워 먹는 스테이크 전문점입니다.", price: "70솔 (약 26,000원)", tips: ["알파카, 소고기, 양고기 콤보 메뉴를 추천합니다.", "고구마 튀김과 샐러드가 사이드로 나옵니다.", "옷에 냄새가 밸 수 있으니 주의하세요."] } }],

      street: [{ name: "츄러스", desc: "광장 근처 갓 튀긴 츄러스.", details: { info: "설탕과 시나몬 가루를 뿌린 바삭한 츄러스입니다. 안에 초코나 카라멜(Manjar)이 들어있기도 합니다.", price: "3솔 (약 1,100원)", tips: ["줄 서서 먹는 작은 가게들이 맛있습니다.", "따뜻할 때 먹어야 바삭합니다.", "당 충전하기 딱 좋은 간식입니다."] } }],

      shop: [{ name: "라마 인형", desc: "진짜 알파카 털 인형은 촉감이 달라요. 선물용 강추!", details: { info: "베이비 알파카 털로 만든 인형은 믿을 수 없을 정도로 부드럽습니다.", price: "20~40솔 (크기별 상이)", tips: ["12각돌 근처 골목 상점에서 흥정해서 사세요.", "털이 숭숭 빠지는 건 가짜일 확률이 높습니다.", "모자 쓴 라마, 짐 멘 라마 등 디자인이 다양합니다."] } }]

    },

    logistics: { taxi: "-", transport: "도보" },

    activities: [

      { time: "10:00", type: "rest", title: "늦잠 & 브런치", desc: "알람 끄고 푹 잔 뒤, 'Jack's Cafe'에서 푸짐한 브런치 즐기기.", icon: Coffee },

      { time: "14:00", type: "sightseeing", title: "산 페드로 시장", desc: "현지인 시장 구경! 싱싱한 과일 주스 한 잔 하고 저렴한 기념품 득템하세요.", icon: ShoppingBag },

      { time: "16:00", type: "rest", title: "마사지", desc: "트레킹으로 뭉친 다리 풀어주기. 광장 근처에 저렴한 샵 많아요.", icon: Moon }

    ]

  },

  {

    id: 11,

    date: "13일 (목)",

    city: "쿠스코",

    country: "페루",

    weather: { temp: "0°C ~ 15°C", desc: "산 위는 칼바람! 정말 추워요.", wear: "패딩, 털모자, 장갑, 핫팩" },

    summary: "무지개산 비니쿤카 정복",

    intro: "해발 5,000m의 도전! 숨은 차지만 눈앞에 펼쳐진 알록달록 무지개 산은 감동 그 자체입니다.",

    safety: { level: "주의", area: "고산 지대", budget: "2인 4만원" },

    dailyTips: [

      "비니쿤카는 해발 5,200m입니다. 고산병 약을 아침에 미리 먹고 출발하세요.",

      "걷기 힘들면 입구에서 말을 빌려 타세요(왕복 약 80-90솔). 체력을 아끼고 풍경을 즐길 수 있습니다.",

      "정상에는 바람이 매우 강하게 붑니다. 귀를 덮는 모자와 장갑은 필수입니다.",

      "화장실이 열악하고 유료(1~2솔)이니 잔돈과 휴지를 챙기세요."

    ],

    food: {

      mustEat: [{ name: "치차 (Chicha)", desc: "가스톤 아쿠리오 셰프 식당. 기니피그 튀김(쿠이)이나 양고기로 몸보신!", details: { info: "페루의 유명 셰프가 운영하는 파인 다이닝급 레스토랑입니다. 지역 식재료를 활용한 고급 요리를 선보입니다.", price: "메인 60~90솔 (2~3만원)", tips: ["'Cuy Chactado'(기니피그 튀김)를 도전해보기 좋은 곳입니다.", "디저트 메뉴도 훌륭합니다.", "인기 맛집이니 예약하는 것이 좋습니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "-", transport: "투어 밴" },

    activities: [

      { time: "04:00", type: "sightseeing", title: "비니쿤카 투어 출발", desc: "새벽같이 출발해 꼬불꼬불 산길을 달려갑니다. 멀미약 챙기세요.", icon: MapPin },

      { time: "08:00", type: "sightseeing", title: "비니쿤카 등반", desc: "해발 5,000m! 걷기 힘들면 말 타세요(강추). 정상 뷰는 정말 미쳤습니다.", icon: Camera },

      { time: "15:00", type: "rest", title: "복귀 및 휴식", desc: "돌아오면 녹초가 됩니다. 따뜻한 물로 씻고 푹 쉬세요.", icon: Moon }

    ]

  },

  {

    id: 12,

    date: "14일 (금)",

    city: "쿠스코 → 라파즈",

    country: "페루/볼리비아",

    weather: { temp: "버스 안", desc: "에어컨 추울 수 있어요.", wear: "편안한 긴 옷, 담요" },

    summary: "국경 넘어 볼리비아로 (야간버스)",

    intro: "안락한 '카마(Cama)' 버스 타고 자면서 이동합니다. 눈 뜨면 다른 나라, 볼리비아!",

    safety: { level: "주의", area: "터미널 소매치기", budget: "버스비 약 $40" },

    dailyTips: [

      "야간버스 탑승 전, 화장실을 미리 다녀오고 물과 간식을 챙기세요.",

      "버스 짐칸에 짐을 맡길 때 받는 수하물 표(Tag)를 잃어버리지 않도록 주의하세요.",

      "국경 통과 시 환전소에서 남은 페루 돈을 볼리비아 돈으로 바꿀 수 있습니다.",

      "Transzela 버스 Cama석은 160도까지 젖혀져서 꽤 편안합니다. 귀마개와 안대가 있으면 숙면에 도움 됩니다."

    ],

    food: {

      mustEat: [],

      street: [],

      shop: [{ name: "간식거리", desc: "버스에서 먹을 물과 과자 미리 사두세요.", details: { info: "장거리 이동 시 허기를 달래줄 비상식량입니다.", price: "10~20솔", tips: ["냄새가 심하지 않은 빵이나 과자를 추천합니다.", "물은 너무 많이 마시지 마세요(화장실 불편).", "터미널 매점보다 시내 슈퍼가 저렴합니다."] } }]

    },

    logistics: { taxi: "10솔", transport: "야간버스 (Transzela)" },

    activities: [

      { time: "11:00", type: "rest", title: "체크아웃 & 환전 준비", desc: "짐 맡기고 쉬다가 남은 페루 돈을 볼리비아 돈이나 달러로 바꾸세요.", icon: Wallet },

      { time: "21:30", type: "transport", title: "라파즈행 야간버스", desc: "'Transzela' 버스 Cama석(160도 리클라이닝) 추천! 누워서 편하게 갑니다. (Bolivia Hop은 비싸지만 국경 수속 도와줌)", icon: Bus }

    ]

  },



  // --- BOLIVIA (3/15 ~ 3/19) ---

  {

    id: 13,

    date: "15일 (토)",

    city: "라파즈",

    country: "볼리비아",

    countryProfile: {

      capital: "수크레 (행정: 라파즈)",

      currency: "BOB",

      visa: "도착비자($100) or 사전비자(무료)",

      voltage: "220V (11자/돼지코)",

      timezone: "-13시간",

      tip: "의무 아님",

      priceLevel: "매우 저렴 (한국 40%)"

    },

    weather: { temp: "5°C ~ 15°C", desc: "고산이라 쌀쌀해요.", wear: "따뜻한 옷" },

    summary: "구름 위의 도시, 라파즈",

    intro: "하늘과 맞닿은 도시 라파즈. 붉은 벽돌집들이 빽빽한 산비탈을 케이블카 타고 날아다녀 보세요.",

    safety: { level: "경고", area: "소포카치 (안전)", budget: "2인 3만원" },

    dailyTips: [

      "라파즈는 세계에서 가장 높은 수도입니다. 도착 직후에는 무리하지 말고 천천히 움직이세요.",

      "택시는 반드시 라디오 택시(콜택시)를 이용하거나 우버를 타세요. 길거리 택시는 위험할 수 있습니다.",

      "마녀시장은 흥미롭지만 소매치기가 많으니 가방을 앞으로 메세요.",

      "텔레페리코(케이블카)는 저렴하고 안전하며 전망도 좋은 최고의 교통수단입니다. 빨간 라인 추천!"

    ],

    food: {

      mustEat: [{ name: "살테냐 (Salteña)", desc: "육즙 팡팡 볼리비아 만두! 'Paceña La Salteña'가 유명해요. 오전에 품절 주의.", details: { info: "볼리비아의 대표적인 아침 식사 메뉴입니다. 겉은 바삭한 페이스트리, 속은 고기와 육즙으로 가득합니다.", price: "12볼 (약 2,400원)", tips: ["오후 1시 넘으면 문 닫는 곳이 많습니다.", "육즙이 뜨거우니 숟가락으로 조심해서 드세요.", "매운맛(Picante)이 한국인 입맛에 잘 맞습니다."] } }],

      street: [{ name: "생과일 오렌지주스", desc: "길거리에서 바로 짜주는 100% 주스. 저렴하고 신선해요.", details: { info: "즉석에서 오렌지를 착즙해주는 신선한 주스입니다.", price: "5~10볼 (약 1~2천원)", tips: ["길거리 리어카에서 흔히 볼 수 있습니다.", "설탕 없이 100% 과즙인지 확인하세요.", "비타민 충전에 최고입니다."] } }],

      shop: [{ name: "알파카 스웨터", desc: "마녀시장이 페루보다 훨씬 쌉니다. 흥정 필수!", details: { info: "라마, 알파카 털로 만든 니트, 판초, 모자 등입니다.", price: "50~100볼 (1~2만원)", tips: ["페루 쿠스코보다 디자인은 투박하지만 가격은 훨씬 저렴합니다.", "여러 개 사면 할인을 더 많이 해줍니다.", "마녀시장 안쪽 골목이 더 쌀 수 있습니다."] } }]

    },

    logistics: { taxi: "라디오 택시", transport: "텔레페리코" },

    activities: [

      { time: "12:00", type: "transport", title: "라파즈 도착 & 숙소", desc: "국경 넘어 라파즈 도착! 안전한 '라디오 택시' 타고 치안 좋은 소포카치 지역 숙소로 이동하세요.", icon: MapPin },

      { time: "15:00", type: "sightseeing", title: "미 텔레페리코 투어", desc: "지하철 대신 케이블카! 빨간 라인 타고 엘 알토 올라가면 라파즈 전경이 쫙 펼쳐집니다.", icon: Camera },

      { time: "17:00", type: "sightseeing", title: "마녀 시장 구경", desc: "주술 용품 파는 신기한 시장. 알파카 인형이나 니트 쇼핑하기 좋아요.", icon: ShoppingBag }

    ]

  },

  {

    id: 14,

    date: "16일 (일)",

    city: "라파즈 → 우유니",

    country: "볼리비아",

    weather: { temp: "3°C ~ 18°C", desc: "낮엔 뜨겁고 밤엔 추워요.", wear: "일교차 대비 옷차림" },

    summary: "버킷리스트 1위, 우유니 소금사막",

    intro: "드디어 우유니! 낮에는 하얀 소금 세상, 밤에는 쏟아지는 은하수를 만나는 날입니다.",

    safety: { level: "안전", area: "우유니 시내", budget: "2인 3만원" },

    dailyTips: [

      "우유니로 가는 항공편은 기상 악화로 지연/결항이 잦으니 여유를 가지세요.",

      "투어 예약 시 '스타라이트+선셋'과 '2박 3일 투어(아타카마 드랍)'를 함께 예약하면 할인을 요구해볼 수 있습니다.",

      "우유니 밤은 영하로 떨어질 만큼 춥습니다. 핫팩과 수면 양말을 꼭 챙기세요.",

      "고산병 증세가 있다면 약국에서 산소통을 구매하거나 호텔 리셉션에 도움을 요청하세요."

    ],

    food: {

      mustEat: [{ name: "미뉴트맨 피자", desc: "우유니 맛집 1등. 토니토 호텔 안. '스파이시 라마 피자' 강추!", details: { info: "우유니에서 가장 위생적이고 맛있는 피자집입니다. 미국인 주인이 운영합니다.", price: "라지 130볼 (약 26,000원)", tips: ["저녁 시간에 사람이 많으니 일찍 가세요.", "라마 고기 토핑이 의외로 냄새 안 나고 맛있습니다.", "와이파이가 잘 터지는 편입니다."] } }],

      street: [{ name: "살치파파", desc: "소시지+감자튀김. 간단하게 배 채우기 좋아요.", details: { info: "소시지(Salchicha)와 감자(Papa)의 합성어입니다. 마요네즈, 케첩 등을 뿌려 먹습니다.", price: "15~20볼 (약 3~4천원)", tips: ["투어 전후로 출출할 때 먹기 좋습니다.", "광장 주변 포장마차나 작은 식당에서 팝니다.", "갓 튀겨낸 감자가 맛있습니다."] } }],

      shop: [{ name: "물 4L & 현금", desc: "투어 때 마실 물과 국립공원 입장료(현금) 꼭 챙기세요!", details: { info: "2박 3일 사막 투어 생존 물품입니다. 사막 한가운데는 물가가 비쌉니다.", price: "입장료 150볼 + 비상금", tips: ["1인당 6리터 정도의 물이 필요합니다 (요리용 포함).", "국립공원 입장료는 볼리비아노 현금으로만 받습니다.", "화장실 이용료(2~5볼) 잔돈도 준비하세요."] } }]

    },

    logistics: { taxi: "-", transport: "경비행기 (BoA)" },

    activities: [

      { time: "08:00", type: "flight", title: "우유니행 비행기", desc: "버스는 10시간 비포장 도로 지옥... 비행기로 1시간 만에 편하게 가세요. (약 $130)", icon: Plane },

      { time: "10:00", type: "info", title: "투어 예약 (오아시스/브리사)", desc: "'선셋+스타라이트'랑 '2박3일 투어' 예약! 한국인 동행 구하면 사진 찍기 좋아요.", icon: Info },

      { time: "16:00", type: "sightseeing", title: "선셋 & 스타라이트", desc: "물 찬 사막의 반영 샷, 그리고 밤하늘 은하수와 인생 사진 남기기!", icon: Star }

    ]

  },

  {

    id: 15,

    date: "17일 (월)",

    city: "우유니 (투어 1일차)",

    country: "볼리비아",

    weather: { temp: "0°C ~ 20°C", desc: "자외선 엄청나요.", wear: "선글라스, 선크림 필수" },

    summary: "끝없는 하얀 세상, 2박 3일 투어 시작",

    intro: "오프로드 지프차 타고 소금사막 한가운데로! 세상에 우리만 있는 것 같은 기분을 느껴보세요.",

    safety: { level: "안전", area: "소금 호텔 (시설 열악)", budget: "투어비 포함" },

    dailyTips: [

      "소금사막의 자외선 반사율은 눈(Snow)보다 강합니다. 선글라스를 안 쓰면 눈이 멀 수도 있습니다.",

      "원근법 사진을 찍으려면 공룡 인형, 프링글스 통 등 소품을 미리 준비해가세요.",

      "소금 호텔은 난방이 안 되는 경우가 많습니다. 침낭을 꼭 빌리거나 챙겨가세요.",

      "투어 차량(랜드크루저)에는 보통 6명이 탑승합니다. 앞자리가 풍경 보기 제일 좋습니다."

    ],

    food: {

      mustEat: [{ name: "투어 점심", desc: "가이드가 차려주는 소금사막 피크닉! 꿀맛입니다.", details: { info: "트렁크에서 꺼내 차려주는 밥, 고기, 샐러드 등 뷔페식 점심입니다.", price: "투어비 포함", tips: ["바람이 많이 불 수 있으니 옷을 단단히 여미세요.", "남은 음식은 가이드가 챙기거나 버립니다.", "사막 한가운데서 먹는 밥맛은 최고입니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "-", transport: "랜드크루저" },

    activities: [

      { time: "10:30", type: "sightseeing", title: "기차 무덤", desc: "녹슨 기차들이 덩그러니. 황량한 느낌으로 화보 찍기 좋은 곳.", icon: Camera },

      { time: "12:00", type: "sightseeing", title: "소금사막 & 원근법 놀이", desc: "육각형 소금밭 위에서 공룡 인형으로 재미있는 원근법 사진 찍기! 선인장 가득한 물고기 섬도 구경해요.", icon: Camera },

      { time: "18:00", type: "rest", title: "소금 호텔 숙박", desc: "침대도 벽도 다 소금! 밤엔 추우니 침낭 꼭 덮고 주무세요.", icon: Moon }

    ]

  },

  {

    id: 16,

    date: "18일 (화)",

    city: "우유니 (투어 2일차)",

    country: "볼리비아",

    weather: { temp: "-5°C ~ 10°C", desc: "고산이라 춥고 바람 많이 불어요.", wear: "방풍 자켓, 털모자" },

    summary: "플라밍고와 붉은 호수",

    intro: "지구가 아닌 것 같은 풍경들. 해발 4,000m 고원에서 만나는 플라밍고와 붉은 호수는 경이롭습니다.",

    safety: { level: "안전", area: "국립공원 산장 (매우 추움)", budget: "투어비 포함" },

    dailyTips: [

      "해발 4,000m가 넘는 고원 지대라 고산병 증세가 올 수 있습니다. 물을 자주 마시고 천천히 움직이세요.",

      "국립공원 산장은 시설이 매우 열악합니다(전기 제한, 찬물 샤워). 마음의 준비를 하세요.",

      "붉은 호수(Laguna Colorada)는 바람이 엄청나게 붑니다. 모자가 날아가지 않게 조심하세요.",

      "밤에는 빛이 없어 별이 정말 잘 보입니다. 추워도 잠깐 나와서 하늘을 보세요."

    ],

    food: {

      mustEat: [{ name: "산장 저녁", desc: "따뜻한 수프와 파스타. 와인 한 잔 하며 추위 녹이기.", details: { info: "산장에서 제공하는 간단한 저녁 식사입니다. 보통 야채 수프와 스파게티가 나옵니다.", price: "투어비 포함", tips: ["투어 팀원들과 와인을 나눠 마시며 친해지는 시간입니다.", "음식이 식기 전에 빨리 드세요.", "따뜻한 차를 많이 마시는 게 좋습니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "-", transport: "랜드크루저" },

    activities: [

      { time: "09:00", type: "sightseeing", title: "고원 호수 & 플라밍고", desc: "에디온다 호수 등에서 야생 플라밍고 떼를 바로 코앞에서 볼 수 있어요.", icon: Camera },

      { time: "13:00", type: "sightseeing", title: "돌의 나무 & 사막", desc: "바람이 깎아 만든 기이한 바위. 자연의 조각품입니다.", icon: Star },

      { time: "15:00", type: "sightseeing", title: "붉은 호수 (Laguna Colorada)", desc: "핏빛처럼 붉은 호수와 하얀 섬, 파란 하늘의 조화! 입장료 150볼 현금 준비.", icon: MapPin },

      { time: "18:00", type: "rest", title: "다인실 산장 숙박", desc: "시설은 열악해요. 씻기 힘들고 춥지만 별은 쏟아집니다. 핫팩 필수!", icon: Moon }

    ]

  },

  {

    id: 17,

    date: "19일 (수)",

    city: "우유니 → 아타카마",

    country: "볼리비아/칠레",

    countryProfile: {

      capital: "산티아고",

      currency: "CLP",

      visa: "무비자 90일",

      voltage: "220V (얇은 3구)",

      timezone: "-12시간",

      tip: "10% 필수",

      priceLevel: "비쌈 (한국 비슷)"

    },

    weather: { temp: "5°C ~ 25°C", desc: "사막이라 일교차 극심.", wear: "반팔 + 외투" },

    summary: "국경 넘어 칠레 아타카마로",

    intro: "볼리비아 안녕! 국경 넘어 칠레의 아기자기한 사막 마을 아타카마로 갑니다. **농산물 반입 절대 금지!**",

    safety: { level: "안전", area: "아타카마 시내", budget: "2인 6만원" },

    dailyTips: [

      "칠레 국경(Hito Cajón)은 검역이 까다롭기로 유명합니다. 과일, 채소, 꿀 등은 절대 반입 금지입니다.",

      "아타카마는 물가가 비쌉니다(볼리비아의 2~3배). 환전은 볼리비아 국경보다 아타카마 시내가 조금 더 나을 수 있습니다.",

      "달의 계곡 투어는 해 질 녘 풍경이 압권입니다. 겉옷을 챙겨가세요. 해 지면 춥습니다.",

      "아타카마 마을은 작아서 걸어서 다닐 수 있습니다. 흙먼지가 많으니 마스크나 버프를 쓰면 좋아요."

    ],

    food: {

      mustEat: [{ name: "아도베 (Adobe)", desc: "분위기 깡패. 모닥불 피워놓고 즐기는 저녁. 좀 비쌈.", details: { info: "아타카마에서 가장 유명하고 분위기 좋은 레스토랑입니다. 중앙에 모닥불이 있습니다.", price: "메인 20,000페소 (약 3만원)", tips: ["라이브 공연을 할 때가 많습니다.", "스테이크나 피자가 맛있습니다.", "예약을 하거나 일찍 가는 게 좋습니다."] } }, { name: "솔 인티 (Sol Inti)", desc: "가성비 갑. 점심 '메뉴 델 디아' 드세요.", details: { info: "저렴하게 칠레 가정식을 맛볼 수 있는 곳입니다.", price: "메뉴델디아 9,000페소 (약 13,000원)", tips: ["전채, 메인, 디저트가 포함된 세트 메뉴입니다.", "점심시간에만 운영하는 메뉴입니다.", "현지인들도 많이 찾는 곳입니다."] } }],

      street: [{ name: "사막 아이스크림", desc: "차냐르 열매 맛 등 독특한 맛 도전!", details: { info: "사막에서 나는 토종 열매(Chañar, Rica-rica)로 만든 젤라또입니다.", price: "4,000페소 (약 6,000원)", tips: ["'Babalu' 아이스크림 가게가 유명합니다.", "새콤달콤한 맛이 독특합니다.", "더운 낮에 먹으면 더위가 싹 가십니다."] } }],

      shop: [{ name: "와인", desc: "슈퍼에서 칠레 와인 싸게 사서 드세요.", details: { info: "칠레는 와인이 물보다 쌀 때도 있습니다. 마트 와인 퀄리티도 훌륭합니다.", price: "5,000페소~ (약 7,000원~)", tips: ["'Casillero del Diablo' 같은 유명 브랜드도 저렴합니다.", "숙소에서 별 보며 와인 한잔하세요."] } }]

    },

    logistics: { taxi: "-", transport: "버스 환승" },

    activities: [

      { time: "05:00", type: "sightseeing", title: "간헐천 & 온천", desc: "부글부글 끓는 진흙! 해 뜨는거 보고 노천 온천도 즐겨요.", icon: Sun },

      { time: "09:00", type: "transport", title: "국경 이동 (검역 주의!)", desc: "칠레 입국 심사 빡셉니다. 과일, 채소, 꿀 절대 반입 금지. 벌금 물어요!", icon: AlertTriangle },

      { time: "13:00", type: "transport", title: "아타카마 도착", desc: "칠레 돈으로 환전하고 흙으로 지은 예쁜 마을 구경하며 휴식.", icon: MapPin },

      { time: "16:00", type: "sightseeing", title: "달의 계곡 투어", desc: "진짜 달 표면 같은 곳. 모래 언덕 위에서 보는 선셋이 예술입니다.", icon: Camera }

    ]

  },



  // --- CHILE (3/20 ~ 3/22) ---

  {

    id: 18,

    date: "20일 (목)",

    city: "아타카마",

    country: "칠레",

    weather: { temp: "8°C ~ 28°C", desc: "햇살 따가워요.", wear: "선글라스, 보습제" },

    summary: "별이 쏟아지는 사막의 휴식",

    intro: "투어 피로 풀기! 예쁜 마을 산책하고 밤에는 세계 최고의 별구경 하러 갑니다.",

    safety: { level: "안전", area: "아타카마 마을", budget: "2인 6만원" },

    dailyTips: [

      "아타카마는 건조함의 끝판왕입니다. 립밤, 핸드크림, 인공눈물을 수시로 사용하세요.",

      "마을 중심가(Caracoles)에 예쁜 공예품 가게가 많습니다. 라마 인형이나 칠레 전통 직물을 구경해보세요.",

      "별 보기 투어는 달이 밝은 날(보름달)에는 진행하지 않거나 별이 잘 안 보일 수 있으니 음력 날짜를 확인하세요.",

      "밤에는 기온이 급격히 떨어지니 별 투어 갈 때 패딩을 꼭 챙겨 입으세요."

    ],

    food: {

      mustEat: [{ name: "화덕 피자", desc: "아타카마엔 피자 맛집이 많아요. 얇은 도우 피자에 맥주 한 잔!", details: { info: "관광지라 피자 퀄리티가 상향 평준화되어 있습니다.", price: "12,000~15,000페소", tips: ["'Pizzeria El Charrúa'가 유명합니다.", "칠레 맥주 'Kunstmann'과 함께 드세요."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "-", transport: "도보" },

    activities: [

      { time: "10:00", type: "rest", title: "늦잠 & 브런치", desc: "알람 없이 푹 자고 일어나 예쁜 카페에서 여유 부리기.", icon: Coffee },

      { time: "14:00", type: "shopping", title: "공예품 구경", desc: "카라콜레스 거리 상점에서 라마 인형이나 칠레 기념품 구경.", icon: ShoppingBag },

      { time: "20:00", type: "sightseeing", title: "별 보기 투어", desc: "빛 공해 제로! 맨눈으로 은하수가 보이는 비현실적인 밤하늘.", icon: Moon }

    ]

  },

  {

    id: 19,

    date: "21일 (금)",

    city: "아타카마 → 산티아고",

    country: "칠레",

    weather: { temp: "12°C ~ 28°C", desc: "한국 가을 날씨.", wear: "가디건, 면바지" },

    summary: "칠레의 심장, 산티아고로",

    intro: "사막을 떠나 대도시 산티아고로! 안데스 산맥 뷰가 멋진 현대적인 도시입니다.",

    safety: { level: "주의", area: "프로비덴시아 (안전)", budget: "2인 5만원" },

    dailyTips: [

      "아타카마에서 칼라마 공항까지는 밴(Transvip)으로 1시간 반 정도 걸립니다. 미리 예약해두는 게 좋습니다.",

      "산티아고 공항에서 시내까지는 'Centropuerto'나 'Turbus' 공항버스를 타면 저렴하게 이동할 수 있습니다.",

      "산티아고 지하철(Metro)은 시설이 깨끗하고 편리합니다. 'Bip!' 카드를 구매해서 충전해 쓰세요.",

      "숙소는 치안이 좋은 '프로비덴시아(Providencia)'나 '라스 콘데스(Las Condes)' 지역을 강력 추천합니다."

    ],

    food: {

      mustEat: [{ name: "모테 콘 우에시요", desc: "복숭아+밀 알갱이 음료. 달달하고 시원해요.", details: { info: "칠레의 여름철 국민 음료입니다. 말린 복숭아를 설탕물에 졸여 밀과 함께 냅니다.", price: "1,500페소 (약 2,200원)", tips: ["산 크리스토발 언덕 정상에서 마시면 꿀맛입니다.", "숟가락으로 복숭아와 밀을 떠먹으세요."] } }],

      street: [{ name: "콤플레토", desc: "아보카도 듬뿍 칠레식 핫도그. 하나만 먹어도 배불러요.", details: { info: "토마토, 아보카도, 마요네즈가 듬뿍 올라간 핫도그입니다. 'Italiano' 스타일이 가장 인기입니다.", price: "2,500페소 (약 3,700원)", tips: ["'Domino' 같은 체인점이 위생적이고 맛있습니다.", "입에 묻지 않게 조심해서 드세요."] } }],

      shop: [{ name: "마누카 꿀", desc: "마트에서 저렴하게 득템하세요.", details: { info: "칠레 남부에서 생산되는 울모(Ulmo) 꿀은 마누카 꿀만큼 효능이 좋습니다.", price: "5,000페소~", tips: ["Jumbo 같은 대형 마트에서 쉽게 살 수 있습니다.", "선물용으로 가성비가 아주 좋습니다."] } }]

    },

    logistics: { taxi: "우버", transport: "비행기" },

    activities: [

      { time: "12:00", type: "transport", title: "카라마 공항 이동", desc: "미리 예약한 밴(Transvip) 타고 공항으로.", icon: Bus },

      { time: "15:00", type: "flight", title: "산티아고행 비행기", desc: "2시간 비행. 하늘에서 보는 안데스 설산 뷰가 끝내줍니다.", icon: Plane },

      { time: "18:00", type: "transport", title: "시내 이동", desc: "공항버스로 시내 진입 후 우버 환승. 숙소는 안전한 '프로비덴시아' 추천.", icon: MapPin }

    ]

  },

  {

    id: 20,

    date: "22일 (토)",

    city: "산티아고",

    country: "칠레",

    weather: { temp: "11°C ~ 27°C", desc: "맑음.", wear: "가벼운 옷" },

    summary: "산티아고 시티 투어 & 해산물",

    intro: "역사적인 구시가지와 뻥 뚫린 전망대, 그리고 싱싱한 해산물 먹방!",

    safety: { level: "주의", area: "아르마스 광장 (소매치기)", budget: "2인 5만원" },

    dailyTips: [

      "아르마스 광장 주변은 소매치기가 많으니 가방을 앞으로 메고 스마트폰 사용을 자제하세요.",

      "중앙시장은 호객 행위가 매우 심합니다. 가격을 확실히 물어보고 앉거나, 구경만 하고 식사는 다른 곳에서 하는 것도 방법입니다.",

      "산 크리스토발 언덕 푸니쿨라는 주말에 줄이 길 수 있습니다. 오전에 일찍 가는 것이 좋습니다.",

      "코스타네라 센터 전망대(Sky Costanera)는 남미에서 가장 높은 건물입니다. 일몰 시간에 맞춰 가면 야경까지 볼 수 있습니다."

    ],

    food: {

      mustEat: [{ name: "살바도르 코치나", desc: "직장인 찐맛집. 점심 코스 메뉴가 가성비 최고.", details: { info: "매일 메뉴가 바뀌는 현지인 맛집입니다. 예약하거나 일찍 가야 합니다.", price: "메뉴델디아 9,900페소 (약 1.5만원)", tips: ["가성비와 맛 모두 훌륭합니다.", "관광객보다 현지인이 훨씬 많습니다."] } }, { name: "중앙시장 해산물", desc: "'돈데 아우구스토'는 구경만 하고(비쌈), 식사는 주변 작은 가게 추천.", details: { info: "칠레의 싱싱한 해산물을 볼 수 있는 시장입니다.", price: "킹크랩 50,000페소~", tips: ["'Paila Marina'(해물탕)가 한국인 입맛에 맞습니다.", "바가지 조심하세요."] } }],

      street: [{ name: "소파이피야", desc: "호박 튀김 빵. 간식으로 딱.", details: { info: "호박을 넣어 반죽해 튀긴 빵입니다. 겨자 소스나 페브레(Peber) 소스를 발라 먹습니다.", price: "500페소 (약 700원)", tips: ["길거리 포장마차에서 갓 튀긴 걸 드세요.", "비 오는 날 칠레 사람들이 즐겨 먹는 간식입니다."] } }],

      shop: [{ name: "와인", desc: "코스타네라 센터 마트에서 와인 쟁이세요.", details: { info: "칠레 와인을 가장 싸게 사는 곳은 마트입니다.", price: "5,000페소~", tips: ["Jumbo 마트 와인 코너가 종류가 많습니다.", "한국 가격의 절반 이하입니다."] } }]

    },

    logistics: { taxi: "우버", transport: "지하철" },

    activities: [

      { time: "10:00", type: "sightseeing", title: "아르마스 광장", desc: "대성당 구경. 소매치기 조심하며 인증샷.", icon: MapPin },

      { time: "13:00", type: "meal", title: "중앙시장 해산물", desc: "왁자지껄한 시장에서 신선한 해산물 요리 즐기기.", icon: Utensils },

      { time: "15:00", type: "sightseeing", title: "산 크리스토발 언덕", desc: "푸니쿨라 타고 정상으로! 성모상과 시내 전경이 한눈에 보임.", icon: Camera },

      { time: "18:00", type: "shopping", title: "코스타네라 센터", desc: "남미 최고층 빌딩 쇼핑몰. 쇼핑하고 전망대도 가보세요.", icon: ShoppingBag }

    ]

  },



  // --- ARGENTINA (3/23 ~ 3/28) ---

  {

    id: 21,

    date: "23일 (일)",

    city: "산티아고 → 부에노스",

    country: "칠레/아르헨티나",

    countryProfile: {

      capital: "부에노스아이레스",

      currency: "ARS",

      visa: "무비자 90일",

      voltage: "220V (삼발이)",

      timezone: "-12시간",

      tip: "10% 정도",

      priceLevel: "매우 저렴 (블루달러 시)"

    },

    weather: { temp: "17°C ~ 26°C", desc: "완벽한 가을 날씨.", wear: "셔츠, 자켓" },

    summary: "남미의 파리, 부에노스아이레스",

    intro: "탱고의 도시 입성! 인플레이션 때문에 **'블루 달러' 환전**이 여행의 핵심입니다.",

    safety: { level: "주의", area: "팔레르모 (안전)", budget: "2인 4만원" },

    dailyTips: [

      "아르헨티나는 공식 환율과 암시장 환율(블루 달러) 차이가 2배입니다. 무조건 현찰(달러)을 가져와서 바꾸거나 웨스턴 유니온을 쓰세요.",

      "웨스턴 유니온은 아침 일찍 가야 돈이 있습니다. 오후에는 현금이 떨어져서 못 받을 수도 있습니다.",

      "돈다발을 들고 다니게 되니 안전한 가방을 준비하고, 길거리에서 돈을 세지 마세요.",

      "일요일에는 산 텔모 시장이 열리지만 소매치기가 많으니 소지품 관리에 각별히 유의하세요."

    ],

    food: {

      mustEat: [{ name: "돈 훌리오 (Don Julio)", desc: "세계 최고 스테이크. 저녁 예약 필수! 아니면 오픈 1시간 전 대기(샴페인 줌).", details: { info: "세계 50대 레스토랑에 선정된 스테이크 하우스입니다.", price: "스테이크 약 6~8만 페소 (약 5~7만원)", tips: ["예약 못 했으면 점심 10:30에 가서 대기 명단 올리세요.", "기다리는 동안 무료 엠파나다와 와인을 줍니다.", "법카 찬스 쓰는 기분을 낼 수 있습니다."] } }, { name: "라 카브레라", desc: "돈 훌리오 대안. 해피아워(6:30~8:00) 40% 할인!", details: { info: "사이드 디쉬가 무료로 많이 나오는 것으로 유명한 맛집입니다.", price: "스테이크 약 5~7만 페소", tips: ["해피아워 할인을 받으면 가성비가 폭발합니다.", "예약하고 가는 것이 좋습니다."] } }],

      street: [{ name: "초리판", desc: "소시지 빵. 아르헨티나 국민 간식.", details: { info: "구운 초리소 소시지를 빵에 끼워 치미추리 소스를 뿌려 먹습니다.", price: "3,000페소 (약 2,500원)", tips: ["길거리 푸드트럭이나 고기집 에피타이저로 팝니다.", "치미추리 소스를 듬뿍 뿌려야 맛있습니다."] } }],

      shop: [{ name: "가죽", desc: "질 좋은 가죽 제품이 정말 쌉니다.", details: { info: "아르헨티나는 소가 많아서 가죽 제품 품질이 좋고 저렴합니다.", price: "자켓 15~20만원 선", tips: ["무리요 거리에 가죽 공장 직영점들이 모여 있습니다.", "현금으로 사면 더 깎아줍니다."] } }]

    },

    logistics: { taxi: "우버", transport: "비행기" },

    activities: [

      { time: "09:00", type: "flight", title: "부에노스행 비행기", desc: "2시간 비행. 시내 가까운 AEP 공항으로 가는 게 좋아요.", icon: Plane },

      { time: "13:00", type: "info", title: "필수: 암환율 환전", desc: "웨스턴 유니온이나 암환전소에서 환전! 공식 환율보다 2배 이득입니다. (현금 다발 주의)", icon: Wallet },

      { time: "19:00", type: "meal", title: "인생 스테이크 (돈 훌리오)", desc: "한국 삼겹살 가격으로 최고급 스테이크와 와인을! 입에서 살살 녹습니다.", icon: Utensils }

    ]

  },

  {

    id: 22,

    date: "24일 (월)",

    city: "부에노스아이레스",

    country: "아르헨티나",

    weather: { temp: "16°C ~ 25°C", desc: "걷기 좋아요.", wear: "가디건" },

    summary: "세상에서 가장 아름다운 서점",

    intro: "오페라 극장이 서점이 되었다고? 낭만적인 도시를 걸어봅니다.",

    safety: { level: "주의", area: "오벨리스크 (소매치기)", budget: "-" },

    dailyTips: [

      "오벨리스크 주변은 소매치기가 정말 많습니다. 사진 찍을 때 주변을 경계하세요.",

      "엘 아테네오 서점 안쪽 카페는 자리 잡기가 힘듭니다. 사진만 찍고 커피는 밖에서 마시는 것도 방법입니다.",

      "지하철(Subte)은 저렴하고 편리하지만 출퇴근 시간에는 매우 붐빕니다.",

      "피자 맛집 게린(Guerrin)은 선불로 계산하고 영수증을 직원에게 줘야 피자를 줍니다."

    ],

    food: {

      mustEat: [{ name: "밀라네사", desc: "아르헨티나식 비프까스. 얇고 넓어요.", details: { info: "얇은 소고기에 빵가루를 입혀 튀긴 슈니첼 같은 요리입니다.", price: "8,000페소 (약 7,000원)", tips: ["토마토 소스와 치즈를 올린 'Napolitana'가 가장 인기입니다.", "양이 많으니 하나 시켜서 나눠 드세요."] } }],

      street: [{ name: "엠파난다", desc: "고기 만두. 간식으로 딱.", details: { info: "오븐에 굽거나 튀긴 남미식 만두입니다.", price: "1,000페소 (약 900원)", tips: ["고기(Carne), 햄치즈(Jamon y Queso) 맛이 무난합니다.", "간식으로 한두 개 사 먹기 좋습니다."] } }],

      shop: [{ name: "마테차 세트", desc: "기념품으로 인기.", details: { info: "마테 컵(Mate)과 빨대(Bombilla) 세트입니다.", price: "10,000페소~", tips: ["디자인이 정말 다양하니 여러 군데 둘러보고 사세요.", "마트에서 마테차 잎도 같이 사세요."] } }]

    },

    logistics: { taxi: "우버", transport: "지하철" },

    activities: [

      { time: "10:00", type: "sightseeing", title: "오벨리스크 & 7월 9일 거리", desc: "세계에서 제일 넓은 도로와 하얀 오벨리스크. 인증샷 필수.", icon: MapPin },

      { time: "12:00", type: "sightseeing", title: "엘 아테네오 서점", desc: "세계에서 가장 아름다운 서점. 무대 위 카페에서 커피 한 잔 하세요.", icon: Coffee },

      { time: "20:00", type: "meal", title: "피자 맛집 (Pizzeria Guerrin)", desc: "치즈 폭포 피자! 현지인들처럼 서서 한 조각 먹어보세요.", icon: Utensils }

    ]

  },

  {

    id: 23,

    date: "25일 (화)",

    city: "부에노스아이레스",

    country: "아르헨티나",

    weather: { temp: "15°C ~ 24°C", desc: "선선함.", wear: "가디건" },

    summary: "탱고의 정열과 항구의 낭만",

    intro: "알록달록한 라 보카 지구와 세련된 항구 푸에르토 마데로를 둘러봅니다.",

    safety: { level: "주의", area: "라 보카 (메인 거리만!)", budget: "-" },

    dailyTips: [

      "라 보카 지구(Caminito)는 관광객이 있는 메인 거리만 안전합니다. 절대 골목 안쪽으로 들어가지 마세요.",

      "탱고 공연은 식사가 포함된 디너쇼와 쇼만 보는 옵션이 있습니다. 식사는 평범한 경우가 많으니 쇼만 보는 것도 괜찮습니다.",

      "푸에르토 마데로는 부에노스아이레스에서 가장 치안이 좋은 부촌입니다. 밤 산책하기도 좋습니다.",

      "우버가 잘 잡히지 않을 땐 'Cabify' 앱을 이용해 보세요."

    ],

    food: {

      mustEat: [{ name: "아사도 (바베큐)", desc: "숯불에 구운 고기 파티.", details: { info: "아르헨티나식 모듬 바비큐입니다. 갈비, 소시지, 곱창 등 다양한 부위가 나옵니다.", price: "무한리필 약 25,000페소", tips: ["'Siga la Vaca' 같은 뷔페식 식당 가성비가 좋습니다.", "치미추리 소스와 함께 드세요."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "우버", transport: "택시" },

    activities: [

      { time: "10:00", type: "sightseeing", title: "라 보카 지구", desc: "탱고의 발상지. 알록달록한 집들이 예뻐요. (치안 안 좋으니 큰길로만 다니세요!)", icon: Music },

      { time: "15:00", type: "sightseeing", title: "푸에르토 마데로", desc: "세련된 항구 도시 느낌. 여인의 다리도 보고 산책하기 좋아요.", icon: Anchor },

      { time: "20:00", type: "sightseeing", title: "탱고 디너쇼", desc: "아르헨티나 왔으면 탱고는 봐야죠! 눈앞에서 펼쳐지는 정열적인 춤.", icon: Star }

    ]

  },

  {

    id: 24,

    date: "26일 (수)",

    city: "부에노스아이레스",

    country: "아르헨티나",

    weather: { temp: "16°C ~ 26°C", desc: "쾌적함.", wear: "편한 옷" },

    summary: "힙한 팔레르모에서 힐링",

    intro: "여행자들의 핫플 팔레르모 소호! 예쁜 카페와 편집샵 구경하며 쉬어가는 날입니다.",

    safety: { level: "안전", area: "팔레르모", budget: "-" },

    dailyTips: [

      "팔레르모 소호는 서울의 성수동이나 가로수길 같은 분위기입니다. 예쁜 카페와 샵이 많습니다.",

      "장미 공원(Rosedal)은 산책하기 정말 좋습니다. 여권을 맡기면 무료로 자전거를 빌릴 수도 있습니다(확인 필요).",

      "아르헨티나 젤라또는 이탈리아만큼 맛있습니다. 피스타치오나 초콜릿 맛을 꼭 드셔보세요.",

      "저녁 8시 이후에 저녁 식사를 하는 것이 아르헨티나 문화입니다. 너무 일찍 가면 식당이 텅 비어있을 수 있습니다."

    ],

    food: {

      mustEat: [{ name: "브런치", desc: "분위기 깡패 카페가 많아요.", details: { info: "팔레르모에는 감각적인 브런치 카페가 많습니다.", price: "10,000~15,000페소", tips: ["야외 테라스 자리에 앉아 여유를 즐기세요.", "아보카도 토스트나 에그 베네딕트가 맛있습니다."] } }],

      street: [{ name: "젤라또 (Rapanui)", desc: "이탈리아 이민자가 많아 젤라또가 수준급!", details: { info: "아르헨티나 최고의 젤라또 체인점입니다. 초콜릿 종류가 특히 유명합니다.", price: "3,000페소 (약 2,500원)", tips: ["'Franui'(초콜릿 입힌 라즈베리)도 꼭 사 드세요.", "번호표를 뽑고 기다려야 할 정도로 인기가 많습니다."] } }],

      shop: [{ name: "디자이너 의류", desc: "독특한 옷 구경.", details: { info: "개성 있는 로컬 디자이너 브랜드들이 많습니다.", price: "다양함", tips: ["한국에 없는 독특한 디자인을 찾아보세요.", "텍스 리펀이 가능한지 확인하세요."] } }]

    },

    logistics: { taxi: "-", transport: "도보" },

    activities: [

      { time: "11:00", type: "rest", title: "여유로운 브런치", desc: "느긋하게 일어나 테라스 카페에서 브런치 즐기기.", icon: Coffee },

      { time: "14:00", type: "sightseeing", title: "장미 공원 산책", desc: "도심 속 거대한 숲. 자전거 타거나 피크닉 하기 좋아요.", icon: Sun },

      { time: "20:00", type: "meal", title: "현지 펍 맥주", desc: "저녁엔 힙한 펍에서 수제 맥주 한 잔!", icon: Utensils }

    ]

  },

  {

    id: 25,

    date: "27일 (목)",

    city: "부에노스아이레스",

    country: "아르헨티나",

    weather: { temp: "17°C ~ 25°C", desc: "쇼핑하기 좋음.", wear: "가벼운 외투" },

    summary: "마지막 쇼핑과 아쉬움",

    intro: "떠나기 전 가죽 제품이나 와인 쇼핑! 고풍스러운 카페에서 마지막 추억을 남기세요.",

    safety: { level: "안전", area: "무리요 거리", budget: "-" },

    dailyTips: [

      "무리요 가죽 거리는 현금(달러 또는 페소)으로 결제하면 할인을 많이 해줍니다.",

      "카페 토르토니는 줄이 길 수 있습니다. 시간이 없다면 밖에서 사진만 찍어도 멋집니다.",

      "내일 이과수로 이동하니 짐을 미리 정리해두세요. 국내선이라도 액체류 규정을 확인하세요.",

      "마지막 밤, 남은 페소를 털어버리기 위해 마트에서 와인이나 초콜릿(Havanna Alfajores)을 사세요."

    ],

    food: {

      mustEat: [{ name: "말벡 와인", desc: "저렴하고 맛있는 와인 실컷 드세요.", details: { info: "아르헨티나 대표 와인 품종입니다.", price: "마트 5,000페소~", tips: ["식당에서도 와인 가격이 매우 저렴합니다.", "스테이크와 찰떡궁합입니다."] } }],

      street: [],

      shop: [{ name: "가죽 자켓", desc: "무리요 거리에서 질 좋은 가죽 득템!", details: { info: "질 좋은 소가죽 자켓을 한국의 1/3 가격에 살 수 있습니다.", price: "약 15~20만원", tips: ["여러 가게를 둘러보고 흥정하세요.", "디자인을 고르면 몸에 맞게 수선도 해줍니다."] } }]

    },

    logistics: { taxi: "우버", transport: "-" },

    activities: [

      { time: "11:00", type: "shopping", title: "가죽 거리 쇼핑", desc: "비샤 크레스포 지역 무리요 거리. 가죽 자켓, 가방이 한국보다 훨씬 싸요.", icon: ShoppingBag },

      { time: "15:00", type: "rest", title: "카페 토르토니", desc: "가장 오래된 카페. 츄러스랑 초콜릿 라떼 드세요. 분위기 최고.", icon: Coffee },

      { time: "20:00", type: "meal", title: "마지막 아사도", desc: "떠나기 전 마지막으로 고기 파티! 아쉬움 없이 드세요.", icon: Utensils }

    ]

  },

  {

    id: 26,

    date: "28일 (금)",

    city: "부에노스 → 이과수",

    country: "아르헨티나",

    weather: { temp: "20°C ~ 30°C", desc: "덥고 습해요. 모기 조심!", wear: "반팔, 반바지" },

    summary: "대자연, 이과수 폭포로",

    intro: "도시를 떠나 정글로! 브라질 국경에 있는 거대한 이과수 폭포를 만나러 갑니다.",

    safety: { level: "안전", area: "푸에르토 이과수", budget: "2인 5만원" },

    dailyTips: [

      "이과수 공항에서 숙소까지는 'Four Tourist' 같은 공항 셔틀 밴을 이용하면 편리합니다.",

      "푸에르토 이과수 마을은 작고 안전해서 걸어 다니기 좋습니다.",

      "세 국경 지점은 해 질 녘에 가면 조명이 켜져서 더 예쁩니다.",

      "모기가 많으니 기피제를 꼭 챙기세요."

    ],

    food: {

      mustEat: [{ name: "라 루에다 1975", desc: "이과수 최고 맛집. 강 생선 요리와 스테이크가 일품.", details: { info: "현지인과 관광객 모두에게 사랑받는 전통 있는 레스토랑입니다.", price: "메인 15,000~20,000페소", tips: ["'Surubi'(메기과 생선) 요리가 부드럽고 맛있습니다.", "양이 푸짐합니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "공항 밴", transport: "국내선 비행기" },

    activities: [

      { time: "09:00", type: "flight", title: "이과수행 비행기", desc: "2시간 비행. 정글 한가운데 공항에 내립니다.", icon: Plane },

      { time: "13:00", type: "transport", title: "숙소 이동 & 마을 구경", desc: "공항 셔틀 타고 숙소로. 작고 조용한 마을이에요.", icon: MapPin },

      { time: "16:00", type: "sightseeing", title: "세 국경 지점", desc: "아르헨, 브라질, 파라과이 세 나라가 만나는 곳! 전망대에서 사진 찰칵.", icon: Camera }

    ]

  },

  {

    id: 27,

    date: "29일 (토)",

    city: "이과수 (아르헨티나)",

    country: "아르헨티나",

    weather: { temp: "21°C ~ 31°C", desc: "물보라에 젖을 수 있어요.", wear: "잘 마르는 옷, 우비" },

    summary: "악마의 목구멍을 마주하다",

    intro: "이과수의 하이라이트! 엄청난 굉음의 '악마의 목구멍'과 폭포 샤워 보트 투어!",

    safety: { level: "안전", area: "국립공원", budget: "입장료 4.5만 페소" },

    dailyTips: [

      "국립공원 입장료는 아르헨티나 페소 현금으로만 받거나 카드가 잘 안 될 수 있으니 현금을 챙기세요.",

      "보트 투어를 하면 속옷까지 다 젖습니다. 여벌 옷과 수건, 방수팩을 반드시 챙겨가세요.",

      "악마의 목구멍으로 가는 꼬마 기차는 줄이 기니 아침 일찍 서두르세요.",

      "코아티(너구리 닮은 동물)가 음식을 훔쳐 갈 수 있으니 조심하세요."

    ],

    food: { mustEat: [], street: [], shop: [] },

    logistics: { taxi: "-", transport: "마을 버스" },

    activities: [

      { time: "09:00", type: "sightseeing", title: "악마의 목구멍 탐방", desc: "꼬마 기차 타고 이동. 산책로 끝에서 만나는 거대한 물줄기는 공포스러울 정도로 압도적입니다.", icon: Camera },

      { time: "13:00", type: "sightseeing", title: "보트 투어 (Gran Aventura)", desc: "필수 코스! 보트 타고 폭포 밑으로 돌진! 팬티까지 다 젖으니 여벌 옷 챙기세요.", icon: Info }

    ]

  },

  {

    id: 28,

    date: "30일 (일)",

    city: "이과수 (아르헨 → 브라질)",

    country: "아르헨티나/브라질",

    countryProfile: {

      capital: "브라질리아",

      currency: "BRL",

      visa: "무비자",

      voltage: "110/220V 혼용",

      timezone: "-12시간",

      tip: "10% 포함",

      priceLevel: "보통 (한국 80%)"

    },

    weather: { temp: "22°C ~ 32°C", desc: "더 덥고 습해요.", wear: "여름 옷" },

    currencyInfo: { code: "BRL", rate: "1 BRL ≈ 240원", priceLevel: "보통" },

    summary: "국경 넘어 파노라마 뷰 감상",

    intro: "육로로 국경 넘어 브라질로! 브라질 쪽에선 폭포 전체가 병풍처럼 펼쳐집니다.",

    safety: { level: "주의", area: "시내", budget: "2인 6만원" },

    dailyTips: [

      "국경을 넘을 때 택시를 이용하면 기사가 출입국 수속을 도와줘서 편합니다.",

      "브라질 이과수 공원 앞 '새 공원'은 꼭 가보세요. 토코투칸을 정말 가까이서 볼 수 있습니다.",

      "슈하스코 디너쇼는 미리 예약하는 것이 좋습니다. 픽업 서비스가 포함된 상품을 찾으세요.",

      "브라질은 포르투갈어를 씁니다. 'Obrigado(오브리가도 - 남자)', 'Obrigada(오브리가다 - 여자)'로 인사해보세요."

    ],

    food: {

      mustEat: [{ name: "하파인 슈하스카리아 쇼", desc: "공연 보며 즐기는 무제한 고기 뷔페! (약 279 헤알)", details: { info: "기네스북에 등재된 남미 최대의 디너쇼입니다.", price: "R$ 279 (약 67,000원)", tips: ["공연 퀄리티가 꽤 높습니다.", "고기뿐만 아니라 다양한 뷔페 음식이 있습니다."] } }],

      street: [],

      shop: [{ name: "하바이에나스 쪼리", desc: "브라질 국민 슬리퍼. 엄청 싸요!", details: { info: "브라질 필수 쇼핑템입니다.", price: "R$ 30~50 (약 1만원 내외)", tips: ["공항보다 시내나 쇼핑몰이 더 저렴합니다.", "선물용으로 아주 좋습니다."] } }]

    },

    logistics: { taxi: "국경 택시 ($40)", transport: "-" },

    activities: [

      { time: "09:00", type: "transport", title: "국경 이동 & 브라질 입국", desc: "택시 추천! 기사님이 수속 다 해줍니다. 버스는 내려서 수속해야 돼서 번거로워요.", icon: Bus },

      { time: "11:00", type: "sightseeing", title: "새 공원 (Parque das Aves)", desc: "토코투칸 등 신기한 새들을 바로 앞에서 볼 수 있어요. 사진 찍기 좋습니다.", icon: MapPin },

      { time: "19:00", type: "meal", title: "슈하스코 디너쇼", desc: "흥겨운 남미 공연 보며 브라질 바비큐 배터지게 먹기!", icon: Utensils }

    ]

  },

  {

    id: 29,

    date: "31일 (월)",

    city: "이과수 (브라질)",

    country: "브라질",

    weather: { temp: "22°C ~ 32°C", desc: "맑음.", wear: "선글라스" },

    summary: "이과수 전경과 호텔 휴식",

    intro: "산책로 따라 걸으며 폭포 감상하고, 오후엔 호텔 수영장에서 여유 부리기.",

    safety: { level: "안전", area: "관광지", budget: "입장료 100헤알" },

    dailyTips: [

      "브라질 쪽 국립공원은 아르헨티나보다 코스가 짧아(2~3시간) 오전에 다 볼 수 있습니다.",

      "전망대 엘리베이터를 타면 폭포를 위에서 내려다볼 수 있습니다.",

      "호텔 수영장에서 쉴 때도 자외선 차단제를 꼼꼼히 바르세요.",

      "저녁에는 일찍 쉬면서 내일 리우-상파울루 강행군을 대비해 체력을 비축하세요."

    ],

    food: {

      mustEat: [{ name: "아사이볼", desc: "원조 아사이볼! 더위 식히기에 최고.", details: { info: "브라질 아마존이 원산지인 아사이베리 디저트입니다.", price: "R$ 15~20 (약 4,000원)", tips: ["그래놀라, 바나나, 연유를 추가해서 드세요.", "길거리 어디서나 쉽게 볼 수 있습니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "우버", transport: "-" },

    activities: [

      { time: "09:00", type: "sightseeing", title: "브라질 국립공원", desc: "전망대에서 보는 폭포 파노라마 뷰가 예술입니다. 물보라 맞으며 엘리베이터 타는 것도 꿀잼.", icon: Camera },

      { time: "14:00", type: "rest", title: "호텔 수영 & 휴식", desc: "오전 일정 마치고 호텔에서 수영하며 쉬기. 내일은 리우를 거쳐 상파울루로 갑니다.", icon: Sun }

    ]

  },



  // --- BRAZIL (4/1 ~ 4/4) ---

  {

    id: 30,

    date: "1일 (화)",

    city: "이과수 → 리우 → 상파울루",

    country: "브라질",

    weather: { temp: "25°C ~ 30°C", desc: "리우는 덥고 습해요.", wear: "반팔, 얇은 옷" },

    summary: "리우 예수상 찍고 상파울루로!",

    intro: "브라질의 상징, 리우데자네이루의 거대 예수상을 당일치기로 보고 밤에는 상파울루로 이동하는 강행군 일정입니다.",

    safety: { level: "위험", area: "관광지 외 접근 금지", budget: "2인 7만원" },

    dailyTips: [

      "리우 예수상은 오전에 가야 역광 없이 사진이 잘 나옵니다. 트램 티켓은 매진될 수 있으니 온라인으로 미리 예매하세요.",

      "리우 공항(GIG/SDU)에서 예수상까지는 우버를 이용하는 것이 가장 안전하고 편리합니다. 짐은 공항 코인락커에 보관하세요.",

      "상파울루는 치안이 좋지 않기로 유명합니다. 밤늦게 돌아다니지 말고, 이동 시에는 항상 우버를 이용하세요.",

      "브라질에서는 영어가 잘 통하지 않습니다. 포르투갈어 번역기 어플(Google Translate)을 미리 다운받아 두세요."

    ],

    food: {

      mustEat: [{ name: "페이조아다 (Feijoada)", desc: "브라질 콩 스튜. 리우 공항 근처 식당에서 맛보세요.", details: { info: "검은콩과 돼지고기 부속을 푹 끓여 밥, 비네그레치 샐러드와 함께 먹는 브라질 소울 푸드입니다.", price: "약 40~50 헤알 (12,000원)", tips: ["양이 많으니 1인분만 시켜도 충분할 수 있습니다.", "수요일이나 토요일에 주로 먹는 전통이 있습니다.", "Farofa(볶은 카사바 가루)를 뿌려 드세요."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "우버 (필수)", transport: "비행기 2회" },

    activities: [

      { time: "08:00", type: "flight", title: "리우행 비행기", desc: "이과수 공항에서 리우데자네이루 공항으로 이동합니다. 아침 일찍 출발해야 예수상을 볼 수 있습니다.", icon: Plane },

      { time: "11:00", type: "sightseeing", title: "예수상 (Cristo Redentor)", desc: "코르코바도 언덕 위 거대 예수상! 트램 타고 올라가 리우의 아름다운 항구 풍경을 내려다봅니다. 세계 7대 불가사의 인증샷 필수!", icon: Camera },

      { time: "18:00", type: "flight", title: "상파울루행 비행기", desc: "리우 관광을 마치고 상파울루(CGH/GRU)행 비행기에 탑승합니다. 셔틀 비행기라 편수가 많습니다. 도착 후 자르뎅 지역 숙소로 이동합니다.", icon: Plane }

    ]

  },

  {

    id: 31,

    date: "2일 (수)",

    city: "상파울루",

    country: "브라질",

    weather: { temp: "18°C ~ 26°C", desc: "가을 날씨.", wear: "반팔+가디건" },

    summary: "상파울루의 힙플레이스 탐방",

    intro: "남미 최대의 도시 상파울루. 그래피티 가득한 배트맨 골목과 일본인 거리 리베르다지를 둘러봅니다.",

    safety: { level: "주의", area: "대로변 폰 사용 금지", budget: "2인 6만원" },

    dailyTips: [

      "배트맨 골목은 사진 찍기 좋지만, 골목 밖으로 나가면 위험할 수 있으니 관광객이 많은 구역에만 머무르세요.",

      "상파울루의 교통 체증은 세계적으로 유명합니다. 이동 시간을 넉넉하게 잡으세요.",

      "리베르다지 거리는 주말에 장터가 열려 더 활기찹니다. 소매치기에 주의하며 구경하세요.",

      "브라질 커피는 산미가 적고 고소한 맛이 특징입니다. 카페에서 'Cafezinho'를 주문하면 진한 에스프레소를 맛볼 수 있습니다."

    ],

    food: {

      mustEat: [{ name: "모코토 (Mocotó)", desc: "타피오카 큐브 맛집. 멀지만 갈 가치 100%.", details: { info: "브라질 북동부 요리를 현대적으로 해석한 유명 맛집입니다. 타피오카 큐브(Dadinhos)가 시그니처입니다.", price: "메인 R$ 50~70 (1.5~2만원)", tips: ["웨이팅이 길 수 있으니 오픈런 하거나 식사 시간을 피하세요.", "위치가 외곽이니 반드시 우버를 타고 왕복하세요.", "카이피리냐 칵테일도 훌륭합니다."] } }, { name: "폰테이우 (Ponteio)", desc: "고급 슈하스코 무한리필. 피카냐 부위 최고.", details: { info: "브라질 정통 바비큐 슈하스코를 무제한으로 즐길 수 있는 고급 레스토랑입니다.", price: "인당 R$ 180 (약 45,000원)", tips: ["샐러드바도 훌륭하니 고기 먹기 전에 너무 배 채우지 마세요.", "원하는 부위를 달라고 요청할 수 있습니다.", "파인애플 구이로 소화시키며 드세요."] } }],

      street: [{ name: "팡 데 케이주", desc: "쫄깃한 치즈볼. 커피랑 찰떡궁합.", details: { info: "타피오카 전분과 치즈로 만든 브라질의 국민 빵입니다. 겉은 바삭하고 속은 쫄깃합니다.", price: "R$ 5~8 (약 1,500원)", tips: ["따뜻할 때 먹어야 제맛입니다.", "스타벅스나 일반 카페 어디서든 팝니다.", "아침 식사 대용으로도 좋습니다."] } }],

      shop: [{ name: "하바이에나스", desc: "브라질 쪼리 쇼핑.", details: { info: "브라질 국민 슬리퍼 브랜드입니다. 한국보다 훨씬 저렴하고 디자인이 다양합니다.", price: "R$ 30~50 (약 8,000원~)", tips: ["오스카 프레이레 거리에 있는 플래그십 스토어가 종류가 제일 많습니다.", "사이즈가 한국과 다르니 꼭 신어보고 사세요.", "선물용으로 가볍고 좋습니다."] } }]

    },

    logistics: { taxi: "우버 (필수)", transport: "-" },

    activities: [

      { time: "10:00", type: "sightseeing", title: "배트맨 골목 (Beco do Batman)", desc: "빌라 마달레나 지역의 좁은 골목길 전체가 수준 높은 그래피티 아트로 채워져 있습니다. 알록달록한 벽화 앞에서 인생 사진을 찍고, 주변의 개성 넘치는 카페들을 구경합니다.", icon: Camera },

      { time: "14:00", type: "sightseeing", title: "리베르다지 (Liberdade)", desc: "세계 최대의 일본인 거주지입니다. 붉은 도리이와 일본어 간판이 이색적입니다. 주말에는 벼룩시장이 열려 더욱 볼거리가 많습니다.", icon: MapPin },

      { time: "19:00", type: "meal", title: "슈하스코 저녁 식사", desc: "브라질에서의 마지막 밤, 정통 슈하스코 레스토랑에서 꼬치에 끼워 구운 다양한 부위의 고기를 마음껏 즐깁니다. 샐러드바도 훌륭합니다.", icon: Utensils }

    ]

  },

  {

    id: 32,

    date: "3일 (목)",

    city: "상파울루 → 리스본",

    country: "브라질/포르투갈",

    weather: { temp: "기내", desc: "이동일.", wear: "편한 옷" },

    summary: "남미 일정 종료, 유럽으로!",

    intro: "길었던 남미 여행을 무사히 마치고, 대서양을 건너 낭만의 유럽 포르투갈로 떠납니다.",

    safety: { level: "안전", area: "기내", budget: "-" },

    dailyTips: [

      "상파울루 과룰류스 공항(GRU)은 시내에서 차가 많이 막히니 최소 4시간 전에는 출발하세요.",

      "남은 브라질 헤알(BRL)은 공항 면세점에서 털어버리거나 환전소에서 유로(EUR)로 바꾸세요.",

      "장거리 비행(약 10시간)이므로 편안한 복장과 목베개, 안대 등을 준비하면 좋습니다.",

      "리스본 공항에 도착하면 우버나 볼트(Bolt) 앱을 이용해 숙소로 이동하는 것이 가장 편리합니다."

    ],

    food: { mustEat: [], street: [], shop: [] },

    logistics: { taxi: "우버", transport: "비행기" },

    activities: [

      { time: "12:00", type: "transport", title: "공항 이동 & 출국 수속", desc: "숙소 체크아웃 후 공항으로 이동합니다. 남미 여행의 추억을 정리하며 출국 수속을 밟습니다.", icon: Bus },

      { time: "15:00", type: "flight", title: "리스본행 비행기 이륙", desc: "상파울루를 떠나 포르투갈 리스본으로 향합니다. 기내에서 푹 쉬며 시차 적응을 준비합니다.", icon: Plane }

    ]

  },



  // --- EUROPE (4/5 ~ 4/13) ---

  {

    id: 33,

    date: "4일 (금)",

    city: "리스본",

    country: "포르투갈",

    countryProfile: {

      capital: "리스본",

      currency: "EUR",

      visa: "무비자 90일",

      voltage: "230V (호환)",

      timezone: "-8시간",

      tip: "5~10%",

      priceLevel: "보통 (유럽 중 저렴)"

    },

    weather: { temp: "11°C ~ 18°C", desc: "봄비가 내릴 수 있으니 우산을 챙기세요.", wear: "우산, 겉옷" },

    summary: "대항해시대의 영광, 리스본에 도착하다",

    intro: "노란 트램이 오가는 언덕의 도시, 리스본입니다. 파스텔톤 건물들과 타일 장식(아줄레주)이 어우러진 낭만적인 거리를 걸어보세요.",

    safety: { level: "안전", area: "호시우 광장 근처", budget: "2인 8만원" },

    dailyTips: [

      "리스본은 '7개의 언덕' 도시라 오르막길이 많습니다. 편한 운동화를 신으세요.",

      "유명한 28번 트램은 소매치기의 주 무대이니 가방을 앞으로 메세요.",

      "식당에서 식전 빵이나 올리브 등을 그냥 주는데, 먹으면 돈을 냅니다. 안 먹을 거면 치워달라고 하세요.",

      "벨렘 지구에 갈 때는 기차나 트램보다 버스가 덜 붐빌 수 있습니다."

    ],

    food: {

      mustEat: [{ name: "파스테이스 드 벨렘 (Pasteis de Belem)", desc: "1837년부터 이어온 에그타르트의 원조. 페이스트리가 바삭하며, 따뜻할 때 시나몬 가루를 뿌려 먹는 것이 정석입니다. (Manteigaria와 비교 필수!)", details: { info: "리스본 에그타르트의 원조 맛집입니다.", price: "개당 1.3유로", tips: ["포장은 줄이 빨리 줄어듭니다.", "매장 안쪽이 매우 넓으니 먹고 가는 것도 좋습니다."] } }, { name: "해물밥 (Uma)", desc: "한국인 입맛 저격하는 얼큰한 해물밥 맛집.", details: { info: "국물이 자작한 포르투갈식 해물 리조또입니다.", price: "2인분 약 30유로", tips: ["양이 많으니 2명이서 하나만 시켜도 됩니다.", "현금 결제만 가능할 수 있습니다."] } }],

      street: [{ name: "진지냐 (Ginjinha)", desc: "호시우 광장의 'A Ginjinha Espinheira'에서 서서 마시는 달콤한 체리주 한 잔(약 1.5유로)은 리스본의 전통입니다.", details: { info: "체리를 술과 설탕에 절인 리큐어입니다.", price: "1.5유로", tips: ["'Com elas(열매 포함)'와 'Sem elas(열매 없음)' 중 선택할 수 있습니다.", "달콤하지만 도수가 꽤 높습니다."] } }],

      shop: [{ name: "통조림", desc: "정어리, 고등어 등 예쁜 틴케이스에 담긴 통조림은 기념품으로 좋습니다.", details: { info: "포르투갈의 대표적인 기념품입니다. 'Conserveira de Lisboa'가 유명합니다.", price: "5~10유로", tips: ["연도별로 디자인된 통조림은 선물용으로 인기입니다.", "맛도 다양하니 추천을 받아보세요."] } }]

    },

    logistics: { taxi: "Bolt (저렴함)", transport: "비바 비아젬 카드 (교통카드)" },

    activities: [

      { time: "11:00", type: "flight", title: "리스본 공항 도착", desc: "긴 비행을 마치고 포르투갈에 도착했습니다. 공항에서 시내까지는 Bolt 앱을 이용해 택시를 부르면 저렴하고 편리하게 이동할 수 있습니다.", icon: Plane },

      { time: "15:00", type: "sightseeing", title: "28번 트램 & 전망대 투어", desc: "리스본의 명물인 노란색 28번 트램을 타고 좁은 골목길을 누빕니다. '포르타스 두 솔' 전망대에 내려 붉은 지붕들이 펼쳐진 리스본 시내와 테주 강의 전경을 감상합니다.", icon: Camera },

      { time: "19:00", type: "sightseeing", title: "코메르시우 광장 산책", desc: "테주 강변에 위치한 넓은 광장에서 시원한 강바람을 맞으며 산책을 즐기고, 버스킹 공연을 구경하며 하루를 마무리합니다.", icon: Star }

    ]

  },

  {

    id: 34,

    date: "5일 (토)",

    city: "리스본 (신트라)",

    country: "포르투갈",

    weather: { temp: "10°C ~ 17°C", desc: "산 위에 위치한 성들은 바람이 강하게 붑니다.", wear: "바람막이 필수" },

    summary: "동화 속 마을 신트라와 대륙의 끝 호카곶",

    intro: "리스본 근교의 마법 같은 마을 신트라로 떠납니다. 알록달록한 성과 신비로운 정원, 그리고 유라시아 대륙의 서쪽 끝을 만나는 알찬 하루입니다.",

    safety: { level: "안전", area: "신트라", budget: "-" },

    dailyTips: [

      "신트라행 기차는 호시우 역에서 출발하며, 'Sintra One Day Pass'를 사면 기차와 신트라 내 버스를 모두 이용할 수 있습니다.",

      "페나 성은 오전에 가야 덜 붐빕니다. 셔틀버스 줄이 길면 툭툭이를 타는 것도 방법입니다.",

      "호카곶은 바람이 매우 강하게 부니 모자나 선글라스가 날아가지 않게 조심하세요.",

      "신트라에서 호카곶 가는 403번 버스 시간표를 미리 확인하세요. 배차 간격이 깁니다."

    ],

    food: {

      mustEat: [{ name: "트라베세이루", desc: "신트라의 유명한 베이커리 '피리키타'에서 맛볼 수 있는, 베개 모양의 달콤한 페이스트리입니다.", details: { info: "신트라에 가면 꼭 먹어야 할 디저트입니다.", price: "약 2유로", tips: ["따뜻할 때 먹으면 입에서 녹습니다.", "케이자다(Queijada)라는 치즈 타르트도 유명합니다."] } }],

      street: [],

      shop: []

    },

    logistics: { taxi: "-", transport: "기차 + 434/403 버스" },

    activities: [

      { time: "09:00", type: "transport", title: "신트라행 기차 탑승", desc: "호시우(Rossio) 역에서 기차를 타고 약 40분을 달려 신트라 역에 도착합니다.", icon: Train },

      { time: "11:00", type: "sightseeing", title: "페나 성 (Palácio da Pena)", desc: "산 꼭대기에 지어진 알록달록한 동화 속 성입니다. 노랑, 빨강 원색의 외벽이 인상적입니다. (입장료 약 14유로)", icon: Camera },

      { time: "15:00", type: "sightseeing", title: "호카곶 (Cabo da Roca)", desc: "유라시아 대륙의 최서단, '세상의 끝'입니다. 깎아지른 절벽 아래로 끝없이 펼쳐진 대서양을 바라보며 인생샷을 남깁니다. 바람이 매우 강하니 옷차림에 주의해야 합니다.", icon: MapPin }

    ]

  },

  {

    id: 35,

    date: "6일 (일)",

    city: "리스본",

    country: "포르투갈",

    weather: { temp: "12°C ~ 19°C", desc: "포르투갈에서의 마지막 여유를 즐기기 좋습니다.", wear: "가벼운 자켓" },

    summary: "★ 리스본 자유 일정 및 휴식",

    intro: "여행 중반 이후 쌓인 피로를 풀고, 리스본의 분위기를 만끽하며 바르셀로나 이동을 준비하는 추가 휴식일입니다.",

    safety: { level: "안전", area: "알파마 지구", budget: "2인 8만원" },

    dailyTips: [

      "일요일에는 LX Factory에서 벼룩시장이 열립니다. 힙한 소품들을 구경하기 좋습니다.",

      "알파마 지구는 길이 미로 같아서 길을 잃기 쉽지만, 그 자체가 매력입니다. 구글맵을 너무 믿지 마세요.",

      "타임아웃 마켓(Time Out Market)은 유명 셰프들의 음식을 한곳에서 맛볼 수 있는 푸드코트입니다.",

      "파두 공연은 보통 밤 9시 이후에 시작합니다. 예약이 필수인 곳이 많습니다."

    ],

    food: {

      mustEat: [{ name: "프란세지냐 (Francesinha)", desc: "포르투갈식 샌드위치 위에 치즈와 소스를 듬뿍 얹은 칼로리 폭탄 요리입니다. 해장용으로 좋습니다.", details: { info: "포르투 특산 요리지만 리스본에서도 맛볼 수 있습니다.", price: "10~15유로", tips: ["양이 매우 많으니 둘이서 하나를 나눠 먹어도 됩니다.", "감자튀김과 함께 소스에 찍어 드세요."] } }],

      street: [],

      shop: [{ name: "아줄레주 타일", desc: "포르투갈의 상징인 예쁜 타일 장식품을 기념품으로 구매합니다.", details: { info: "다양한 무늬의 타일 냄비 받침이나 장식품입니다.", price: "5~20유로", tips: ["깨지지 않게 뽁뽁이로 잘 포장해달라고 하세요.", "수제 타일은 가격이 비쌀 수 있습니다."] } }]

    },

    logistics: { taxi: "Bolt", transport: "도보/트램" },

    activities: [

      { time: "11:00", type: "sightseeing", title: "알파마 지구 산책", desc: "가장 리스본다운 정취를 느낄 수 있는 구시가지입니다. 좁고 구불구불한 골목길을 걷고, 아줄레주로 장식된 건물을 구경합니다.", icon: MapPin },

      { time: "14:00", type: "rest", title: "카페 & 쇼핑", desc: "유명 카페에서 에스프레소나 파스테이스 드 나타(에그타르트)를 즐기고, 남은 유로를 환전하거나 기념품을 추가로 구매합니다.", icon: ShoppingBag },

      { time: "19:00", type: "meal", title: "저녁: 파두 공연 관람", desc: "알파마 지구의 파두(Fado, 포르투갈 전통 민요) 레스토랑에서 슬프고 애절한 음악을 들으며 저녁 식사를 합니다.", icon: Music }

    ]

  },

  {

    id: 36,

    date: "7일 (월)",

    city: "리스본 → 바르셀로나",

    country: "포르투갈/스페인",

    countryProfile: {

      capital: "마드리드",

      currency: "EUR",

      visa: "무비자 90일",

      voltage: "230V (호환)",

      timezone: "-7시간",

      tip: "5~10%",

      priceLevel: "보통 (한국 비슷)"

    },

    weather: { temp: "13°C ~ 20°C", desc: "따뜻한 지중해의 봄 날씨입니다.", wear: "자켓, 면바지, 원피스" },

    summary: "가우디의 도시, 스페인 바르셀로나로",

    intro: "여행의 마지막 도시, 바르셀로나로 이동합니다. 천재 건축가 가우디의 숨결이 살아 숨 쉬는 예술과 미식의 도시입니다.",

    safety: { level: "주의", area: "람블라스 거리 (소매치기 매우 많음)", budget: "2인 10만원" },

    dailyTips: [

      "바르셀로나 공항에서 시내까지는 'Aerobus'가 가장 편리합니다. 카탈루냐 광장까지 직통으로 갑니다.",

      "스페인 저녁 식사 시간은 매우 늦습니다(보통 8시 이후). 너무 일찍 가면 식당 문이 닫혀 있을 수 있습니다.",

      "타파스 바에서는 바닥에 휴지를 버리는 것이 맛집의 증거라고도 하지만, 요즘은 깨끗한 곳이 많습니다.",

      "소매치기가 정말 많으니 카페 테이블 위에 핸드폰을 절대 올려두지 마세요."

    ],

    food: {

      mustEat: [{ name: "꿀대구 (Bacalao con Miel)", desc: "대구 살에 꿀과 마늘 마요네즈 소스를 얹어 구운 요리입니다. 한국인들이 사랑하는 타파스 메뉴 1위입니다.", details: { info: "비니투스(Vinitus)의 시그니처 메뉴입니다.", price: "약 12유로", tips: ["정말 부드럽고 달콤 짭짤합니다.", "맛조개(Navajas) 구이도 함께 시키세요."] } }],

      street: [{ name: "츄러스", desc: "진한 초코라떼에 찍어 먹는 스페인식 츄러스는 아침 식사나 간식으로 최고입니다.", details: { info: "갓 튀긴 츄러스를 꾸덕한 핫초코에 찍어 먹습니다.", price: "4~5유로", tips: ["'Xurreria'가 유명합니다.", "초코라떼는 마시는 용도가 아니라 찍어 먹는 소스 개념입니다."] } }],

      shop: [{ name: "올리브오일", desc: "스페인은 세계 최대 올리브유 생산국입니다. 최상급 엑스트라 버진 올리브오일을 저렴하게 구입하세요.", details: { info: "산도가 낮은 엑스트라 버진 오일이 좋습니다.", price: "10유로~", tips: ["'La Chinata' 매장이 선물용으로 좋습니다.", "스프레이형 오일도 편리합니다."] } }]

    },

    logistics: { taxi: "공항버스 (Aerobus)", transport: "저가항공 (Vueling/EasyJet)" },

    activities: [

      { time: "09:00", type: "sightseeing", title: "벨렘 지구 (오전)", desc: "리스본을 떠나기 전, 제로니무스 수도원과 벨렘 탑을 둘러보고 원조 에그타르트 가게(Pasteis de Belem)에 들러 따끈한 타르트를 포장합니다.", icon: Camera },

      { time: "17:00", type: "flight", title: "바르셀로나행 비행기 탑승", desc: "약 2시간의 짧은 비행 후 바르셀로나 공항에 도착합니다. 공항버스를 타고 카탈루냐 광장으로 이동해 숙소에 짐을 풉니다.", icon: Plane },

      { time: "21:00", type: "meal", title: "저녁: 타파스 파티", desc: "'Vinitus'나 'Ciudad Condal' 같은 유명 타파스 바에서 꿀대구, 맛조개, 감바스 등 다양한 타파스와 샹그리아를 즐기며 스페인의 밤을 만끽합니다.", icon: Utensils }

    ]

  },

  {

    id: 39,

    date: "8일 (화)",

    city: "바르셀로나",

    country: "스페인",

    weather: { temp: "14°C ~ 21°C", desc: "화창하고 맑은 날씨가 예상됩니다.", wear: "선글라스, 걷기 편한 신발" },

    summary: "천재 건축가 가우디를 만나는 시간",

    intro: "바르셀로나 여행의 핵심, 가우디 투어를 하는 날입니다. 인간이 만들었다고 믿기 힘든 경이로운 건축물들을 보며 예술적 영감을 채워보세요.",

    safety: { level: "주의", area: "관광지 소매치기", budget: "-" },

    dailyTips: [

      "사그라다 파밀리아는 '탄생의 파사드(가우디 생전 건축)'와 '수난의 파사드'로 나뉩니다. 탄생 쪽 전망대가 인기가 많습니다.",

      "구엘 공원은 그늘이 별로 없으니 양산이나 모자를 준비하세요.",

      "T-casual 교통카드는 10회권으로 여러 명이 돌려쓸 수 없습니다(개인용). 각자 구매하세요.",

      "고딕 지구 골목길은 밤에 분위기 있지만, 인적이 드문 곳은 피하세요."

    ],

    food: {

      mustEat: [{ name: "먹물 빠에야", desc: "해변가 식당에서 맛보는 오징어 먹물 빠에야는 고소하고 감칠맛이 일품입니다.", details: { info: "오징어 먹물로 볶은 검은 쌀밥에 알리올리 소스를 비벼 먹습니다.", price: "인당 18~25유로", tips: ["'El Glop'이나 바르셀로네타 해변 식당들이 유명합니다.", "입이 까매질 수 있으니 주의하세요.", "2인분부터 주문 가능한 곳이 많습니다."] } }],

      street: [{ name: "하몽", desc: "시장에서 얇게 썬 하몽을 사서 멜론과 함께 먹으면 최고의 단짠 조합을 맛볼 수 있습니다.", details: { info: "돼지 뒷다리를 소금에 절여 건조한 햄입니다.", price: "100g당 10유로~", tips: ["'이베리코 베요타' 등급이 가장 비싸고 맛있습니다.", "진공 포장된 제품은 한국 반입 불가하니 현지에서 다 드세요."] } }],

      shop: [{ name: "자라/망고", desc: "스페인 브랜드 의류를 한국보다 훨씬 저렴하게 쇼핑할 수 있습니다.", details: { info: "스페인 패션 브랜드의 본고장입니다.", price: "한국보다 30% 저렴", tips: ["그라시아 거리에 대형 매장이 있습니다.", "세일 기간(1월, 7월)에는 더 저렴합니다."] } }]

    },

    logistics: { taxi: "-", transport: "지하철/버스 (T-casual)" },

    activities: [

      { time: "09:00", type: "sightseeing", title: "사그라다 파밀리아 (성가족 성당)", desc: "가우디의 역작이자 미완의 대성당입니다. 스테인드글라스 빛을 제대로 감상하려면 '오후 3~5시'가 골든타임입니다. 예약 필수!", icon: Camera },

      { time: "12:00", type: "sightseeing", title: "구엘 공원", desc: "동화 속 과자 집 같은 건물들과 곡선형 벤치가 있는 공원입니다. *주의: 무료 입장 구역은 거의 사라졌으니 반드시 온라인 예매하세요.", icon: Sun },

      { time: "20:00", type: "sightseeing", title: "고딕 지구 야경 투어", desc: "중세 시대의 모습을 간직한 고딕 지구의 좁은 골목길을 걷습니다. 영화 '향수'의 촬영지인 레이알 광장의 가로등과 대성당의 야경이 운치 있습니다.", icon: Moon }

    ]

  },

  {

    id: 40,

    date: "9일 (수)",

    city: "바르셀로나",

    country: "스페인",

    weather: { temp: "14°C ~ 21°C", desc: "지중해의 따뜻한 햇살을 즐기기 좋습니다.", wear: "원피스, 가벼운 셔츠" },

    summary: "★ 바르셀로나 해변과 쇼핑 휴식",

    intro: "복잡한 관광지에서 벗어나 바르셀로나의 낭만적인 해변과 쇼핑 거리를 탐방하며 여유를 만끽하는 날입니다.",

    safety: { level: "주의", area: "해변가 소매치기", budget: "-" },

    dailyTips: [

      "바르셀로네타 해변에서는 모래사장에 돗자리를 깔고 쉬거나 자전거를 타기 좋습니다.",

      "그라시아 거리는 명품 샵뿐만 아니라 가우디의 '카사 바트요', '카사 밀라'가 있어 외관만 봐도 즐겁습니다.",

      "핀초스 바에서는 접시에 남은 꼬치 개수로 계산을 하니 꼬치를 버리지 마세요.",

      "스페인은 일요일에 대부분의 상점이 문을 닫습니다. 쇼핑은 평일이나 토요일에 하세요."

    ],

    food: {

      mustEat: [{ name: "해산물 빠에야", desc: "바르셀로네타 해변 근처의 식당에서 신선한 해산물 빠에야를 즐기세요. 1인당 약 20유로 수준입니다.", details: { info: "새우, 홍합, 오징어 등 해산물이 듬뿍 들어간 쌀 요리입니다.", price: "인당 20유로~", tips: ["국물이 자작한 '아로스 칼도소'도 별미입니다.", "상그리아와 함께 드세요."] } }],

      street: [{ name: "핀초스", desc: "고딕 지구의 '핀초스(Pintxos)' 바를 찾아가 다양한 꼬치 요리를 즐깁니다.", details: { info: "바게트 빵 위에 다양한 재료를 올리고 꼬치로 고정한 핑거푸드입니다.", price: "개당 1.5~2.5유로", tips: ["바에 진열된 것을 직접 집어 먹으면 됩니다.", "따뜻한 메뉴는 주문하면 데워줍니다."] } }],

      shop: [{ name: "FC 바르셀로나 굿즈", desc: "공식 매장(Boutique)에서 유니폼 등 기념품을 구매합니다.", details: { info: "축구 팬들의 성지입니다.", price: "유니폼 약 100유로~", tips: ["이름 마킹 서비스가 가능합니다.", "캄프 누 경기장 투어도 추천합니다."] } }]

    },

    logistics: { taxi: "Cabify", transport: "지하철/버스" },

    activities: [

      { time: "11:00", type: "sightseeing", title: "바르셀로네타 해변 산책", desc: "가우디 투어의 피로를 풀고, 넓게 펼쳐진 바르셀로네타 해변을 따라 걸으며 여유로운 시간을 보냅니다. 자전거를 대여해 타고 해변을 따라 달려보는 것도 좋습니다.", icon: Sun },

      { time: "14:00", type: "shopping", title: "그라시아 거리(Passeig de Gràcia) 쇼핑", desc: "고급 부티크 숍과 스페인 브랜드(자라, 망고 등) 플래그십 스토어가 모여있는 거리입니다. 쇼핑을 즐기며 카사 바트요, 카사 밀라 등 가우디 건축물의 외관도 구경합니다.", icon: ShoppingBag },

      { time: "20:00", type: "meal", title: "저녁: 핀초스 즐기기", desc: "고딕 지구의 좁은 골목에 숨겨진 핀초스 바를 찾아가 시원한 맥주와 함께 다양한 꼬치 요리를 맛봅니다.", icon: Utensils }

    ]

  },

  {

    id: 41,

    date: "10일 (목)",

    city: "바르셀로나",

    country: "스페인",

    weather: { temp: "14°C ~ 21°C", desc: "화창하고 맑은 날씨가 예상됩니다.", wear: "편한 옷" },

    summary: "마지막 쇼핑과 귀국 준비",

    intro: "긴 여행의 마지막 날, 아쉬움을 뒤로하고 남은 시간을 알차게 보냅니다. 쇼핑 리스트를 점검하고 텍스 리펀 준비를 시작합니다.",

    safety: { level: "주의", area: "람블라스 거리", budget: "-" },

    dailyTips: [

      "보케리아 시장은 입구보다 안쪽이 가격이 더 저렴합니다.",

      "국화꿀차(Manzanilla con Miel)는 'Mercadona' 마트 자체 상품(Hacendado)이 가성비가 좋습니다.",

      "텍스 리펀 서류는 공항 가기 전에 미리 정리해서 빠진 게 없는지 확인하세요.",

      "마지막 날이니만큼 소매치기에 더욱 주의하세요. 긴장이 풀리는 순간이 위험합니다."

    ],

    food: {

      mustEat: [{ name: "보케리아 시장 타파스", desc: "시장 내부의 바에서 신선한 해산물과 타파스를 즉석에서 맛봅니다.", details: { info: "시장 내 'Ramblero'나 'El Quim' 같은 바가 유명합니다.", price: "10~20유로", tips: ["재료가 신선해서 맛이 없을 수가 없습니다.", "자리가 협소하니 눈치 작전이 필요합니다."] } }],

      street: [{ name: "컵과일", desc: "보케리아 시장의 알록달록한 과일 컵으로 비타민을 충전하세요.", details: { info: "먹기 좋게 손질된 과일 컵입니다.", price: "2~3유로", tips: ["마감 시간에는 떨이 판매를 하기도 합니다.", "용과나 망고 등 열대과일이 맛있습니다."] } }],

      shop: [{ name: "국화꿀차", desc: "지인 선물용으로 가성비 최고인 국화꿀차를 마트에서 털어갑니다.", details: { info: "스페인 국민 차입니다. 달콤한 꿀 향이 납니다.", price: "1.5유로 (한 박스)", tips: ["가볍고 부피가 작아 선물하기 좋습니다.", "하센다도(Hacendado) 브랜드가 진리입니다."] } }]

    },

    logistics: { taxi: "-", transport: "공항버스" },

    activities: [

      { time: "10:00", type: "sightseeing", title: "보케리아 시장 (Mercado de La Boqueria)", desc: "람블라스 거리에 있는 바르셀로나의 부엌입니다. 하몽, 과일, 해산물 등 먹거리가 넘쳐나는 활기찬 시장을 구경합니다.", icon: ShoppingBag },

      { time: "14:00", type: "shopping", title: "엘 코르테 잉글레스 쇼핑 및 짐 정리", desc: "백화점 지하 슈퍼마켓에서 올리브오일 등 식료품 쇼핑을 마무리하고, 텍스 리펀 서류를 준비합니다.", icon: ShoppingBag },

      { time: "18:00", type: "transport", title: "공항으로 이동 준비", desc: "숙소에서 공항버스를 타기 위해 카탈루냐 광장으로 이동합니다. 저녁 비행이니 여유 있게 움직입니다.", icon: Bus }

    ]

  },

  {

    id: 42,

    date: "11일 (금)",

    city: "바르셀로나 → 인천",

    country: "스페인",

    weather: { temp: "14°C ~ 21°C", desc: "귀국일", wear: "편한 옷" },

    summary: "긴 여정의 마침표, 다시 일상으로",

    intro: "42일간의 세계 일주를 마무리하고 한국으로 돌아가는 날입니다. 수많은 추억을 안고 귀국길에 오릅니다.",

    safety: { level: "안전", area: "-", budget: "-" },

    dailyTips: [

      "바르셀로나 공항 텍스 리펀 줄은 매우 길 수 있으니 3~4시간 전에 공항에 도착하세요.",

      "DIVA 기계로 텍스 리펀 스캔을 하면 줄을 서지 않아도 될 수도 있습니다.",

      "남은 유로 동전은 면세점에서 간식 사는 데 털어버리세요.",

      "귀국 후 시차 적응을 위해 비행기에서 잠자는 시간을 조절하세요."

    ],

    food: { mustEat: [], street: [], shop: [] },

    logistics: { taxi: "-", transport: "비행기" },

    activities: [

      { time: "18:00", type: "transport", title: "공항 도착 및 수속", desc: "공항에 도착하여 수하물 위탁 및 텍스 리펀 수속을 진행합니다. 탑승 3시간 전에 도착하는 것을 목표로 합니다.", icon: Plane },

      { time: "21:00", type: "flight", title: "인천행 비행기 탑승", desc: "긴 여행 동안 수고 많으셨습니다. 다음날 오후 4월 12일 한국에 도착합니다.", icon: Plane }

    ]

  }

];



// --- COMPONENT SECTION ---

const App = () => {

  const [selectedDay, setSelectedDay] = useState(ITINERARY_DATA[0]);

  const [expandedGroups, setExpandedGroups] = useState({});

  const [currencyAmount, setCurrencyAmount] = useState(0); // 계산기 상태 (0으로 초기화)



  // Grouping Logic

  const groupedItinerary = useMemo(() => {

    const groups = [];

    let currentGroup = null;

    ITINERARY_DATA.forEach((item) => {

      const mainCountry = item.country.split('/')[0].trim();

      if (!currentGroup || currentGroup.country !== mainCountry) {

        currentGroup = { country: mainCountry, items: [] };

        groups.push(currentGroup);

      }

      currentGroup.items.push(item);

    });

    return groups;

  }, []);



  useEffect(() => {

    if (groupedItinerary.length > 0) {

      setExpandedGroups({ [groupedItinerary[0].country]: true });

    }

  }, [groupedItinerary]);



  // Reset currency calculator when day changes

  useEffect(() => {

    setCurrencyAmount(0); // 다른 일정 선택 시 0으로 리셋

  }, [selectedDay]);





  const toggleGroup = (country) => {

    setExpandedGroups(prev => ({ ...prev, [country]: !prev[country] }));

  };



  const theme = getCountryTheme(selectedDay.country);

  const currentRate = EXCHANGE_RATES[theme.currency] || 1;



  return (

    <div className={`flex h-screen font-sans text-gray-800 bg-stone-50 selection:${theme.bg}`}>

      {/* Google Font Import */}

      <style>

        {`

          @import url('https://fonts.googleapis.com/css2?family=Jua&family=Quicksand:wght@400;600;700&display=swap');

          @import url('https://cdn.jsdelivr.net/gh/innks/NanumSquareRound/nanumsquareround.min.css');



          body { font-family: 'NanumSquareRound', sans-serif; }

          .font-jua { font-family: 'Jua', sans-serif; }

          .font-nsr { font-family: 'NanumSquareRound', sans-serif; }

          .font-quicksand { font-family: 'Quicksand', sans-serif; }

        `}

      </style>



      {/* LEFT SIDEBAR */}

      <div className="w-1/3 min-w-[360px] bg-white border-r border-gray-100 flex flex-col h-full shadow-xl z-20 rounded-r-[2.5rem] relative overflow-hidden">

        {/* Header */}

        <div className={`p-8 ${theme.sidebarBg} transition-colors duration-500 text-white`}>

          <h1 className={`text-3xl flex items-center gap-3 tracking-tight font-jua`}>

            <Globe className="w-8 h-8" />

            World Trip

          </h1>

          <p className={`text-white/80 text-sm mt-2 font-medium font-nsr`}>나만의 특별한 42일간의 여정</p>

          <div className="mt-6 flex gap-2">

            <span className={`px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold shadow-sm font-quicksand`}>Mar 3 - Apr 13</span>

            <span className={`px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold shadow-sm font-quicksand`}>D-{selectedDay.id}</span>

          </div>

        </div>



        {/* List */}

        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide space-y-6 pb-10">

          {groupedItinerary.map((group, groupIdx) => {

            const groupTheme = getCountryTheme(group.country);

            return (

              <div key={groupIdx}>

                <button 

                  onClick={() => toggleGroup(group.country)}

                  className={`w-full flex items-center justify-between p-4 mb-3 rounded-2xl transition-all duration-300 border border-transparent hover:shadow-md ${expandedGroups[group.country] ? `${groupTheme.bgGradient} ${groupTheme.text}` : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}

                >

                  <div className="flex items-center gap-3 text-lg font-jua">

                    <img src={`https://flagcdn.com/w40/${groupTheme.code}.png`} alt={group.country} className="w-8 h-6 object-cover rounded-md shadow-sm" />

                    {group.country}

                  </div>

                  {expandedGroups[group.country] ? <ChevronDown className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}

                </button>



                {expandedGroups[group.country] && (

                  <div className="space-y-3 pl-2 border-l-2 border-gray-100 ml-4 py-2">

                    {group.items.map((item) => (

                      <div 

                        key={item.id}

                        onClick={() => setSelectedDay(item)}

                        className={`

                          relative group cursor-pointer p-4 rounded-[1.5rem] transition-all duration-300 flex gap-4 items-center border-2

                          ${selectedDay.id === item.id 

                            ? 'bg-white border-gray-800 shadow-lg scale-105 z-10' 

                            : 'bg-white border-transparent hover:border-gray-200 hover:shadow-md'

                          }

                        `}

                      >

                        <div className={`

                          flex flex-col items-center justify-center w-14 h-14 rounded-2xl flex-shrink-0 font-bold transition-colors font-quicksand

                          ${selectedDay.id === item.id ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-400'}

                        `}>

                          <span className="text-xl leading-none">D{item.id}</span>

                          <span className="text-sm font-bold mt-1">{item.date.split(' ')[0]}</span>

                        </div>

                        <div className="flex-1 min-w-0">

                          <div className="text-gray-800 truncate text-lg font-jua">{item.city}</div>

                          <div className="text-xs text-gray-500 truncate font-medium mt-0.5 font-nsr">{item.summary}</div>

                        </div>

                      </div>

                    ))}

                  </div>

                )}

              </div>

            );

          })}

        </div>

      </div>



      {/* RIGHT MAIN CONTENT */}

      <div className="flex-1 h-full overflow-y-auto bg-stone-50 p-8 lg:p-12">

        <div className="max-w-5xl mx-auto space-y-8">

          

          {/* 1. Hero Section with Flag Background Theme */}

          <div className={`relative rounded-[2.5rem] p-10 overflow-hidden shadow-xl transition-colors duration-500 ${theme.bgGradient}`}>

            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/40 to-transparent rounded-full -mr-20 -mt-20 blur-3xl pointer-events-none"></div>

            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-white/40 to-transparent rounded-full -ml-20 -mb-20 blur-2xl pointer-events-none"></div>

            

            {/* Country Profile Card (Overlay) */}

            {selectedDay.countryProfile && (

              <div className={`mb-8 ${theme.cardBg} backdrop-blur-md rounded-[2rem] p-8 border border-white/50 shadow-lg relative overflow-hidden`}>

                <div className={`absolute top-0 left-0 w-2 h-full ${theme.accent}`}></div>

                

                <div className="flex items-center gap-4 mb-6 border-b border-gray-200/50 pb-4">

                  <div className="p-2 bg-white/80 rounded-xl shadow-sm">

                    <img src={`https://flagcdn.com/w80/${theme.code}.png`} alt="flag" className="w-12 h-auto rounded-lg" />

                  </div>

                  <div>

                    <h3 className="text-2xl text-gray-900 tracking-tight font-jua">Welcome to {selectedDay.country}</h3>

                    <p className="text-sm text-gray-500 font-bold mt-1 font-nsr">여행 기초 정보</p>

                  </div>

                </div>

                

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 text-sm text-gray-700 font-nsr">

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>C</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">CAPITAL</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.capital}</div>

                    </div>

                  </div>

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>$</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">CURRENCY</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.currency}</div>

                    </div>

                  </div>

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>V</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">VISA</span>

                      <div className={`font-bold text-base ${theme.text}`}>{selectedDay.countryProfile.visa}</div>

                    </div>

                  </div>

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>⚡</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">VOLTAGE</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.voltage}</div>

                    </div>

                  </div>

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>T</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">TIMEZONE</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.timezone}</div>

                    </div>

                  </div>

                  <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>%</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">TIPPING</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.tip}</div>

                    </div>

                  </div>

                   <div className="flex items-start gap-3 group">

                    <div className={`mt-1 w-8 h-8 rounded-full ${theme.bg} flex items-center justify-center flex-shrink-0`}>

                      <span className={`text-xs font-bold ${theme.text} font-quicksand`}>P</span>

                    </div>

                    <div>

                      <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider block mb-1 font-quicksand">PRICE LEVEL</span>

                      <div className="font-bold text-base text-gray-800">{selectedDay.countryProfile.priceLevel || "정보 없음"}</div>

                    </div>

                  </div>

                </div>



                {/* Simple Currency Converter Widget (Moved Here) */}

                <div className="mt-8 pt-6 border-t border-gray-200/50">

                   <div className="flex items-center gap-2 mb-3 text-gray-700 font-jua text-sm">

                     <Calculator className="w-4 h-4 text-gray-500" />

                     <span>간편 환율 계산기 ({theme.currency} → KRW)</span>

                   </div>

                   <div className="flex items-center gap-3">

                     <div className="flex-1 relative">

                        <input 

                          type="number" 

                          value={currencyAmount || ''} 

                          onChange={(e) => setCurrencyAmount(e.target.value)}

                          placeholder="0"

                          className="w-full p-2 bg-white/50 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-200 font-quicksand font-bold text-gray-700 text-sm"

                        />

                        <span className="absolute right-3 top-2 text-[10px] text-gray-400 font-bold">{theme.currency}</span>

                     </div>

                     <div className="text-gray-400 text-sm">=</div>

                     <div className="flex-1 relative">

                        <div className="w-full p-2 bg-gray-100/50 rounded-lg border border-transparent font-quicksand font-bold text-gray-800 text-right text-sm">

                          {currencyAmount ? Math.round(currencyAmount * currentRate).toLocaleString() : '0'}

                        </div>

                        <span className="absolute left-3 top-2 text-[10px] text-gray-400 font-bold">KRW</span>

                     </div>

                   </div>

                </div>



              </div>

            )}



            <div className="relative z-10">

              <div className="flex items-center gap-2 mb-2 font-quicksand">

                <span className="px-3 py-1 bg-black/5 rounded-full text-xs font-bold uppercase tracking-wider text-gray-600">Day {selectedDay.id}</span>

                <span className="px-3 py-1 bg-black/5 rounded-full text-xs font-bold text-gray-600">{selectedDay.date}</span>

              </div>

              <h2 className={`text-5xl md:text-6xl ${theme.text} mb-4 tracking-tight leading-tight font-jua`}>{selectedDay.city}</h2>

              <p className="text-xl text-gray-700 font-medium leading-relaxed max-w-2xl font-nsr">{selectedDay.intro}</p>

            </div>

          </div>



          {/* 2. Info Grid (Weather & Logistics) - 레이아웃 높이 맞춤 */}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

            {/* Weather Widget */}

            <div className={`md:col-span-5 ${theme.cardBg} backdrop-blur-sm rounded-[2.5rem] p-8 shadow-lg border border-white/50 flex flex-col justify-center relative overflow-hidden group h-full min-h-[280px]`}>

              <div className={`absolute top-0 right-0 w-24 h-24 ${theme.bgGradient} rounded-bl-[2.5rem] -mr-px -mt-px transition-colors duration-500 opacity-50`}></div>

              <CloudSun className={`w-10 h-10 ${theme.text} mb-4 relative z-10`} />

              <div>

                <div className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1 font-quicksand">Weather & Wear</div>

                <div className="text-2xl font-bold text-gray-800 mb-2 font-quicksand">{selectedDay.weather?.temp}</div>

                <p className="text-gray-600 text-sm leading-relaxed font-nsr">{selectedDay.weather?.desc}</p>

                <div className={`mt-4 inline-block px-3 py-1 rounded-lg bg-white/80 border border-gray-100 text-xs font-bold ${theme.text} font-nsr`}>

                  Tip: {selectedDay.weather?.wear}

                </div>

              </div>

            </div>



            {/* Logistics & Safety Widget */}

            <div className={`md:col-span-7 ${theme.cardBg} backdrop-blur-sm rounded-[2.5rem] p-8 shadow-lg border border-white/50 h-full min-h-[280px]`}>

              <div className="flex flex-col h-full justify-between gap-6">

                <div className="space-y-4">

                  <div className="flex items-center gap-2 text-emerald-600 font-bold mb-2 font-quicksand">

                    <Shield className="w-5 h-5" /> Safety Check

                  </div>

                  <div className="space-y-3 font-nsr">

                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">

                      <div className="text-xs text-gray-400 font-bold uppercase font-quicksand">치안 등급</div>

                      <div className={`text-base font-bold ${selectedDay.safety?.level.includes("주의") ? "text-orange-500" : selectedDay.safety?.level.includes("위험") ? "text-red-500" : "text-emerald-600"}`}>

                        {selectedDay.safety?.level}

                      </div>

                    </div>

                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">

                      <div className="text-xs text-gray-400 font-bold uppercase font-quicksand">추천 지역</div>

                      <div className="text-sm font-medium text-gray-700 text-right">{selectedDay.safety?.area}</div>

                    </div>

                    <div className="flex justify-between items-center">

                      <div className="text-xs text-gray-400 font-bold uppercase font-quicksand">숙소 예산</div>

                      <div className="text-sm font-medium text-gray-700">{selectedDay.safety?.budget}</div>

                    </div>

                  </div>

                </div>

                

                <div className="space-y-4 pt-4 border-t border-gray-200/50">

                  <div className="flex items-center gap-2 text-blue-600 font-bold mb-2 font-quicksand">

                    <Bus className="w-5 h-5" /> Transport

                  </div>

                  <div className="space-y-3 font-nsr">

                    <div className="flex justify-between items-center border-b border-gray-100 pb-2">

                      <div className="text-xs text-gray-400 font-bold uppercase font-quicksand">이동 수단</div>

                      <div className="text-sm font-medium text-gray-700 text-right">{selectedDay.logistics?.transport}</div>

                    </div>

                    <div className="flex justify-between items-center">

                      <div className="text-xs text-gray-400 font-bold uppercase font-quicksand">택시 정보</div>

                      <div className="text-sm font-medium text-gray-700 text-right">{selectedDay.logistics?.taxi}</div>

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

          

          {/* 3. Daily Tips Section (New!) */}

          {selectedDay.dailyTips && (

            <div className="bg-yellow-50/80 backdrop-blur-sm rounded-[2.5rem] p-8 shadow-lg border border-yellow-100">

              <h3 className="text-xl font-bold text-yellow-800 mb-6 flex items-center gap-2 font-jua">

                <Star className="w-6 h-6 text-yellow-500 fill-yellow-500" />

                오늘의 여행 꿀팁

              </h3>

              <ul className="space-y-4">

                {selectedDay.dailyTips.map((tip, idx) => (

                  <li key={idx} className="flex items-start gap-3 text-gray-700 font-nsr leading-relaxed">

                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-yellow-200 text-yellow-800 flex items-center justify-center text-xs font-bold mt-0.5">{idx + 1}</span>

                    <span>{tip}</span>

                  </li>

                ))}

              </ul>

            </div>

          )}



          {/* 4. Detailed Itinerary Timeline */}

          <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] p-8 lg:p-10 shadow-xl border border-white/50">

            <h3 className="text-2xl text-gray-900 mb-10 flex items-center gap-3 font-jua">

              <span className={`w-3 h-8 rounded-full ${theme.accent}`}></span>

              오늘의 상세 일정

            </h3>

            

            <div className="space-y-12 relative before:absolute before:inset-0 before:ml-8 md:before:ml-[8.5rem] before:-translate-x-px before:h-full before:border-l-2 before:border-dashed before:border-gray-200">

              {selectedDay.activities.map((activity, idx) => {

                return (

                  <div key={idx} className="relative flex flex-col md:flex-row gap-6 md:gap-10 group">

                    {/* Time Label */}

                    <div className="md:w-24 flex-shrink-0 md:text-right pt-2 z-10 md:bg-transparent">

                      <span className={`inline-block font-black text-xl ${theme.text} tracking-tighter font-quicksand`}>{activity.time}</span>

                    </div>



                    {/* Icon Node */}

                    <div className={`

                      absolute left-8 md:left-[8.5rem] top-2 w-4 h-4 rounded-full border-2 border-white shadow-sm ring-2 ring-offset-2 transition-all duration-300 z-10

                      ${activity.type === 'flight' ? 'bg-sky-400 ring-sky-100' : 

                        activity.type === 'meal' ? 'bg-orange-400 ring-orange-100' : 

                        activity.type === 'rest' ? 'bg-violet-400 ring-violet-100' : 

                        activity.type === 'sightseeing' ? 'bg-emerald-400 ring-emerald-100' : 

                        activity.type === 'shopping' ? 'bg-pink-400 ring-pink-100' : 

                        activity.type === 'info' ? 'bg-indigo-400 ring-indigo-100' : 'bg-gray-400 ring-gray-100'}

                      -translate-x-1/2 group-hover:scale-125

                    `}></div>



                    {/* Content Card */}

                    <div className="flex-1 pl-8 md:pl-0">

                      <div className="bg-white hover:bg-gray-50 rounded-[2rem] p-6 md:p-8 border border-gray-100 hover:shadow-lg transition-all duration-300">

                        <div className="flex items-center gap-2 mb-3">

                          <span className={`px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-gray-50 border border-gray-100 shadow-sm text-gray-500 font-quicksand`}>

                            {activity.type}

                          </span>

                        </div>

                        <h4 className="text-xl font-bold text-gray-900 mb-3 font-jua">{activity.title}</h4>

                        <p className="text-gray-600 leading-relaxed font-medium text-sm md:text-base font-nsr">

                          {activity.desc}

                        </p>

                        {/* Extra details if any (like price for tours) */}

                        {activity.details && (

                           <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500 font-nsr">

                             <div className="flex gap-2 items-center">

                               <Info className="w-4 h-4 text-gray-400" />

                               <span>{activity.details.info}</span>

                             </div>

                             {activity.details.price && (

                               <div className="flex gap-2 items-center mt-1 text-emerald-600 font-bold">

                                 <Wallet className="w-4 h-4" />

                                 <span>{activity.details.price}</span>

                               </div>

                             )}

                           </div>

                        )}

                      </div>

                    </div>

                  </div>

                );

              })}

            </div>

          </div>



          {/* 5. Foodie Guide */}

          {selectedDay.food && (

            <div className={`${theme.bgGradient} rounded-[2.5rem] p-8 lg:p-10 border border-white/50 shadow-lg`}>

              <h3 className={`text-2xl ${theme.text} mb-8 flex items-center gap-3 font-jua`}>

                <Utensils className="w-8 h-8" />

                미식 가이드

              </h3>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {selectedDay.food.mustEat?.map((item, i) => (

                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-6 shadow-sm border border-white/50 hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">

                    <span className="inline-block px-3 py-1 rounded-md bg-orange-100 text-orange-600 text-xs font-bold mb-4 font-quicksand">MUST EAT</span>

                    <h4 className="text-lg text-gray-800 mb-2 font-jua">{item.name}</h4>

                    <p className="text-sm text-gray-600 leading-relaxed font-nsr mb-4">{item.desc}</p>

                    {item.details && (

                      <div className="pt-4 border-t border-gray-100/50 text-xs text-gray-500 font-nsr space-y-1 group-hover:bg-orange-50/50 transition-colors rounded-b-lg -mx-6 -mb-6 p-6">

                        <p className="font-bold text-emerald-600">💰 {item.details.price}</p>

                        {item.details.tips && item.details.tips.length > 0 && (

                           <p>💡 {item.details.tips[0]}</p>

                        )}

                      </div>

                    )}

                  </div>

                ))}

                {selectedDay.food.street?.map((item, i) => (

                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-6 shadow-sm border border-white/50 hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">

                    <span className="inline-block px-3 py-1 rounded-md bg-yellow-100 text-yellow-600 text-xs font-bold mb-4 font-quicksand">STREET FOOD</span>

                    <h4 className="text-lg text-gray-800 mb-2 font-jua">{item.name}</h4>

                    <p className="text-sm text-gray-600 leading-relaxed font-nsr mb-4">{item.desc}</p>

                    {item.details && (

                      <div className="pt-4 border-t border-gray-100/50 text-xs text-gray-500 font-nsr space-y-1 group-hover:bg-yellow-50/50 transition-colors rounded-b-lg -mx-6 -mb-6 p-6">

                        <p className="font-bold text-emerald-600">💰 {item.details.price}</p>

                        {item.details.tips && item.details.tips.length > 0 && (

                           <p>💡 {item.details.tips[0]}</p>

                        )}

                      </div>

                    )}

                  </div>

                ))}

                {selectedDay.food.shop?.map((item, i) => (

                  <div key={i} className="bg-white/80 backdrop-blur-sm rounded-[2rem] p-6 shadow-sm border border-white/50 hover:-translate-y-1 transition-transform duration-300 cursor-pointer group">

                    <span className="inline-block px-3 py-1 rounded-md bg-blue-100 text-blue-600 text-xs font-bold mb-4 font-quicksand">SHOPPING</span>

                    <h4 className="text-lg text-gray-800 mb-2 font-jua">{item.name}</h4>

                    <p className="text-sm text-gray-600 leading-relaxed font-nsr mb-4">{item.desc}</p>

                    {item.details && (

                      <div className="pt-4 border-t border-gray-100/50 text-xs text-gray-500 font-nsr space-y-1 group-hover:bg-blue-50/50 transition-colors rounded-b-lg -mx-6 -mb-6 p-6">

                        <p className="font-bold text-emerald-600">💰 {item.details.price}</p>

                         {item.details.tips && item.details.tips.length > 0 && (

                           <p>💡 {item.details.tips[0]}</p>

                        )}

                      </div>

                    )}

                  </div>

                ))}

              </div>

            </div>

          )}



        </div>

        <div className="h-24"></div>

      </div>

    </div>

  );

};



export default App;