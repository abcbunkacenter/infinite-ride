export type Language = "EN" | "JA" | "PARALLEL";

export type TranslationKey = keyof typeof translations;

export const translations = {
  // ── Navigation ──────────────────────────────────────────────
  nav_brand: {
    EN: "Infinite Rides",
    JA: "インフェネットライド",
  },
  nav_how_it_works: {
    EN: "How It Works",
    JA: "仕組み",
  },
  nav_browse_cars: {
    EN: "Browse Vehicles",
    JA: "車両一覧を見る",
  },
  nav_private_aircraft: {
    EN: "Sky Limousine",
    JA: "空のリムジン",
  },
  nav_air_passage: {
    EN: "Air Passage",
    JA: "エアパッセージ",
  },
  nav_invitation: {
    EN: "Join the Circle",
    JA: "クラブ参加",
  },
  nav_sign_in: {
    EN: "Sign In",
    JA: "サインイン",
  },
  nav_sign_out: {
    EN: "Sign Out",
    JA: "サインアウト",
  },
  nav_home: {
    EN: "Home",
    JA: "ホーム",
  },
  nav_owner_dashboard: {
    EN: "Owner Dashboard",
    JA: "オーナーダッシュボード",
  },
  nav_member_portal: {
    EN: "Member Portal",
    JA: "メンバーポータル",
  },
  nav_logged_in_as: {
    EN: "Signed in as:",
    JA: "ログイン中:",
  },
  nav_login: {
    EN: "Login",
    JA: "ログイン",
  },
  nav_logout: {
    EN: "Logout",
    JA: "ログアウト",
  },

  // ── Language switcher ────────────────────────────────────────
  lang_english: {
    EN: "English",
    JA: "英語",
  },
  lang_japanese: {
    EN: "Japanese",
    JA: "日本語",
  },
  lang_parallel: {
    EN: "EN｜JA",
    JA: "EN｜JA",
  },

  // ── Landing – Hero ───────────────────────────────────────────
  landing_hero_title_1: {
    EN: "The Ultimate",
    JA: "極上の",
  },
  landing_hero_title_2: {
    EN: "Automotive Experience",
    JA: "自動車体験",
  },
  landing_hero_subtitle: {
    EN: "Join the most exclusive luxury vehicle sharing community. Drive extraordinary cars and share your passion for the automotive arts.",
    JA: "最も排他的な高級車シェアリングコミュニティに参加しませんか。非凡な車両を運転し、自動車への情熱を共有しましょう。",
  },
  landing_hero_cta_invitation: {
    EN: "Enter Invitation Code",
    JA: "招待コードを入力",
  },
  landing_hero_cta_register: {
    EN: "Register a Vehicle",
    JA: "車両を登録",
  },

  // ── Landing – How It Works ───────────────────────────────────
  landing_hiw_title: {
    EN: "How Infinite Rides Works",
    JA: "インフェネットライドの仕組み",
  },
  landing_hiw_subtitle: {
    EN: "Two extraordinary communities united by a shared devotion to automotive excellence",
    JA: "自動車への情熱で結ばれた2つの特別なコミュニティ",
  },
  landing_hiw_owner_title: {
    EN: "Vehicle Owners",
    JA: "車両オーナー",
  },
  landing_hiw_owner_subtitle: {
    EN: "Share your prized vehicles and receive the gratitude of the shrine",
    JA: "高級車をシェアして特別な報酬を獲得しましょう",
  },
  landing_hiw_owner_step1_title: {
    EN: "Register Your Vehicle",
    JA: "車両を登録",
  },
  landing_hiw_owner_step1_desc: {
    EN: "List your luxury or sports car in our exclusive, curated fleet",
    JA: "高級車やスポーツカーを私たちの特別なフリートに登録",
  },
  landing_hiw_owner_step2_title: {
    EN: "Manage Reservations",
    JA: "予約管理",
  },
  landing_hiw_owner_step2_desc: {
    EN: "Control when and where your vehicle is available to patrons",
    JA: "車両の利用可能な時期と場所をコントロール",
  },
  landing_hiw_owner_step3_title: {
    EN: "Receive Rewards",
    JA: "報酬を獲得",
  },
  landing_hiw_owner_step3_desc: {
    EN: "Accumulate points and special membership privileges in return",
    JA: "ポイントと特別なメンバー特典を蓄積",
  },
  landing_hiw_owner_btn: {
    EN: "Owner Dashboard",
    JA: "オーナーダッシュボード",
  },
  landing_hiw_member_title: {
    EN: "Members",
    JA: "メンバー",
  },
  landing_hiw_member_subtitle: {
    EN: "Experience extraordinary vehicles on special occasions",
    JA: "特別な機会に非凡な車両を体験しましょう",
  },
  landing_hiw_member_step1_title: {
    EN: "Receive an Invitation",
    JA: "招待を受ける",
  },
  landing_hiw_member_step1_desc: {
    EN: "Receive a special invitation code from an existing member",
    JA: "既存メンバーから特別な招待コードを受け取る",
  },
  landing_hiw_member_step2_title: {
    EN: "Browse the Fleet",
    JA: "フリートを閲覧",
  },
  landing_hiw_member_step2_desc: {
    EN: "Explore our carefully curated collection of magnificent vehicles",
    JA: "厳選された高級車コレクションを探索",
  },
  landing_hiw_member_step3_title: {
    EN: "Reserve an Experience",
    JA: "体験を予約",
  },
  landing_hiw_member_step3_desc: {
    EN: "Reserve your dream vehicle for an unforgettable journey",
    JA: "忘れられない旅のために夢の車両を予約",
  },
  landing_hiw_member_btn: {
    EN: "Member Portal",
    JA: "メンバーポータル",
  },

  // ── Landing – Featured Fleet ──────────────────────────────────
  landing_fleet_title: {
    EN: "Featured",
    JA: "注目の",
  },
  landing_fleet_title_accent: {
    EN: "Fleet",
    JA: "フリート",
  },
  landing_fleet_subtitle: {
    EN: "Discover extraordinary vehicles from our exclusive patron community",
    JA: "排他的なコミュニティから非凡な車両を発見しましょう",
  },
  landing_fleet_year: {
    EN: "Year",
    JA: "年式",
  },
  landing_fleet_location: {
    EN: "Location",
    JA: "所在地",
  },
  landing_fleet_rating: {
    EN: "Owner Rating",
    JA: "オーナー評価",
  },
  landing_fleet_view_details: {
    EN: "View Details",
    JA: "詳細を見る",
  },
  landing_fleet_explore_all: {
    EN: "Explore Full Fleet",
    JA: "全フリートを探索",
  },

  // ── Landing – Private Aircraft ────────────────────────────────
  landing_aircraft_badge: {
    EN: "Phase 2: A New Dimension",
    JA: "Phase 2: 新たな次元へ",
  },
  landing_aircraft_title_1: {
    EN: "Soaring the Skies,",
    JA: "空を駆ける",
  },
  landing_aircraft_title_2: {
    EN: "Infinite Journeys",
    JA: "無限の旅路",
  },
  landing_aircraft_p1: {
    EN: "In 2025, Infinite Rides transcended the realm of luxury vehicle sharing and evolved into Japan's ultimate mobility experience platform.",
    JA: "2025年、Infinity Rideは単なる高級車シェアリングを超越し、日本における究極の移動体験プラットフォームへと進化しました。",
  },
  landing_aircraft_p2: {
    EN: "The Sky Limousine shuttle service — centered on the secret sanctuary \"Jokeiu-otoko no An\" on Amami Ōshima — has commenced. A complete journey from your doorstep to this remarkable paradise.",
    JA: "奄美大島の秘境「叙兄雨男の庵」を中心とした空のリムジン・シャトルサービスが始動。あなたの居場所から、この特別な楽園へと導く完全なる旅の体験。",
  },
  landing_aircraft_p3: {
    EN: "Morning: arrive at the airport in a Tokyo luxury car. Afternoon: breathe the pure air of Jokeiu-otoko no An. Evening: board the Sky Limousine once more toward your next destination. This is the true \"Infinite Mobility Experience.\"",
    JA: "朝は東京の高級車で空港へ、昼は叙兄雨男の庵の清らかな空気を満喫し、夕刻には再び空のリムジンで次の目的地へ。これが、真の「無限の移動体験」です。",
  },
  landing_aircraft_cta_jet: {
    EN: "Private Jet Experience",
    JA: "プライベートジェット体験",
  },
  landing_aircraft_cta_fleet: {
    EN: "View Luxury Fleet",
    JA: "高級車フリートを見る",
  },
  landing_aircraft_resort_title: {
    EN: "Jokeiu-otoko no An",
    JA: "叙兄雨男の庵",
  },
  landing_aircraft_resort_sub: {
    EN: "A Hidden Paradise in the Southern Isles",
    JA: "信州の隠れた楽園",
  },
  landing_aircraft_feature_integrated: {
    EN: "Fully Integrated Service",
    JA: "完全統合サービス",
  },
  landing_aircraft_feature_integrated_desc: {
    EN: "Luxury car pickup → Private jet → Resort arrival — a seamless mobility experience, guaranteed.",
    JA: "高級車でのお迎え → プライベートジェット → リゾート到着まで、シームレスな移動体験をお約束します。",
  },
  landing_aircraft_5star: {
    EN: "5-Star Private Suites",
    JA: "5つ星プライベートスイート",
  },
  landing_aircraft_capacity: {
    EN: "Exclusive hire for up to 12 guests",
    JA: "最大12名様まで貸切可能",
  },
  landing_aircraft_concierge: {
    EN: "24-Hour Concierge",
    JA: "24時間コンシェルジュ",
  },

  // ── Landing – Stats / Join ────────────────────────────────────
  landing_stats_title: {
    EN: "Join the Circle",
    JA: "サークルに参加",
  },
  landing_stats_subtitle: {
    EN: "An invitation-only membership. Enter your code to unlock access to the world's finest vehicles.",
    JA: "招待のみの特別なメンバーシップ。コードを入力して世界最高の車両へのアクセスを解除してください。",
  },
  landing_stats_cta: {
    EN: "Enter Invitation Code",
    JA: "招待コードを入力",
  },
  landing_stats_members: {
    EN: "Exclusive Members",
    JA: "特別メンバー",
  },
  landing_stats_vehicles: {
    EN: "Luxury Vehicles",
    JA: "高級車両",
  },
  landing_stats_cities: {
    EN: "Cities Worldwide",
    JA: "世界の都市",
  },

  // ── Landing – Contact ────────────────────────────────────────
  landing_contact_title: {
    EN: "Contact",
    JA: "お問い合わせ",
  },
  landing_contact_subtitle: {
    EN: "Our concierge is standing by to receive your inquiry",
    JA: "コンシェルジュがお問い合わせをお待ちしております",
  },
  landing_contact_name: {
    EN: "Your Name",
    JA: "お名前",
  },
  landing_contact_email: {
    EN: "Email Address",
    JA: "メールアドレス",
  },
  landing_contact_message: {
    EN: "Your Message",
    JA: "メッセージ",
  },
  landing_contact_send: {
    EN: "Send Message",
    JA: "送信する",
  },
  landing_contact_address: {
    EN: "Kikuta Station, Katori Shrine Entrance",
    JA: "菊田駅香取神宮前",
  },
  landing_contact_hours: {
    EN: "Mon–Sun  9:00 AM – 8:00 PM",
    JA: "月〜日  9:00 – 20:00",
  },
  landing_footer_copy: {
    EN: "© 2024 Infinite Rides Co., Ltd. All rights reserved.",
    JA: "© 2024 インフィニティライド株式会社。全著作権所有。",
  },

  // ── Home ─────────────────────────────────────────────────────
  home_welcome: {
    EN: "Welcome back,",
    JA: "おかえりなさい、",
  },
  home_member_default: {
    EN: "Patron",
    JA: "御方",
  },
  home_subtitle: {
    EN: "Your gateway to extraordinary automotive experiences",
    JA: "非凡な自動車体験への扉",
  },
  home_points: {
    EN: "Your Points",
    JA: "ポイント残高",
  },
  home_available_vehicles: {
    EN: "Available Vehicles",
    JA: "利用可能車両",
  },
  home_member_tier: {
    EN: "Member Tier",
    JA: "会員ランク",
  },
  home_community: {
    EN: "Community",
    JA: "コミュニティ",
  },
  home_browse_book: {
    EN: "Browse & Book",
    JA: "車両を探す・予約",
  },
  home_browse_book_desc: {
    EN: "Explore our exclusive fleet of luxury vehicles and book your next extraordinary experience.",
    JA: "厳選された高級車フリートを探索し、次の特別な体験をご予約ください。",
  },
  home_owner_dashboard: {
    EN: "Owner Dashboard",
    JA: "オーナーダッシュボード",
  },
  home_owner_dashboard_desc: {
    EN: "Manage your vehicles, track earnings, and monitor your fleet performance.",
    JA: "車両の管理、収益の確認、フリートのパフォーマンスを把握しましょう。",
  },
  home_become_owner: {
    EN: "Become an Owner",
    JA: "オーナーになる",
  },
  home_become_owner_desc: {
    EN: "Share your luxury vehicle with our exclusive community and earn rewards.",
    JA: "あなたの高級車をコミュニティでシェアし、特別な報酬を受け取りましょう。",
  },
  home_list_vehicle: {
    EN: "List Your Vehicle",
    JA: "車両を掲載する",
  },
  home_featured_vehicles: {
    EN: "Featured",
    JA: "注目の",
  },
  home_featured_vehicles_accent: {
    EN: "Vehicles",
    JA: "車両",
  },
  home_view_all: {
    EN: "View All",
    JA: "すべて見る",
  },
  home_per_day: {
    EN: "/day",
    JA: "/日",
  },
  home_view_details: {
    EN: "View Details",
    JA: "詳細を見る",
  },

  // ── How It Works ─────────────────────────────────────────────
  hiw_hero_title: {
    EN: "How It Works",
    JA: "仕組み",
  },
  hiw_hero_subtitle: {
    EN: "An invitation-only premium membership club\nA new standard in luxury vehicle sharing",
    JA: "招待制プレミアムメンバーシップクラブ\n高級車両シェアリングの新しいスタンダード",
  },
  hiw_membership_title: {
    EN: "Membership",
    JA: "メンバーシップ",
  },
  hiw_membership_title_accent: {
    EN: "System",
    JA: "システム",
  },
  hiw_membership_subtitle: {
    EN: "Infinite Rides is an invitation-only luxury vehicle sharing club, open solely to carefully selected members",
    JA: "Infinity Rideは厳選されたメンバーのみが参加できる、招待制の高級車両シェアリングクラブです",
  },
  hiw_invite_only_title: {
    EN: "Invitation Only",
    JA: "招待制",
  },
  hiw_invite_only_desc: {
    EN: "Entry is possible only with an invitation code from an existing member — a rigorous system that preserves quality and trust",
    JA: "既存メンバーからの招待コードでのみ参加可能。品質と信頼性を保つ厳格な入会システム",
  },
  hiw_accountability_title: {
    EN: "Accountability System",
    JA: "責任システム",
  },
  hiw_accountability_desc: {
    EN: "The inviting member bears responsibility for the conduct of those they invite, maintaining community trust and quality",
    JA: "招待者が被招待者の行動に責任を持つ。コミュニティの信頼と品質を維持",
  },
  hiw_screening_title: {
    EN: "Rigorous Screening",
    JA: "厳格な審査",
  },
  hiw_screening_desc: {
    EN: "All members are approved through identity verification and credit checks — guaranteeing the highest level of security",
    JA: "全メンバーは身元確認と信用調査を経て承認。最高レベルのセキュリティを保証",
  },
  hiw_flow_title: {
    EN: "How to Use",
    JA: "利用の流れ",
  },
  hiw_member_flow_title: {
    EN: "Members (Vehicle Users)",
    JA: "メンバー（車両利用者）",
  },
  hiw_member_step1_title: {
    EN: "Obtain an Invitation Code",
    JA: "招待コード取得",
  },
  hiw_member_step1_desc: {
    EN: "Receive an invitation code from an existing member",
    JA: "既存メンバーから招待コードを受け取る",
  },
  hiw_member_step2_title: {
    EN: "Identity Verification & Screening",
    JA: "身元確認・審査",
  },
  hiw_member_step2_desc: {
    EN: "Rigorous screening by driver's license, government ID, and credit check",
    JA: "運転免許証、身分証明書、信用調査による厳格な審査",
  },
  hiw_member_step3_title: {
    EN: "Member Approved",
    JA: "メンバー承認",
  },
  hiw_member_step3_desc: {
    EN: "After passing the screening, your registration as an official member is complete",
    JA: "審査通過後、正式メンバーとして登録完了",
  },
  hiw_member_step4_title: {
    EN: "Begin Using Vehicles",
    JA: "車両利用開始",
  },
  hiw_member_step4_desc: {
    EN: "Access begins to the premium fleet",
    JA: "プレミアムフリートへのアクセス開始",
  },
  hiw_owner_flow_title: {
    EN: "Owners (Vehicle Providers)",
    JA: "オーナー（車両提供者）",
  },
  hiw_owner_step1_title: {
    EN: "Vehicle Registration",
    JA: "車両登録",
  },
  hiw_owner_step1_desc: {
    EN: "Register the details of your vehicle",
    JA: "所有車両の詳細情報を登録",
  },
  hiw_owner_step2_title: {
    EN: "Vehicle Inspection",
    JA: "車両審査",
  },
  hiw_owner_step2_desc: {
    EN: "Quality, safety, and insurance status of the vehicle are verified",
    JA: "車両の品質、安全性、保険状況を確認",
  },
  hiw_owner_step3_title: {
    EN: "Added to Fleet",
    JA: "フリート追加",
  },
  hiw_owner_step3_desc: {
    EN: "Upon approval, your vehicle is listed in the premium fleet",
    JA: "承認後、プレミアムフリートに掲載",
  },
  hiw_owner_step4_title: {
    EN: "Begin Earning",
    JA: "収益開始",
  },
  hiw_owner_step4_desc: {
    EN: "Vehicle usage fees and points accumulation begin",
    JA: "車両利用料とポイント獲得開始",
  },
  hiw_safety_title: {
    EN: "Safety",
    JA: "安全と",
  },
  hiw_safety_title_accent: {
    EN: "& Trust",
    JA: "信頼",
  },
  hiw_safety_subtitle: {
    EN: "Protecting members and owners with the highest level of security and reliability",
    JA: "最高レベルのセキュリティと信頼性でメンバーとオーナーを保護",
  },
  hiw_insurance_title: {
    EN: "Full Insurance Coverage",
    JA: "完全保険保証",
  },
  hiw_insurance_desc: {
    EN: "Comprehensive insurance applied to all vehicles. Full coverage in case of accident or incident",
    JA: "全車両に包括的な保険を適用。事故やトラブル時も完全保証で安心",
  },
  hiw_identity_title: {
    EN: "Identity Verification System",
    JA: "身元確認システム",
  },
  hiw_identity_desc: {
    EN: "Multi-layer authentication by driver's license, My Number card, and credit information",
    JA: "運転免許証、マイナンバーカード、信用情報による多層認証",
  },
  hiw_responsibility_title: {
    EN: "Responsibility System",
    JA: "責任者制度",
  },
  hiw_responsibility_desc: {
    EN: "Inviters bear responsibility for the conduct of those they invite, maintaining community quality",
    JA: "招待者が被招待者の行動に責任。コミュニティの質を維持",
  },
  hiw_rating_title: {
    EN: "Rating System",
    JA: "評価システム",
  },
  hiw_rating_desc: {
    EN: "Mutual evaluation after each use builds a high-trust community",
    JA: "利用後の相互評価で信頼性の高いコミュニティを構築",
  },
  hiw_quality_title: {
    EN: "Vehicle Quality Control",
    JA: "車両品質管理",
  },
  hiw_quality_desc: {
    EN: "Regular maintenance, cleaning, and inspection provide the highest quality vehicles",
    JA: "定期メンテナンス、清掃、点検で最高品質の車両を提供",
  },
  hiw_support_title: {
    EN: "24-Hour Support",
    JA: "24時間サポート",
  },
  hiw_support_desc: {
    EN: "Emergency response, technical support, and concierge service",
    JA: "緊急時対応、技術サポート、コンシェルジュサービス",
  },
  hiw_benefits_title: {
    EN: "Member",
    JA: "メンバー",
  },
  hiw_benefits_title_accent: {
    EN: "Benefits",
    JA: "特典",
  },
  hiw_benefit_premium_title: {
    EN: "Premium Vehicle Access",
    JA: "プレミアム車両アクセス",
  },
  hiw_benefit_premium_desc: {
    EN: "Ferrari, Lamborghini, Bentley, and other world-class luxury vehicles",
    JA: "フェラーリ、ランボルギーニ、ベントレーなど最高級車両",
  },
  hiw_benefit_priority_title: {
    EN: "Priority Reservation System",
    JA: "優先予約システム",
  },
  hiw_benefit_priority_desc: {
    EN: "Priority booking rights for popular vehicles at special pricing",
    JA: "人気車両の優先予約権と特別価格",
  },
  hiw_benefit_concierge_title: {
    EN: "Concierge Service",
    JA: "コンシェルジュサービス",
  },
  hiw_benefit_concierge_desc: {
    EN: "Travel planning, restaurant reservations, and event arrangements",
    JA: "旅行計画、レストラン予約、イベント手配",
  },
  hiw_benefit_events_title: {
    EN: "Exclusive Event Invitations",
    JA: "限定イベント招待",
  },
  hiw_benefit_events_desc: {
    EN: "Auto shows, test drives, and members-only parties",
    JA: "オートサロン、試乗会、メンバー限定パーティー",
  },
  hiw_have_code: {
    EN: "Do you have an invitation code?",
    JA: "招待コードをお持ちですか？",
  },
  hiw_have_code_desc: {
    EN: "Receive an invitation code from an existing member and enter the world of Infinite Rides",
    JA: "既存メンバーから招待コードを受け取り、Infinity Rideの世界へ",
  },
  hiw_enter_code_btn: {
    EN: "Enter Invitation Code",
    JA: "招待コードを入力",
  },
  hiw_footer_copy: {
    EN: "© 2024 Infinite Rides Co., Ltd. All rights reserved.",
    JA: "© 2024 インフィニティライド株式会社。全著作権所有。",
  },

  // ── Browse Cars ───────────────────────────────────────────────
  browse_exclusive_banner_title: {
    EN: "Exclusive Membership Club",
    JA: "排他的メンバーシップクラブ",
  },
  browse_exclusive_banner_btn: {
    EN: "Join with Invitation Code",
    JA: "招待コードで参加",
  },
  browse_hero_title: {
    EN: "Luxury Vehicle",
    JA: "高級車両",
  },
  browse_hero_title_accent: {
    EN: "Collection",
    JA: "コレクション",
  },
  browse_hero_subtitle: {
    EN: "Discover extraordinary vehicles available to our exclusive patron community",
    JA: "排他的なパトロンコミュニティが利用できる非凡な車両をご覧ください",
  },
  browse_search_placeholder: {
    EN: "Search vehicles...",
    JA: "車両を検索...",
  },
  browse_filter_all: {
    EN: "All",
    JA: "すべて",
  },
  browse_filter_luxury: {
    EN: "Luxury",
    JA: "ラグジュアリー",
  },
  browse_filter_sports: {
    EN: "Sports",
    JA: "スポーツ",
  },
  browse_filter_exotic: {
    EN: "Exotic",
    JA: "エキゾチック",
  },
  browse_filter_premium: {
    EN: "Premium",
    JA: "プレミアム",
  },
  browse_no_vehicles: {
    EN: "No vehicles found matching your criteria",
    JA: "条件に一致する車両が見つかりません",
  },
  browse_join_section_title: {
    EN: "Ready to experience these extraordinary vehicles?",
    JA: "この非凡な車両を体験する準備はできましたか？",
  },
  browse_join_section_desc: {
    EN: "Become a patron member to access our exclusive fleet. Invitation only.",
    JA: "排他的なフリートにアクセスするためにパトロンメンバーになりましょう。招待制です。",
  },
  browse_join_btn: {
    EN: "Request an Invitation",
    JA: "招待を申請する",
  },
  browse_login_btn: {
    EN: "Sign In",
    JA: "サインイン",
  },
  browse_already_member: {
    EN: "Already a member?",
    JA: "すでにメンバーの方は",
  },

  // ── Vehicle Card ──────────────────────────────────────────────
  vehicle_card_color: {
    EN: "Color:",
    JA: "カラー:",
  },
  vehicle_card_features: {
    EN: "Key Features",
    JA: "主な装備",
  },
  vehicle_card_edit: {
    EN: "Edit",
    JA: "編集",
  },
  vehicle_card_details: {
    EN: "View Details",
    JA: "詳細を見る",
  },
  vehicle_card_book: {
    EN: "Reserve",
    JA: "予約する",
  },

  // ── Vehicle Details Modal ─────────────────────────────────────
  vehicle_details_history_title: {
    EN: "Vehicle History",
    JA: "車両の歴史",
  },
  vehicle_details_specs_title: {
    EN: "Technical Specifications",
    JA: "技術仕様",
  },
  vehicle_details_stories_title: {
    EN: "Fascinating Episodes",
    JA: "興味深いエピソード",
  },
  vehicle_details_trivia_title: {
    EN: "Did You Know?",
    JA: "豆知識",
  },
  vehicle_details_features_title: {
    EN: "Key Features",
    JA: "主な装備",
  },
  vehicle_details_close: {
    EN: "Close",
    JA: "閉じる",
  },
  vehicle_details_start_riding: {
    EN: "Begin Riding with Invitation Code",
    JA: "招待コードで運転を始める",
  },
  vehicle_details_reserve: {
    EN: "Reserve This Vehicle",
    JA: "この車両を予約する",
  },

  // ── Member Portal ─────────────────────────────────────────────
  member_portal_title: {
    EN: "Member",
    JA: "メンバー",
  },
  member_portal_title_accent: {
    EN: "Portal",
    JA: "ポータル",
  },
  member_portal_subtitle: {
    EN: "Discover and reserve extraordinary vehicles",
    JA: "非凡な車両を発見・ご予約ください",
  },
  member_infinity_points: {
    EN: "Infinity Points",
    JA: "インフィニティポイント",
  },
  member_active_bookings: {
    EN: "Active Bookings",
    JA: "現在の予約",
  },
  member_completed_trips: {
    EN: "Completed Journeys",
    JA: "完了した旅",
  },
  member_tier: {
    EN: "Member Tier",
    JA: "会員ランク",
  },
  member_search_placeholder: {
    EN: "Search by make, model, or location...",
    JA: "メーカー、モデル、場所で検索...",
  },
  member_booking_modal_title: {
    EN: "Reserve",
    JA: "予約する",
  },
  member_booking_start_date: {
    EN: "Start Date",
    JA: "開始日",
  },
  member_booking_end_date: {
    EN: "End Date",
    JA: "終了日",
  },
  member_booking_notes: {
    EN: "Special Requests (optional)",
    JA: "特別なご要望（任意）",
  },
  member_booking_submit: {
    EN: "Submit Reservation",
    JA: "予約を申請する",
  },
  member_booking_submitting: {
    EN: "Submitting...",
    JA: "送信中...",
  },
  member_booking_cancel: {
    EN: "Cancel",
    JA: "キャンセル",
  },
  member_bookings_title: {
    EN: "My",
    JA: "私の",
  },
  member_bookings_title_accent: {
    EN: "Bookings",
    JA: "予約",
  },
  member_no_bookings: {
    EN: "No bookings yet. Start by browsing our exclusive fleet above.",
    JA: "まだ予約はありません。上のフリートから車両を探してみましょう。",
  },
  member_booking_status_pending: {
    EN: "Pending",
    JA: "審査中",
  },
  member_booking_status_confirmed: {
    EN: "Confirmed",
    JA: "確定済み",
  },
  member_booking_status_active: {
    EN: "Active",
    JA: "利用中",
  },
  member_booking_status_completed: {
    EN: "Completed",
    JA: "完了",
  },
  member_booking_status_cancelled: {
    EN: "Cancelled",
    JA: "キャンセル済み",
  },
  member_daily_rate: {
    EN: "/day",
    JA: "/日",
  },

  // ── Owner Dashboard ───────────────────────────────────────────
  owner_dashboard_title: {
    EN: "Owner",
    JA: "オーナー",
  },
  owner_dashboard_title_accent: {
    EN: "Dashboard",
    JA: "ダッシュボード",
  },
  owner_dashboard_subtitle: {
    EN: "Manage your fleet and track performance",
    JA: "車両の管理とパフォーマンスを把握しましょう",
  },
  owner_add_vehicle: {
    EN: "Add Vehicle",
    JA: "車両を追加",
  },
  owner_total_earnings: {
    EN: "Total Earnings",
    JA: "総収益",
  },
  owner_active_bookings: {
    EN: "Active Bookings",
    JA: "現在の予約",
  },
  owner_vehicles_listed: {
    EN: "Vehicles Listed",
    JA: "掲載車両数",
  },
  owner_infinity_points: {
    EN: "Infinity Points",
    JA: "インフィニティポイント",
  },
  owner_my_fleet: {
    EN: "My",
    JA: "私の",
  },
  owner_my_fleet_accent: {
    EN: "Fleet",
    JA: "フリート",
  },
  owner_no_vehicles: {
    EN: "No vehicles listed yet. Add your first vehicle to start sharing with our exclusive patron community.",
    JA: "まだ車両が登録されていません。最初の車両を追加して、排他的なパトロンコミュニティとシェアを始めましょう。",
  },
  owner_booking_requests: {
    EN: "Booking",
    JA: "予約",
  },
  owner_booking_requests_accent: {
    EN: "Requests",
    JA: "リクエスト",
  },
  owner_no_bookings: {
    EN: "No booking requests yet.",
    JA: "まだ予約リクエストはありません。",
  },
  owner_become_title: {
    EN: "Become a",
    JA: "車両オーナーに",
  },
  owner_become_title_accent: {
    EN: "Vehicle Owner",
    JA: "なりましょう",
  },
  owner_become_desc: {
    EN: "Share your luxury vehicle with our exclusive community and start earning rewards.",
    JA: "あなたの高級車をコミュニティでシェアし、特別な報酬を受け取りましょう。",
  },
  owner_join_btn: {
    EN: "Join as Owner",
    JA: "オーナーとして参加",
  },
  owner_add_vehicle_form_title: {
    EN: "Add New Vehicle",
    JA: "新しい車両を追加",
  },
  owner_form_vin: {
    EN: "VIN Number",
    JA: "VIN番号",
  },
  owner_form_vin_placeholder: {
    EN: "Enter 17-digit VIN",
    JA: "17桁のVIN番号を入力",
  },
  owner_form_make: {
    EN: "Make",
    JA: "メーカー",
  },
  owner_form_model: {
    EN: "Model",
    JA: "モデル",
  },
  owner_form_year: {
    EN: "Year",
    JA: "年式",
  },
  owner_form_color: {
    EN: "Color",
    JA: "カラー",
  },
  owner_form_category: {
    EN: "Category",
    JA: "カテゴリー",
  },
  owner_form_description: {
    EN: "Description",
    JA: "説明",
  },
  owner_form_features: {
    EN: "Features (comma-separated)",
    JA: "装備（カンマ区切り）",
  },
  owner_form_images: {
    EN: "Image URLs (comma-separated)",
    JA: "画像URL（カンマ区切り）",
  },
  owner_form_daily_rate: {
    EN: "Daily Rate (¥)",
    JA: "1日あたりの料金（¥）",
  },
  owner_form_location: {
    EN: "Location",
    JA: "所在地",
  },
  owner_form_submit: {
    EN: "Add Vehicle",
    JA: "車両を追加する",
  },
  owner_form_submitting: {
    EN: "Adding...",
    JA: "追加中...",
  },

  // ── Private Aircraft ──────────────────────────────────────────
  aircraft_badge: {
    EN: "Phase 2: Sky Limousine",
    JA: "Phase 2: 空のリムジン",
  },
  aircraft_hero_title_1: {
    EN: "Infinite",
    JA: "空の",
  },
  aircraft_hero_title_2: {
    EN: "Skies",
    JA: "無限体験",
  },
  aircraft_hero_subtitle: {
    EN: "A Sky Limousine service connecting Japan. From Infinite Rides to your chosen destination — enjoy a special journey in the ultimate private space.",
    JA: "日本全国を結ぶ空のリムジンサービス。インフェネットライドから、あなたの望む目的地まで、究極のプライベート空間で特別な旅をお楽しみください。",
  },
  aircraft_book_flight: {
    EN: "Book a Flight",
    JA: "フライト予約",
  },
  aircraft_sanctuary: {
    EN: "Jokeiu-otoko no An",
    JA: "叙兄雨男の庵",
  },
  aircraft_story_title: {
    EN: "Infinite Journey",
    JA: "無限の旅路",
  },
  aircraft_story_p1: {
    EN: "In 2025, Infinite Rides transcended the realm of luxury vehicle sharing and evolved into Japan's ultimate mobility experience platform.",
    JA: "2025年、インフェネットライドは単なる高級車シェアリングサービスを超越し、日本における究極の移動体験プラットフォームへと進化しました。",
  },
  aircraft_story_p2: {
    EN: "Phase 2 marks the launch of the Sky Limousine shuttle service centered on \"Jokeiu-otoko no An,\" the secret sanctuary on Amami Ōshima. From anywhere in Japan, your private space will escort you to this remarkable resort.",
    JA: "Phase 2では、奄美大島の秘境「叙兄雨男の庵」を中心とした空のリムジン・シャトルサービスを開始。日本全国のどこからでも、あなたのプライベート空間でこの特別なリゾートへと導きます。",
  },
  aircraft_story_p3: {
    EN: "Morning: depart to the airport in a Tokyo luxury car. Afternoon: breathe the clear air of Jokeiu-otoko no An. Evening: board the Sky Limousine again toward your next destination. This is the \"Infinite Mobility Experience\" Infinite Rides offers.",
    JA: "朝は東京の高級車で空港へ、昼は叙兄雨男の庵の清らかな空気を満喫し、夕刻には再び空のリムジンで次の目的地へ。これが、インフェネットライドが提案する「無限の移動体験」です。",
  },
  aircraft_resort_sub: {
    EN: "A Hidden Paradise in the Southern Isles",
    JA: "信州の隠れた楽園",
  },
  aircraft_fleet_title: {
    EN: "Private Fleet",
    JA: "プライベートフリート",
  },
  aircraft_fleet_subtitle: {
    EN: "Move freely through Japan's skies in state-of-the-art private jets",
    JA: "最新鋭のプライベートジェットで、日本の空を自由に移動",
  },
  aircraft_capacity: {
    EN: "Capacity",
    JA: "定員",
  },
  aircraft_range: {
    EN: "Range",
    JA: "航続距離",
  },
  aircraft_cruise_speed: {
    EN: "Cruise Speed",
    JA: "巡航速度",
  },
  aircraft_routes: {
    EN: "Main Routes",
    JA: "主要ルート",
  },
  aircraft_inquiry_btn: {
    EN: "Inquire",
    JA: "お問い合わせ",
  },

  // ── Air Passage ───────────────────────────────────────────────
  air_passage_eyebrow: {
    EN: "Member Room — Air Passage",
    JA: "メンバールーム — エアパッセージ",
  },
  air_passage_subtitle_ja: {
    EN: "Air Passage",
    JA: "エアパッセージ",
  },
  air_passage_desc: {
    EN: "Empty-leg flight information and exclusive airport limousine service. Reserved for Infinite Rides members — every aspect of your journey arranged with care.",
    JA: "空席便のご案内と専用リムジンによる空港送迎サービス。インフェネットライドのメンバー限定で、移動のすべてを整えます。",
  },
  air_passage_footer: {
    EN: "Infinite Rides — Air Passage",
    JA: "インフェネットライド — Air Passage",
  },
  air_passage_member_exclusive: {
    EN: "Member Exclusive",
    JA: "メンバー専用",
  },
  air_passage_tab_empty_leg: {
    EN: "Empty Leg Deals",
    JA: "空席便",
  },
  air_passage_tab_dispatch: {
    EN: "Airport Limousine",
    JA: "空港送迎",
  },

  // ── Invitation ────────────────────────────────────────────────
  invitation_validated_title: {
    EN: "Invitation Code Confirmed",
    JA: "招待コード確認済み",
  },
  invitation_enter_title: {
    EN: "Enter Invitation Code",
    JA: "招待コードを入力",
  },
  invitation_code_label: {
    EN: "Invitation Code",
    JA: "招待コード",
  },
  invitation_email_label: {
    EN: "Email Address",
    JA: "メールアドレス",
  },
  invitation_validating: {
    EN: "Verifying...",
    JA: "確認中...",
  },
  invitation_verify_btn: {
    EN: "Verify Invitation Code",
    JA: "招待コードを確認",
  },
  invitation_valid_title: {
    EN: "Invitation Code Valid",
    JA: "招待コード有効",
  },
  invitation_valid_desc: {
    EN: "Your invitation code has been confirmed. You may proceed to create your account.",
    JA: "招待コードが確認されました。アカウント作成に進むことができます。",
  },
  invitation_code_field: {
    EN: "Invitation Code:",
    JA: "招待コード:",
  },
  invitation_expires: {
    EN: "Expires:",
    JA: "有効期限:",
  },
  invitation_no_expiry: {
    EN: "No expiry",
    JA: "無期限",
  },
  invitation_create_account: {
    EN: "Create Account",
    JA: "アカウント作成",
  },
  invitation_use_different: {
    EN: "Use a different code",
    JA: "別のコードを使用",
  },
  invitation_toast_valid_title: {
    EN: "Valid Invitation",
    JA: "有効な招待",
  },
  invitation_toast_valid_desc: {
    EN: "Your invitation code is valid! You can now proceed to sign up.",
    JA: "招待コードが有効です。サインアップに進んでください。",
  },
  invitation_toast_invalid_title: {
    EN: "Invalid Invitation",
    JA: "無効な招待",
  },
  invitation_toast_invalid_desc: {
    EN: "The invitation code is invalid, expired, or has been used.",
    JA: "招待コードが無効、期限切れ、または使用済みです。",
  },
  invitation_toast_required_title: {
    EN: "Code Required",
    JA: "コードが必要です",
  },
  invitation_toast_required_desc: {
    EN: "Please enter an invitation code.",
    JA: "招待コードを入力してください。",
  },

  // ── Invitation Modal ──────────────────────────────────────────
  inv_modal_title: {
    EN: "Join the Circle",
    JA: "サークルに参加",
  },
  inv_modal_desc: {
    EN: "Exclusive membership by invitation only. Enter your code to unlock access to extraordinary vehicles.",
    JA: "招待制の排他的メンバーシップ。コードを入力して非凡な車両へのアクセスを解除してください。",
  },
  inv_modal_code_label: {
    EN: "Invitation Code",
    JA: "招待コード",
  },
  inv_modal_email_label: {
    EN: "Your Email",
    JA: "メールアドレス",
  },
  inv_modal_validating: {
    EN: "Validating...",
    JA: "確認中...",
  },
  inv_modal_submit: {
    EN: "Unlock Membership",
    JA: "メンバーシップを解錠する",
  },
  inv_modal_terms: {
    EN: "By joining, you agree to our Terms of Service and Privacy Policy",
    JA: "参加することで、利用規約とプライバシーポリシーに同意したことになります。",
  },
  inv_modal_toast_invalid_title: {
    EN: "Invalid Invitation",
    JA: "無効な招待",
  },
  inv_modal_toast_invalid_desc: {
    EN: "The invitation code is invalid, expired, or has been used.",
    JA: "招待コードが無効、期限切れ、または使用済みです。",
  },

  // ── Login Modal ───────────────────────────────────────────────
  login_modal_title: {
    EN: "Access Your Experience",
    JA: "体験へのアクセス",
  },
  login_modal_owner_title: {
    EN: "Vehicle Owner Portal",
    JA: "車両オーナーポータル",
  },
  login_modal_owner_desc: {
    EN: "Manage your fleet and track earnings",
    JA: "フリートを管理し、収益を確認しましょう",
  },
  login_modal_owner_btn: {
    EN: "Access Owner Dashboard",
    JA: "オーナーダッシュボードへ",
  },
  login_modal_owner_new: {
    EN: "New owner? You'll be able to register vehicles after signing in",
    JA: "新規オーナーの方はサインイン後に車両を登録できます",
  },
  login_modal_member_title: {
    EN: "Member Portal",
    JA: "メンバーポータル",
  },
  login_modal_member_desc: {
    EN: "Browse and book extraordinary vehicles",
    JA: "非凡な車両を閲覧・予約しましょう",
  },
  login_modal_member_btn: {
    EN: "Access Member Portal",
    JA: "メンバーポータルへ",
  },
  login_modal_member_new: {
    EN: "Need an invitation? Contact an existing member",
    JA: "招待が必要ですか？既存のメンバーにお問い合わせください",
  },

  // ── Not Found ─────────────────────────────────────────────────
  not_found_title: {
    EN: "404 Page Not Found",
    JA: "404 ページが見つかりません",
  },
  not_found_desc: {
    EN: "The page you seek has passed beyond the veil.",
    JA: "お探しのページは彼方へと消えました。",
  },

  // ── Toast messages (booking, owner) ───────────────────────────
  toast_booking_submitted_title: {
    EN: "Booking Submitted",
    JA: "予約を申請しました",
  },
  toast_booking_submitted_desc: {
    EN: "Your booking request has been submitted for approval.",
    JA: "予約リクエストが承認待ちとなりました。",
  },
  toast_booking_failed_title: {
    EN: "Booking Failed",
    JA: "予約に失敗しました",
  },
  toast_booking_failed_desc: {
    EN: "Failed to submit booking. Please try again.",
    JA: "予約の送信に失敗しました。もう一度お試しください。",
  },
  toast_vehicle_added_title: {
    EN: "Success",
    JA: "成功",
  },
  toast_vehicle_added_desc: {
    EN: "Vehicle added successfully!",
    JA: "車両を追加しました！",
  },
  toast_vehicle_failed_title: {
    EN: "Error",
    JA: "エラー",
  },
  toast_vehicle_failed_desc: {
    EN: "Failed to add vehicle. Please try again.",
    JA: "車両の追加に失敗しました。もう一度お試しください。",
  },
  toast_owner_welcome_title: {
    EN: "Welcome to the Owner Program!",
    JA: "オーナープログラムへようこそ！",
  },
  toast_owner_welcome_desc: {
    EN: "You can now list your vehicles.",
    JA: "車両を掲載できるようになりました。",
  },

  // ── Member Portal – extra ──────────────────────────────────────
  member_clear_filters: {
    EN: "Clear Filters",
    JA: "フィルターをリセット",
  },
  member_available_title: {
    EN: "Available",
    JA: "利用可能な",
  },
  member_available_title_accent: {
    EN: "Vehicles",
    JA: "車両",
  },
  member_no_vehicles: {
    EN: "No vehicles found. Try adjusting your filters.",
    JA: "条件に一致する車両が見つかりません。フィルターをご調整ください。",
  },
  member_my_bookings_title: {
    EN: "My",
    JA: "私の",
  },
  member_my_bookings_accent: {
    EN: "Bookings",
    JA: "予約",
  },

  // ── Owner Dashboard – extra ────────────────────────────────────
  owner_total_vehicles: {
    EN: "Total Vehicles",
    JA: "登録車両数",
  },
  owner_my_vehicles_title: {
    EN: "My",
    JA: "私の",
  },
  owner_my_vehicles_accent: {
    EN: "Vehicles",
    JA: "車両",
  },
  owner_recent_bookings_title: {
    EN: "Recent",
    JA: "最近の",
  },
  owner_recent_bookings_accent: {
    EN: "Bookings",
    JA: "予約",
  },

  // ── Member Portal – modal & form labels ───────────────────────
  member_year: {
    EN: "Year",
    JA: "年式",
  },
  member_color: {
    EN: "Color",
    JA: "カラー",
  },
  member_location_label: {
    EN: "Location",
    JA: "所在地",
  },
  member_rating: {
    EN: "Rating",
    JA: "評価",
  },
  member_total_trips: {
    EN: "Total Trips",
    JA: "総走行数",
  },
  member_per_day: {
    EN: "per day",
    JA: "1日",
  },
  member_description: {
    EN: "Description",
    JA: "説明",
  },
  member_features: {
    EN: "Features",
    JA: "機能",
  },
  member_book_now: {
    EN: "Book Now",
    JA: "予約する",
  },
  member_unavailable: {
    EN: "Unavailable",
    JA: "利用不可",
  },
  member_close: {
    EN: "Close",
    JA: "閉じる",
  },
  member_booking_modal_book: {
    EN: "Book",
    JA: "予約",
  },
  member_booking_summary: {
    EN: "Booking Summary",
    JA: "予約内容",
  },
  member_duration_days: {
    EN: "Duration",
    JA: "期間",
  },
  member_total_amount: {
    EN: "Total",
    JA: "合計",
  },
  member_days_unit: {
    EN: "day(s)",
    JA: "日",
  },
  member_booking_id_prefix: {
    EN: "Booking #",
    JA: "予約番号 #",
  },
  member_filter_all: {
    EN: "All Categories",
    JA: "すべてのカテゴリー",
  },
  member_filter_luxury: {
    EN: "Luxury",
    JA: "ラグジュアリー",
  },
  member_filter_sports: {
    EN: "Sports",
    JA: "スポーツ",
  },
  member_filter_exotic: {
    EN: "Exotic",
    JA: "エキゾチック",
  },
  member_filter_premium: {
    EN: "Premium",
    JA: "プレミアム",
  },
  member_location_placeholder: {
    EN: "Location...",
    JA: "所在地...",
  },
  member_status_pending: {
    EN: "pending",
    JA: "審査中",
  },
  member_status_confirmed: {
    EN: "confirmed",
    JA: "確認済",
  },
  member_status_active: {
    EN: "active",
    JA: "使用中",
  },
  member_status_completed: {
    EN: "completed",
    JA: "完了",
  },
  member_status_cancelled: {
    EN: "cancelled",
    JA: "キャンセル",
  },

  // ── Owner Dashboard – form labels ────────────────────────────────
  owner_add_new_vehicle_title: {
    EN: "Add New Vehicle",
    JA: "車両を追加",
  },
  owner_welcome_program_title: {
    EN: "Welcome to the Owner Program!",
    JA: "オーナープログラムへようこそ！",
  },
  owner_welcome_program_desc: {
    EN: "You can now list your vehicles.",
    JA: "車両の登録が可能になりました。",
  },
  owner_success_title: {
    EN: "Success",
    JA: "成功",
  },
  owner_success_desc: {
    EN: "Vehicle added successfully!",
    JA: "車両が正常に追加されました。",
  },
  owner_error_title: {
    EN: "Error",
    JA: "エラー",
  },
  owner_error_desc: {
    EN: "Failed to add vehicle. Please try again.",
    JA: "車両の追加に失敗しました。もう一度お試しください。",
  },
  owner_adding_vehicle: {
    EN: "Adding...",
    JA: "追加中...",
  },
  owner_features_placeholder: {
    EN: "GPS, Bluetooth, Leather Seats, etc.",
    JA: "GPS、Bluetooth、レザーシートなど",
  },
  owner_coming_soon_title: {
    EN: "Coming Soon",
    JA: "近日公開",
  },
  owner_coming_soon_desc: {
    EN: "Vehicle editing will be available soon.",
    JA: "車両の編集機能は近日公開予定です。",
  },
  owner_vehicle_details_title: {
    EN: "Vehicle Details",
    JA: "車両詳細",
  },
  owner_edit_vehicle: {
    EN: "Edit",
    JA: "編集",
  },
  owner_remove_vehicle: {
    EN: "Remove",
    JA: "削除",
  },
  owner_occupancy_rate: {
    EN: "Occupancy Rate",
    JA: "稼働率",
  },
  owner_monthly_revenue: {
    EN: "Monthly Revenue",
    JA: "月間収益",
  },
  owner_active_listings: {
    EN: "Active Listings",
    JA: "公開中の車両",
  },
  owner_total_bookings: {
    EN: "Total Bookings",
    JA: "総予約数",
  },
  owner_booking_status_pending: {
    EN: "Pending",
    JA: "審査中",
  },
  owner_booking_status_confirmed: {
    EN: "Confirmed",
    JA: "確認済",
  },
  owner_booking_status_active: {
    EN: "Active",
    JA: "使用中",
  },
  owner_booking_status_completed: {
    EN: "Completed",
    JA: "完了",
  },
  owner_booking_status_cancelled: {
    EN: "Cancelled",
    JA: "キャンセル",
  },

  // ── Private Aircraft ──────────────────────────────────────────────
  private_aircraft_service_title: {
    EN: "Infinite Services",
    JA: "無限のサービス",
  },
  private_aircraft_service1_title: {
    EN: "Door-to-Door",
    JA: "ドア・トゥ・ドア",
  },
  private_aircraft_service1_desc: {
    EN: "Seamless transport from your residence to Kumome Forest Resort. From luxury car pickup to private jet and resort arrival — all taken care of.",
    JA: "ご自宅から雲梅の森リゾートまで、シームレスな移動体験を提供。高級車でのお迎えからプライベートジェット、リゾート到着まで全てお任せください。",
  },
  private_aircraft_service2_title: {
    EN: "24/7 Service",
    JA: "24時間対応",
  },
  private_aircraft_service2_desc: {
    EN: "Flight schedules tailored to your convenience at any time. Depart comfortably from a private terminal, midnight or dawn alike.",
    JA: "いつでもお客様のご都合に合わせたフライトスケジュール。深夜でも早朝でも、プライベートターミナルから快適にご出発いただけます。",
  },
  private_aircraft_service3_title: {
    EN: "Ultimate Security",
    JA: "最高級セキュリティ",
  },
  private_aircraft_service3_desc: {
    EN: "Safety management systems exceeding international standards. Experienced pilots and the latest aircraft maintenance provide total peace of mind.",
    JA: "国際基準を超える安全管理システム。経験豊富なパイロットと最新の機体メンテナンスで、安心してご利用いただけます。",
  },
  private_aircraft_cta_title: {
    EN: "To the Infinite Sky Experience",
    JA: "空の無限体験へ",
  },
  private_aircraft_cta_desc: {
    EN: "Exclusive to Infinite Rides members. Experience a new dimension of travel in your sky limousine.",
    JA: "インフェネットライドメンバー限定。空のリムジンで新たな移動の次元を体験してください。",
  },
  private_aircraft_cta_btn: {
    EN: "Become a Member with Invitation Code",
    JA: "招待コードでメンバーになる",
  },
  private_aircraft_inquiry: {
    EN: "Inquire About Reservation",
    JA: "予約問い合わせ",
  },

  // ── Private Aircraft – fleet ──────────────────────────────────────
  aircraft_category_light_jet: {
    EN: "Light Jet",
    JA: "ライトジェット",
  },
  aircraft_category_very_light_jet: {
    EN: "Very Light Jet",
    JA: "超軽量ジェット",
  },
  aircraft_location_amami: {
    EN: "Amami-Ōshima",
    JA: "奄美大島",
  },

  // ── Member Portal – toast messages ────────────────────────────────
  member_booking_toast_title: {
    EN: "Booking Submitted",
    JA: "予約申請を受け付けました",
  },
  member_booking_toast_desc: {
    EN: "Your booking request has been submitted for approval.",
    JA: "ご予約のリクエストを承りました。審査後にご連絡いたします。",
  },
  member_booking_error_title: {
    EN: "Booking Failed",
    JA: "予約に失敗しました",
  },
  member_booking_error_desc: {
    EN: "Failed to submit booking. Please try again.",
    JA: "予約の申請に失敗しました。もう一度お試しください。",
  },

  // ── Air Passage – Empty Leg ───────────────────────────────────────
  air_empty_leg_title: {
    EN: "Empty Leg",
    JA: "空席便",
  },
  air_empty_leg_desc: {
    EN: "Charter return legs offered exclusively to members at a significant discount from standard charter rates.",
    JA: "チャーター便の帰路空席をメンバー限定でご案内しております。通常チャーター料金の大幅割引でご利用いただけます。",
  },
  air_filter_route: {
    EN: "Route",
    JA: "路線",
  },
  air_filter_aircraft: {
    EN: "Aircraft",
    JA: "機材",
  },
  air_departure: {
    EN: "Departure",
    JA: "出発日時",
  },
  air_aircraft_label: {
    EN: "Aircraft",
    JA: "機材",
  },
  air_seats_label: {
    EN: "Seats",
    JA: "空席",
  },
  air_per_seat: {
    EN: "per seat",
    JA: "1席あたり",
  },
  air_inquire_btn: {
    EN: "Inquire",
    JA: "打診する",
  },
  air_inquire_sending: {
    EN: "Sending…",
    JA: "送信中…",
  },
  air_inquire_sent: {
    EN: "Inquiry received",
    JA: "打診を受け付けました",
  },
  air_no_results: {
    EN: "No matching flights found.",
    JA: "該当する空席便が見つかりませんでした",
  },
  air_reset_filters: {
    EN: "Reset Filters",
    JA: "フィルターをリセット",
  },
  air_price_note: {
    EN: "* Prices and availability are subject to real-time change. Updated details will be provided upon inquiry.",
    JA: "※ 空席便の料金・空席数はリアルタイムで変動します。打診後に最新情報をご案内いたします。",
  },
  air_status_available: {
    EN: "Available",
    JA: "空席あり",
  },
  air_status_limited: {
    EN: "Limited",
    JA: "残席わずか",
  },
  air_status_filling: {
    EN: "Filling Fast",
    JA: "満席間近",
  },

  // ── Air Passage – Airport Dispatch ───────────────────────────────
  air_dispatch_title: {
    EN: "Airport Limousine Dispatch",
    JA: "空港送迎",
  },
  air_dispatch_desc: {
    EN: "From your home or hotel to the airport, or from the airport to your destination. Your dedicated driver provides a tranquil journey.",
    JA: "ご自宅・ホテルから空港まで、または空港からご目的地まで。専任ドライバーが静かな移動空間をご提供いたします。",
  },
  air_dispatch_booking_panel: {
    EN: "Dispatch Booking",
    JA: "配車予約",
  },
  air_dispatch_pickup_date: {
    EN: "Pickup Date",
    JA: "乗車日",
  },
  air_dispatch_pickup_time: {
    EN: "Pickup Time",
    JA: "乗車時刻",
  },
  air_dispatch_pickup_location: {
    EN: "Pickup Location",
    JA: "乗車場所",
  },
  air_dispatch_pickup_placeholder: {
    EN: "Address, hotel name, etc.",
    JA: "ご住所・ホテル名など",
  },
  air_dispatch_destination: {
    EN: "Destination (Airport)",
    JA: "目的地（空港）",
  },
  air_dispatch_passengers: {
    EN: "Passengers",
    JA: "乗客数",
  },
  air_dispatch_luggage: {
    EN: "Luggage",
    JA: "手荷物",
  },
  air_dispatch_luggage_none: {
    EN: "None",
    JA: "なし",
  },
  air_dispatch_luggage_light: {
    EN: "Light (1–2 pieces)",
    JA: "軽量（1〜2個）",
  },
  air_dispatch_luggage_standard: {
    EN: "Standard (3–4 pieces)",
    JA: "標準（3〜4個）",
  },
  air_dispatch_luggage_heavy: {
    EN: "Heavy (5+ pieces)",
    JA: "大型（5個以上）",
  },
  air_dispatch_notes: {
    EN: "Notes",
    JA: "備考",
  },
  air_dispatch_notes_placeholder: {
    EN: "Special requests, etc. (optional)",
    JA: "特別なご要望など（任意）",
  },
  air_dispatch_submit_btn: {
    EN: "Schedule Dispatch",
    JA: "配車を手配する",
  },
  air_dispatch_success: {
    EN: "Your booking has been received. A representative will contact you shortly.",
    JA: "ご予約を受け付けました。担当者よりご連絡いたします。",
  },
  air_dispatch_beta_note: {
    EN: "Beta — A staff member will confirm details before finalizing.",
    JA: "ベータ版 — 確定前にスタッフより確認のご連絡をいたします",
  },
  air_dispatch_select_vehicle: {
    EN: "Select Vehicle",
    JA: "ご利用車両を選択",
  },
  air_dispatch_service_areas: {
    EN: "Service Areas",
    JA: "サービス範囲",
  },
  air_dispatch_unavailable: {
    EN: "Unavailable",
    JA: "手配中",
  },
  air_dispatch_base_rate: {
    EN: "Base Rate",
    JA: "基本料金",
  },
  air_dispatch_vehicle_type_sedan: {
    EN: "Sedan",
    JA: "セダン",
  },
  air_dispatch_vehicle_type_suv: {
    EN: "SUV",
    JA: "SUV",
  },
  air_dispatch_vehicle_type_van: {
    EN: "Van",
    JA: "バン",
  },
  air_dispatch_vehicle_type_limousine: {
    EN: "Limousine",
    JA: "リムジン",
  },
  air_dispatch_capacity: {
    EN: "Up to {n} pax",
    JA: "最大{n}名",
  },
  air_dispatch_eta: {
    EN: "~{n} min ETA",
    JA: "約{n}分で到着",
  },
  air_dispatch_select_placeholder: {
    EN: "Please select",
    JA: "選択してください",
  },

  // ── Invitation – placeholders ────────────────────────────────────
  invitation_code_placeholder: {
    EN: "INFINITY-XXXX-XXXX",
    JA: "INFINITY-XXXX-XXXX",
  },
  invitation_email_placeholder: {
    EN: "your@email.com",
    JA: "メールアドレスを入力",
  },
  air_section_empty_leg: {
    EN: "Section I",
    JA: "第一章",
  },
  air_section_dispatch: {
    EN: "Section II",
    JA: "第二章",
  },
  spec_engine: {
    EN: "Engine",
    JA: "エンジン",
  },
  spec_power: {
    EN: "Power",
    JA: "出力",
  },
  spec_acceleration: {
    EN: "Acceleration",
    JA: "加速",
  },
  spec_topSpeed: {
    EN: "Top Speed",
    JA: "最高速度",
  },
  spec_transmission: {
    EN: "Transmission",
    JA: "トランスミッション",
  },
  spec_weight: {
    EN: "Weight",
    JA: "重量",
  },
  vehicle_category_luxury: {
    EN: "Luxury",
    JA: "ラグジュアリー",
  },
  vehicle_category_sports: {
    EN: "Sports",
    JA: "スポーツ",
  },
  vehicle_category_exotic: {
    EN: "Exotic",
    JA: "エキゾチック",
  },
  vehicle_category_premium: {
    EN: "Premium",
    JA: "プレミアム",
  },
  air_dispatch_dropoff_location: {
    EN: "Drop-off Location",
    JA: "降車場所",
  },
  air_dispatch_dropoff_placeholder: {
    EN: "Hotel, residence, or venue address",
    JA: "ホテル・ご自宅・施設名など",
  },
  air_dispatch_luggage_count: {
    EN: "Luggage Pieces",
    JA: "手荷物数",
  },
  air_dispatch_service_class: {
    EN: "Service Class",
    JA: "サービスクラス",
  },
  air_dispatch_shrine_schedule: {
    EN: "Aligned to Shrine Schedule",
    JA: "庵スケジュール連動",
  },
  air_dispatch_shrine_schedule_note: {
    EN: "Dispatch windows are coordinated with the 叙兄雨男の庵 resort schedule.",
    JA: "配車時間は叙兄雨男の庵のスケジュールと連動しております。",
  },
  air_dispatch_estimate_label: {
    EN: "Estimate Only",
    JA: "目安料金",
  },
  air_dispatch_estimate_note: {
    EN: "Final pricing confirmed at dispatch. All estimates exclude tolls and surcharges.",
    JA: "確定料金は配車確認時にご案内いたします。高速料金・諸経費は別途となります。",
  },
  air_dispatch_max_pax: {
    EN: "Up to {n} pax",
    JA: "最大{n}名",
  },
  air_dispatch_max_luggage: {
    EN: "Up to {n} pieces",
    JA: "最大{n}個",
  },
  air_dispatch_vehicle_examples: {
    EN: "Vehicle examples",
    JA: "車種例",
  },
  air_dispatch_submit_btn_request: {
    EN: "Request Dispatch",
    JA: "配車をリクエスト",
  },
  air_dispatch_submitting: {
    EN: "Submitting…",
    JA: "送信中…",
  },
  air_dispatch_class_executive: {
    EN: "Executive Sedan",
    JA: "エグゼクティブ セダン",
  },
  air_dispatch_class_van: {
    EN: "Luxury Van",
    JA: "ラグジュアリー バン",
  },
  air_dispatch_class_grand: {
    EN: "Grand Cabin",
    JA: "グランド キャビン",
  },
};

export function t(key: TranslationKey, lang: Language): string {
  const entry = translations[key];
  if (!entry) return key;
  if (lang === "PARALLEL") return entry.EN;
  return entry[lang] ?? entry.EN;
}
