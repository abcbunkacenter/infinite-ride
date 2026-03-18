export interface EmptyLegDeal {
  id: string;
  fromEN: string;
  fromJA: string;
  fromCode: string;
  toEN: string;
  toJA: string;
  toCode: string;
  departureDateEN: string;
  departureDateJA: string;
  departureTime: string;
  aircraftEN: string;
  aircraftJA: string;
  aircraftTypeEN: string;
  aircraftTypeJA: string;
  seatsAvailable: number;
  totalSeats: number;
  pricePerSeat: number;
  flightDuration: string;
  status: "available" | "limited" | "filling";
  tagsEN: string[];
  tagsJA: string[];
}

export interface DispatchVehicle {
  id: string;
  name: string;
  nameJa: string;
  type: "sedan" | "suv" | "van" | "limousine";
  capacity: number;
  featuresEN: string[];
  featuresJA: string[];
  etaMinutes: number;
  priceBase: number;
  pricePerKm: number;
  available: boolean;
}

export interface DispatchBooking {
  pickupDate: string;
  pickupTime: string;
  pickupLocation: string;
  destinationAirport: string;
  vehicleId: string;
  passengerCount: number;
  luggage: string;
  notes: string;
}

export const emptyLegDeals: EmptyLegDeal[] = [
  {
    id: "el-001",
    fromEN: "Tokyo",
    fromJA: "東京",
    fromCode: "HND",
    toEN: "Amami-Ōshima",
    toJA: "奄美大島",
    toCode: "ASJ",
    departureDateEN: "Sun, Mar 22, 2026",
    departureDateJA: "2026年3月22日（日）",
    departureTime: "09:30",
    aircraftEN: "HondaJet Elite",
    aircraftJA: "ホンダジェット エリート",
    aircraftTypeEN: "Light Jet",
    aircraftTypeJA: "ライトジェット",
    seatsAvailable: 4,
    totalSeats: 6,
    pricePerSeat: 148000,
    flightDuration: "1h 55m",
    status: "limited",
    tagsEN: ["Non-stop", "Popular Route"],
    tagsJA: ["直行便", "人気路線"],
  },
  {
    id: "el-002",
    fromEN: "Osaka",
    fromJA: "大阪",
    fromCode: "ITM",
    toEN: "Amami-Ōshima",
    toJA: "奄美大島",
    toCode: "ASJ",
    departureDateEN: "Tue, Mar 24, 2026",
    departureDateJA: "2026年3月24日（火）",
    departureTime: "11:00",
    aircraftEN: "Cessna Citation CJ3+",
    aircraftJA: "セスナ サイテーション CJ3+",
    aircraftTypeEN: "Light Jet",
    aircraftTypeJA: "ライトジェット",
    seatsAvailable: 7,
    totalSeats: 9,
    pricePerSeat: 132000,
    flightDuration: "1h 40m",
    status: "available",
    tagsEN: ["Seats Available"],
    tagsJA: ["空席多め"],
  },
  {
    id: "el-003",
    fromEN: "Fukuoka",
    fromJA: "福岡",
    fromCode: "FUK",
    toEN: "Amami-Ōshima",
    toJA: "奄美大島",
    toCode: "ASJ",
    departureDateEN: "Thu, Mar 26, 2026",
    departureDateJA: "2026年3月26日（木）",
    departureTime: "14:15",
    aircraftEN: "Embraer Phenom 300",
    aircraftJA: "エンブラエル フェノム 300",
    aircraftTypeEN: "Light Jet",
    aircraftTypeJA: "ライトジェット",
    seatsAvailable: 2,
    totalSeats: 10,
    pricePerSeat: 118000,
    flightDuration: "1h 10m",
    status: "filling",
    tagsEN: ["Few Seats Left", "Value"],
    tagsJA: ["残席わずか", "お得"],
  },
  {
    id: "el-004",
    fromEN: "Tokyo",
    fromJA: "東京",
    fromCode: "HND",
    toEN: "Sapporo",
    toJA: "札幌",
    toCode: "CTS",
    departureDateEN: "Sat, Mar 28, 2026",
    departureDateJA: "2026年3月28日（土）",
    departureTime: "08:00",
    aircraftEN: "HondaJet Elite",
    aircraftJA: "ホンダジェット エリート",
    aircraftTypeEN: "Light Jet",
    aircraftTypeJA: "ライトジェット",
    seatsAvailable: 5,
    totalSeats: 6,
    pricePerSeat: 98000,
    flightDuration: "1h 30m",
    status: "available",
    tagsEN: ["Weekend Flight"],
    tagsJA: ["週末便"],
  },
  {
    id: "el-005",
    fromEN: "Naha",
    fromJA: "那覇",
    fromCode: "OKA",
    toEN: "Ishigaki",
    toJA: "石垣島",
    toCode: "ISG",
    departureDateEN: "Sun, Mar 29, 2026",
    departureDateJA: "2026年3月29日（日）",
    departureTime: "16:00",
    aircraftEN: "Cessna Citation Mustang",
    aircraftJA: "セスナ サイテーション マスタング",
    aircraftTypeEN: "Very Light Jet",
    aircraftTypeJA: "超軽量ジェット",
    seatsAvailable: 3,
    totalSeats: 4,
    pricePerSeat: 88000,
    flightDuration: "0h 45m",
    status: "limited",
    tagsEN: ["Island Hop", "Evening"],
    tagsJA: ["島間移動", "夕刻便"],
  },
  {
    id: "el-006",
    fromEN: "Nagoya",
    fromJA: "名古屋",
    fromCode: "NGO",
    toEN: "Kagoshima",
    toJA: "鹿児島",
    toCode: "KOJ",
    departureDateEN: "Thu, Apr 2, 2026",
    departureDateJA: "2026年4月2日（木）",
    departureTime: "10:45",
    aircraftEN: "Embraer Phenom 300",
    aircraftJA: "エンブラエル フェノム 300",
    aircraftTypeEN: "Light Jet",
    aircraftTypeJA: "ライトジェット",
    seatsAvailable: 8,
    totalSeats: 10,
    pricePerSeat: 112000,
    flightDuration: "1h 25m",
    status: "available",
    tagsEN: ["Spacious"],
    tagsJA: ["ゆとりあり"],
  },
];

