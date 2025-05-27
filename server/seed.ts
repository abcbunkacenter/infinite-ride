import { db } from "./db";
import { users, vehicles } from "@shared/schema";
import { eq } from "drizzle-orm";

const mockOwners = [
  {
    id: "owner_1",
    email: "takeshi.yamamoto@email.com",
    firstName: "Takeshi",
    lastName: "Yamamoto",
    profileImageUrl: "https://example.com/profile1.jpg",
  },
  {
    id: "owner_2", 
    email: "hiroshi.tanaka@email.com",
    firstName: "Hiroshi",
    lastName: "Tanaka",
    profileImageUrl: "https://example.com/profile2.jpg",
  },
  {
    id: "owner_3",
    email: "kenji.sato@email.com", 
    firstName: "Kenji",
    lastName: "Sato",
    profileImageUrl: "https://example.com/profile3.jpg",
  },
  {
    id: "owner_4",
    email: "ryouta.watanabe@email.com",
    firstName: "Ryouta", 
    lastName: "Watanabe",
    profileImageUrl: "https://example.com/profile4.jpg",
  },
];

const mockVehicles = [
  {
    vin: "WBA3C1C53DF123456",
    ownerId: "owner_1",
    make: "Bentley",
    model: "Continental GT",
    year: 2023,
    color: "ミッドナイトブラック",
    category: "luxury" as const,
    description: "究極のラグジュアリーGTカー。英国の職人技と最新技術の融合",
    features: ["レザーインテリア", "21インチホイール", "Naim for Bentleyサウンドシステム", "マッサージシート"],
    images: ["/images/bentley-continental-gt.jpg"],
    dailyRate: "85000",
    location: "東京",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "SCFRMCAW1LGX12345",
    ownerId: "owner_1",
    make: "Aston Martin",
    model: "DB11",
    year: 2022,
    color: "アストンマーティングリーン",
    category: "sports" as const,
    description: "英国の伝統とモダンなパフォーマンスの完璧な組み合わせ",
    features: ["5.2L V12ツインターボ", "カーボンファイバーインテリア", "Bang & Olufsenサウンド", "スポーツプラス"],
    images: ["/images/aston-martin-db11.jpg"],
    dailyRate: "75000",
    location: "東京",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "ZFF82VFA1N0123456",
    ownerId: "owner_2",
    make: "Ferrari",
    model: "F8 Tributo",
    year: 2023,
    color: "ロッソ・コルサ",
    category: "exotic" as const,
    description: "フェラーリの究極のミッドシップスポーツカー。720馬力の圧倒的パワー",
    features: ["3.9L V8ツインターボ", "カーボンファイバーパッケージ", "レーストラックテレメトリー", "可変ダンパー"],
    images: ["/images/ferrari-f8-tributo.jpg"],
    dailyRate: "95000",
    location: "大阪",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "ZFF79ALA8N0123457",
    ownerId: "owner_2",
    make: "Ferrari",
    model: "488 Pista",
    year: 2021,
    color: "ギアロ・モデナ",
    category: "exotic" as const,
    description: "サーキット由来の技術を搭載した究極のフェラーリ",
    features: ["3.9L V8エンジン", "エアロダイナミクスパッケージ", "カーボンファイバーホイール", "レースモード"],
    images: ["/images/ferrari-488-pista.jpg"],
    dailyRate: "105000",
    location: "大阪",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WP0AB2A99NS123456",
    ownerId: "owner_3",
    make: "Porsche",
    model: "911 Turbo S",
    year: 2023,
    color: "ホワイト",
    category: "sports" as const,
    description: "ポルシェの最高峰。究極のパフォーマンスと日常の実用性を両立",
    features: ["3.8L フラット6ツインターボ", "PDK 8速", "4WDシステム", "アダプティブスポーツシート"],
    images: ["/images/porsche-911-turbo-s.jpg"],
    dailyRate: "65000",
    location: "横浜",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WP0AB2A99NS123457",
    ownerId: "owner_3",
    make: "Porsche",
    model: "Taycan Turbo S",
    year: 2023,
    color: "フローズンベリーメタリック",
    category: "luxury" as const,
    description: "ポルシェ初の電気スポーツカー。革新的な技術と伝統的なスポーツカーの魂",
    features: ["800V急速充電", "エアサスペンション", "スポーツクロノパッケージ", "14ウェイパワーシート"],
    images: ["/images/porsche-taycan-turbo-s.jpg"],
    dailyRate: "70000",
    location: "横浜",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WDC2570391A123456",
    ownerId: "owner_4",
    make: "Mercedes-AMG",
    model: "GT 63 S",
    year: 2022,
    color: "マットブラック",
    category: "sports" as const,
    description: "4ドアクーペの究極形。630馬力のハンドクラフトエンジン",
    features: ["4.0L V8 Biturbo", "AMG パフォーマンス4MATIC+", "AMG RIDE CONTROL+", "Burmesterサウンド"],
    images: ["/images/mercedes-amg-gt-63-s.jpg"],
    dailyRate: "60000",
    location: "名古屋",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WBAYF8C50ED123456",
    ownerId: "owner_4",
    make: "BMW",
    model: "M8 Competition",
    year: 2023,
    color: "ストームベイメタリック",
    category: "luxury" as const,
    description: "BMWの最高峰グランドツーリングカー。625馬力の圧倒的パワー",
    features: ["4.4L V8 M TwinPowerターボ", "M xDrive", "M カーボンセラミックブレーキ", "Harman Kardonサウンド"],
    images: ["/images/bmw-m8-competition.jpg"],
    dailyRate: "55000",
    location: "名古屋",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "LP570-4SC12345678",
    ownerId: "owner_1",
    make: "Lamborghini",
    model: "Huracán STO",
    year: 2022,
    color: "アランチョ・アルガス",
    category: "exotic" as const,
    description: "サーキット専用車の血統を受け継ぐストリートリーガル",
    features: ["5.2L V10自然吸気", "4WDステアリング", "カーボンファイバーモノコック", "ALA 2.0"],
    images: ["/images/lamborghini-huracan-sto.jpg"],
    dailyRate: "90000",
    location: "東京",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "JH4NA21691T123456",
    ownerId: "owner_2",
    make: "McLaren",
    model: "720S",
    year: 2021,
    color: "マクラーレンオレンジ",
    category: "exotic" as const,
    description: "マクラーレンの最新テクノロジーを結集したスーパーカー",
    features: ["4.0L V8ツインターボ", "カーボンファイバーモノコック", "アダプティブサスペンション", "アクティブエアロ"],
    images: ["/images/mclaren-720s.jpg"],
    dailyRate: "85000",
    location: "大阪",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WDD2970381A123456",
    ownerId: "owner_3",
    make: "Mercedes-Maybach",
    model: "S 680",
    year: 2023,
    color: "オブシディアンブラック",
    category: "luxury" as const,
    description: "究極のラグジュアリーセダン。最高級の快適性と贅沢な装備",
    features: ["6.0L V12エンジン", "エグゼクティブリアシート", "Burmester 4Dサウンド", "シャンパンクーラー"],
    images: ["/images/maybach-s680.jpg"],
    dailyRate: "75000",
    location: "横浜",
    isAvailable: true,
    isActive: true,
  },
  {
    vin: "WVW1K7AJ8DW123456",
    ownerId: "owner_4",
    make: "Bugatti",
    model: "Chiron",
    year: 2021,
    color: "フレンチレーシングブルー",
    category: "exotic" as const,
    description: "世界最高峰のハイパーカー。1500馬力の圧倒的なパワー",
    features: ["8.0L W16クワッドターボ", "セブンスピードDSG", "カーボンファイバーボディ", "スカイビューパノラマルーフ"],
    images: ["/images/bugatti-chiron.jpg"],
    dailyRate: "200000",
    location: "名古屋",
    isAvailable: true,
    isActive: true,
  }
];

export async function seedDatabase() {
  console.log("🌱 Starting database seeding...");
  
  try {
    // Create owners
    for (const owner of mockOwners) {
      await db.insert(users).values(owner).onConflictDoNothing();
      console.log(`✅ Created owner: ${owner.firstName} ${owner.lastName}`);
    }
    
    // Create vehicles
    for (const vehicle of mockVehicles) {
      await db.insert(vehicles).values(vehicle).onConflictDoNothing();
      console.log(`🚗 Created vehicle: ${vehicle.make} ${vehicle.model} (${vehicle.year})`);
    }
    
    console.log("🎉 Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  }
}

// Run seeding if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase().then(() => process.exit(0)).catch((error) => {
    console.error(error);
    process.exit(1);
  });
}