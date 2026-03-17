export interface EmptyLegDeal {
  id: string;
  from: string;
  fromCode: string;
  to: string;
  toCode: string;
  departureDate: string;
  departureTime: string;
  aircraft: string;
  aircraftType: string;
  seatsAvailable: number;
  totalSeats: number;
  pricePerSeat: number;
  flightDuration: string;
  status: "available" | "limited" | "filling";
  tags: string[];
}

export interface DispatchVehicle {
  id: string;
  name: string;
  nameJa: string;
  type: "sedan" | "suv" | "van" | "limousine";
  capacity: number;
  features: string[];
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
    from: "東京",
    fromCode: "HND",
    to: "奄美大島",
    toCode: "ASJ",
    departureDate: "2026年3月22日（日）",
    departureTime: "09:30",
    aircraft: "ホンダジェット エリート",
    aircraftType: "ライトジェット",
    seatsAvailable: 4,
    totalSeats: 6,
    pricePerSeat: 148000,
    flightDuration: "1h 55m",
    status: "limited",
    tags: ["直行便", "人気路線"],
  },
  {
    id: "el-002",
    from: "大阪",
    fromCode: "ITM",
    to: "奄美大島",
    toCode: "ASJ",
    departureDate: "2026年3月24日（火）",
    departureTime: "11:00",
    aircraft: "セスナ サイテーション CJ3+",
    aircraftType: "ライトジェット",
    seatsAvailable: 7,
    totalSeats: 9,
    pricePerSeat: 132000,
    flightDuration: "1h 40m",
    status: "available",
    tags: ["空席多め"],
  },
  {
    id: "el-003",
    from: "福岡",
    fromCode: "FUK",
    to: "奄美大島",
    toCode: "ASJ",
    departureDate: "2026年3月26日（木）",
    departureTime: "14:15",
    aircraft: "エンブラエル フェノム 300",
    aircraftType: "ライトジェット",
    seatsAvailable: 2,
    totalSeats: 10,
    pricePerSeat: 118000,
    flightDuration: "1h 10m",
    status: "filling",
    tags: ["残席わずか", "お得"],
  },
  {
    id: "el-004",
    from: "東京",
    fromCode: "HND",
    to: "札幌",
    toCode: "CTS",
    departureDate: "2026年3月28日（土）",
    departureTime: "08:00",
    aircraft: "ホンダジェット エリート",
    aircraftType: "ライトジェット",
    seatsAvailable: 5,
    totalSeats: 6,
    pricePerSeat: 98000,
    flightDuration: "1h 30m",
    status: "available",
    tags: ["週末便"],
  },
  {
    id: "el-005",
    from: "那覇",
    fromCode: "OKA",
    to: "石垣島",
    toCode: "ISG",
    departureDate: "2026年3月29日（日）",
    departureTime: "16:00",
    aircraft: "セスナ サイテーション マスタング",
    aircraftType: "超軽量ジェット",
    seatsAvailable: 3,
    totalSeats: 4,
    pricePerSeat: 88000,
    flightDuration: "0h 45m",
    status: "limited",
    tags: ["島間移動", "夕刻便"],
  },
  {
    id: "el-006",
    from: "名古屋",
    fromCode: "NGO",
    to: "鹿児島",
    toCode: "KOJ",
    departureDate: "2026年4月2日（木）",
    departureTime: "10:45",
    aircraft: "エンブラエル フェノム 300",
    aircraftType: "ライトジェット",
    seatsAvailable: 8,
    totalSeats: 10,
    pricePerSeat: 112000,
    flightDuration: "1h 25m",
    status: "available",
    tags: ["ゆとりあり"],
  },
];

export const dispatchVehicles: DispatchVehicle[] = [
  {
    id: "dv-001",
    name: "Mercedes-Benz S-Class",
    nameJa: "メルセデス・ベンツ Sクラス",
    type: "sedan",
    capacity: 3,
    features: ["エグゼクティブシート", "冷蔵庫完備", "遮光ガラス", "シートマッサージ"],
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
    features: ["プレミアムラウンジ仕様", "独立シート", "仕切りパーティション", "8K液晶モニター"],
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
    features: ["リクライニングシート", "環境音システム", "Wi-Fi完備", "ドリンクサービス"],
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
    features: ["大型荷物対応", "6名乗車可", "広々空間", "USB充電全席"],
    etaMinutes: 22,
    priceBase: 28000,
    pricePerKm: 480,
    available: false,
  },
];

export const airports = [
  { code: "HND", name: "羽田空港（東京国際）" },
  { code: "NRT", name: "成田国際空港" },
  { code: "ITM", name: "大阪（伊丹）空港" },
  { code: "KIX", name: "関西国際空港" },
  { code: "FUK", name: "福岡空港" },
  { code: "CTS", name: "新千歳空港（札幌）" },
  { code: "OKA", name: "那覇空港" },
  { code: "NGO", name: "中部国際空港（セントレア）" },
  { code: "ASJ", name: "奄美空港" },
  { code: "KOJ", name: "鹿児島空港" },
];

export const aircraftTypeFilters = [
  "すべて",
  "ライトジェット",
  "超軽量ジェット",
];

export const routeFilters = [
  "すべて",
  "奄美大島行き",
  "東京発",
  "大阪発",
  "福岡発",
];