export interface ServiceClass {
  id: "executive-sedan" | "luxury-van" | "grand-cabin";
  nameEN: string;
  nameJA: string;
  subtitleEN: string;
  subtitleJA: string;
  maxPax: number;
  maxLuggage: number;
  estimateFromJPY: number;
  estimateNoteEN: string;
  estimateNoteJA: string;
  featuresEN: string[];
  featuresJA: string[];
  vehicleExamplesEN: string;
  vehicleExamplesJA: string;
}

export const serviceClasses: ServiceClass[] = [
  {
    id: "executive-sedan",
    nameEN: "Executive Sedan",
    nameJA: "エグゼクティブ セダン",
    subtitleEN: "Understated precision for solo or paired travel",
    subtitleJA: "少人数の静謐な移動",
    maxPax: 3,
    maxLuggage: 3,
    estimateFromJPY: 25000,
    estimateNoteEN: "Estimate from ¥25,000",
    estimateNoteJA: "¥25,000〜（目安）",
    featuresEN: [
      "Privacy partition",
      "Chilled still water",
      "Climate-controlled cabin",
      "Silent ride",
    ],
    featuresJA: [
      "プライバシー仕切り",
      "冷水サービス",
      "温度管理キャビン",
      "静粛走行",
    ],
    vehicleExamplesEN: "Mercedes-Benz S-Class · Lexus LS",
    vehicleExamplesJA: "メルセデス・ベンツ Sクラス · レクサス LS",
  },
  {
    id: "luxury-van",
    nameEN: "Luxury Van",
    nameJA: "ラグジュアリー バン",
    subtitleEN: "Individual lounge seating for groups",
    subtitleJA: "グループ向けラウンジ仕様",
    maxPax: 6,
    maxLuggage: 8,
    estimateFromJPY: 38000,
    estimateNoteEN: "Estimate from ¥38,000",
    estimateNoteJA: "¥38,000〜（目安）",
    featuresEN: [
      "Full-length partition",
      "Individual reclining seats",
      "8K rear monitor",
      "USB-C all seats",
    ],
    featuresJA: [
      "フルパーティション",
      "独立リクライニングシート",
      "8Kリアモニター",
      "全席USB-C",
    ],
    vehicleExamplesEN: "Lexus LM 500h · Alphard Executive",
    vehicleExamplesJA: "レクサス LM 500h · アルファード エグゼクティブ",
  },
  {
    id: "grand-cabin",
    nameEN: "Grand Cabin",
    nameJA: "グランド キャビン",
    subtitleEN: "Bespoke cabin for ceremonies and group arrivals",
    subtitleJA: "セレモニー・グループ送迎専用",
    maxPax: 10,
    maxLuggage: 14,
    estimateFromJPY: 58000,
    estimateNoteEN: "Estimate from ¥58,000",
    estimateNoteJA: "¥58,000〜（目安）",
    featuresEN: [
      "White glove arrival service",
      "Butler on board",
      "Bespoke interior",
      "Airport meet & greet",
    ],
    featuresJA: [
      "白手袋出迎えサービス",
      "バトラー同乗",
      "ビスポーク内装",
      "空港出迎え付き",
    ],
    vehicleExamplesEN: "Custom Grand Cabin · Toyota Granace",
    vehicleExamplesJA: "カスタム グランドキャビン · トヨタ グランエース",
  },
];

export const dispatchVehicles: DispatchVehicle[] = [
  {
    id: "dv-001",
    name: "Mercedes-Benz S-Class",
    nameJa: "メルセデス・ベンツ Sクラス",
    type: "sedan",
    capacity: 3,
    featuresEN: ["Executive Seating", "Refrigerator", "Privacy Glass", "Seat Massage"],
    featuresJA: ["エグゼクティブシート", "冷蔵庫完備", "遮光ガラス", "シートマッサージ"],
    etaMinutes: 12,
    priceBase: 25000,
    pricePerKm: 450,
    available: true,
  },
  {
    id: "dv-002",
    name: "Lexus LM 500h",
    nameJa: "レクサス LM 500h",
    type: "van",
    capacity: 4,
    featuresEN: ["Premium Lounge", "Individual Seats", "Privacy Partition", "8K Monitor"],
    featuresJA: ["プレミアムラウンジ仕様", "独立シート", "仕切りパーティション", "8K液晶モニター"],
    etaMinutes: 18,
    priceBase: 32000,
    pricePerKm: 520,
    available: true,
  },
  {
    id: "dv-003",
    name: "BMW 7 Series",
    nameJa: "BMW 7シリーズ",
    type: "sedan",
    capacity: 3,
    featuresEN: ["Reclining Seats", "Ambient Sound", "Wi-Fi", "Drink Service"],
    featuresJA: ["リクライニングシート", "環境音システム", "Wi-Fi完備", "ドリンクサービス"],
    etaMinutes: 8,
    priceBase: 22000,
    pricePerKm: 420,
    available: true,
  },
  {
    id: "dv-004",
    name: "Toyota Alphard Executive",
    nameJa: "トヨタ アルファード エグゼクティブ",
    type: "van",
    capacity: 6,
    featuresEN: ["Large Luggage Capacity", "Seats 6", "Spacious Interior", "USB Charging All Seats"],
    featuresJA: ["大型荷物対応", "6名乗車可", "広々空間", "USB充電全席"],
    etaMinutes: 22,
    priceBase: 28000,
    pricePerKm: 480,
    available: false,
  },
];

export const airports = [
  { code: "HND", nameEN: "Haneda Airport (Tokyo Intl.)", nameJA: "羽田空港（東京国際）" },
  { code: "NRT", nameEN: "Narita International Airport", nameJA: "成田国際空港" },
  { code: "ITM", nameEN: "Osaka (Itami) Airport", nameJA: "大阪（伊丹）空港" },
  { code: "KIX", nameEN: "Kansai International Airport", nameJA: "関西国際空港" },
  { code: "FUK", nameEN: "Fukuoka Airport", nameJA: "福岡空港" },
  { code: "CTS", nameEN: "New Chitose Airport (Sapporo)", nameJA: "新千歳空港（札幌）" },
  { code: "OKA", nameEN: "Naha Airport", nameJA: "那覇空港" },
  { code: "NGO", nameEN: "Chubu Centrair International Airport", nameJA: "中部国際空港（セントレア）" },
  { code: "ASJ", nameEN: "Amami Airport", nameJA: "奄美空港" },
  { code: "KOJ", nameEN: "Kagoshima Airport", nameJA: "鹿児島空港" },
];

export const aircraftTypeFiltersEN = ["All", "Light Jet", "Very Light Jet"];
export const aircraftTypeFiltersJA = ["すべて", "ライトジェット", "超軽量ジェット"];

export const routeFiltersEN = ["All", "To Amami-Ōshima", "From Tokyo", "From Osaka", "From Fukuoka"];
export const routeFiltersJA = ["すべて", "奄美大島行き", "東京発", "大阪発", "福岡発"];

export const serviceAreasEN = [
  "Tokyo / Kanagawa",
  "Osaka / Kyoto / Kobe",
  "Fukuoka",
  "Nagoya",
  "Sapporo",
  "Naha / Okinawa Main Island",
];
export const serviceAreasJA = [
  "東京・神奈川エリア",
  "大阪・京都・神戸エリア",
  "福岡エリア",
  "名古屋エリア",
  "札幌エリア",
  "那覇・沖縄本島",
];
