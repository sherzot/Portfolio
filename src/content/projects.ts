export const locales = ["ja", "en", "uz"] as const;
export type Lang = typeof locales[number];
export type Localized = Record<Lang, string>;
export const l = (ja: string, en: string, uz: string): Localized => ({ja, en, uz});
export const identity = {name:"Sherzod Musurmonov",email:"sherzoddeveloper@gmail.com",github:"https://github.com/sherzot",site:"https://sherdev.netlify.app",employer:"Trabox Co., Ltd. · Visional Group",division:"Finto"} as const;
export type Project = {
  slug:string; name:string; category:"flagship"|"featured"|"secondary"|"lab"; status:Localized; summary:Localized;
  problem:Localized; role:Localized; design:Localized; evidence:Localized; limits:Localized;
  stack:readonly string[]; source?:string; evidenceRef:string;
};
export const projects: readonly Project[] = [
  {
    slug:"enterprise-engineering-framework", name:"Enterprise Engineering Framework", category:"flagship",
    status:l("開発中・個人管理","In development · owner-managed","Rivojlanmoqda · shaxsiy loyiha"),
    summary:l("AI支援開発を、設計・品質・レビューで統制するエンジニアリングフレームワーク。","Architecture-first framework for structured, reviewable AI-assisted software delivery.","AI yordamidagi dasturiy ishlab chiqishni tartibli va tekshiriladigan qiluvchi arxitektura asosidagi framework."),
    problem:l("AIエージェントの出力を、要件や設計と整合させる必要がある。","AI-assisted changes need traceability to requirements and architecture.","AI yordamidagi o‘zgarishlar talablar va arxitektura bilan bog‘lanishi kerak."),
    role:l("個人プロジェクトとして設計・標準化を進める。","Designing and organizing the framework as an owner-managed project.","Shaxsiy loyiha sifatida framework dizayni va standartlari ustida ishlayapman."),
    design:l("要件、設計判断、品質ゲート、人間によるレビューを重視する。","Requirements, architecture decisions, quality gates and human review form the design.","Talablar, arxitektura qarorlari, sifat nazorati va inson review’i dizayn asosidir."),
    evidence:l("公開プロフィールと既存ポートフォリオに設計方針を記載。","Design direction is recorded in the public profile and existing portfolio.","Dizayn yo‘nalishi ochiq profil va mavjud portfolioda qayd etilgan."),
    limits:l("独立した公開実装や導入実績は未確認。","Standalone implementation and adoption are not independently verified.","Mustaqil ochiq implementatsiya va foydalanish natijalari tasdiqlanmagan."),
    stack:["Engineering standards","Architecture decisions","Quality gates","AI agents"], evidenceRef:"owner-profile-and-portfolio"
  },
  {
    slug:"nexora",name:"NEXORA",category:"flagship",
    status:l("ローカル試作・開発中","Bounded local prototype","Cheklangan lokal prototip"),
    summary:l("人間が主導し、AIエージェントの実行と監視を統制する開発プラットフォーム。","Human-directed AI engineering platform exploring governed agent execution and observable workflows.","Inson boshqaruvidagi AI agentlar ijrosi va kuzatiladigan workflow’larni o‘rganadigan platforma."),
    problem:l("AIによる作業の権限、実行状態、責任を明確にする。","Agent execution needs explicit authority, lifecycle and accountability.","Agent ijrosi uchun aniq ruxsat, hayotiy sikl va javobgarlik zarur."),
    role:l("個人プロジェクトのアーキテクチャと制御基盤の開発。","Architecture and control-plane development in a personal project.","Shaxsiy loyihada arxitektura va boshqaruv asoslarini ishlab chiqish."),
    design:l("Goのモジュラーモノリスを軸に、イベント、メモリ、サンドボックス、人間の承認を設計。","Go modular control-plane design; event ownership, memory, sandboxing and human approval are documented directions.","Go modular control plane; eventlar, xotira, sandbox va inson tasdig‘i hujjatlashtirilgan yo‘nalishlar."),
    evidence:l("ローカル推論の限定チェックポイントと読み取り専用Run Monitorを記録。","Repository checkpoints record bounded local inference and a read-only Run Monitor.","Repository checkpoint’larida cheklangan lokal inference va read-only Run Monitor qayd etilgan."),
    limits:l("本番運用や全設計の実装は未確認。","Not a verified production multi-agent platform; not every design is implemented.","Production multi-agent platforma sifatida tasdiqlanmagan; barcha dizaynlar implementatsiya qilinmagan."),
    stack:["Go","Modular monolith","MCP","PostgreSQL / pgvector (design)"],source:"https://github.com/sherzot/nexora",evidenceRef:"nexora@16af998d: README, ADRs, R1-M1 / Office-M1 checkpoints"
  },
  {
    slug:"ai-business-concierge",name:"AI Business Concierge",category:"flagship",
    status:l("開発中・基盤実装","Active development · core baseline","Faol rivojlanish · asosiy bazaviy qism"),
    summary:l("中小企業向けマルチテナントAI SaaS。統合デジタルワークプレイスを目指す。","Multi-tenant AI SaaS for SMB operations, evolving toward an integrated digital workplace.","SMB operatsiyalari uchun multi-tenant AI SaaS; integratsiyalashgan raqamli ish muhitiga yo‘nalgan."),
    problem:l("業務情報と操作を一つの環境に集約し、組織ごとの境界を保つ。","Bring business operations together while keeping tenant boundaries explicit.","Biznes operatsiyalarini birlashtirib, tenant chegaralarini aniq saqlash."),
    role:l("個人プロジェクトのフルスタック開発とシステム設計。","Full-stack development and system design in a personal project.","Shaxsiy loyihada full-stack development va tizim dizayni."),
    design:l("React、Hono、Supabaseを基盤に、権限管理、RLS、非公開ストレージを活用する設計。","React, Hono and Supabase with role-based access, tenant policies and private storage design.","React, Hono va Supabase; rolga asoslangan kirish, tenant siyosati va private storage dizayni."),
    evidence:l("READMEに認証、テナント管理、基本Web機能、非公開文書取得の実装状況を記録。","README records a baseline for auth, tenancy, core web and private document downloads.","README autentifikatsiya, tenancy, asosiy web va private hujjat yuklash bazasini qayd etadi."),
    limits:l("Business OS、財務・CRM、RAG拡張は計画・一部実装。分離の完全性は未検証。","Business OS, finance/CRM and RAG expansion are planned or partial; full tenant isolation is not independently verified.","Business OS, moliya/CRM va RAG kengayishi reja yoki qisman; tenant izolatsiyasi to‘liq mustaqil tasdiqlanmagan."),
    stack:["React","TypeScript","Hono / Deno","Supabase","PostgreSQL"],source:"https://github.com/sherzot/ai-business-concierge",evidenceRef:"ai-business-concierge@ad40c738: README, BUSINESS_OS_DESIGN, ROADMAP"
  },
  {
    slug:"shigoto-navi",name:"Shigoto Navi",category:"featured",
    status:l("職務経験・公開範囲限定","Professional contribution · limited public evidence","Professional hissa · ochiq dalillar cheklangan"),
    summary:l("日本市場向け求人・採用業務のフルスタック開発とインフラ刷新。","Japan-market job-search workflows and recruitment operations with full-stack and infrastructure modernization contributions.","Yaponiya bozorida ish qidirish va recruiting jarayonlari uchun full-stack hamda infratuzilma modernizatsiyasi."),
    problem:l("求人応募と採用担当者の業務を使いやすくする。","Improve the usability of applications and recruitment operations.","Ariza topshirish va recruitment jarayonlarini qulaylashtirish."),
    role:l("過去の職務でのフルスタック開発。","Full-stack development during prior professional experience.","Avvalgi ish tajribasidagi full-stack development."),
    design:l("登録フロー、エージェント管理画面、履歴書作成支援、AWS EC2環境の刷新。","Registration flow, agent dashboard, resume support and AWS EC2 modernization.","Ro‘yxatdan o‘tish, agent paneli, resume yordami va AWS EC2 modernizatsiyasi."),
    evidence:l("既存ポートフォリオに担当内容を記載。","Contribution listed in the existing owner-managed portfolio.","Hissa mavjud shaxsiy portfolioda ko‘rsatilgan."),
    limits:l("非公開コード、数値実績、現在の稼働状態は未確認。","Private code, quantitative outcomes and current operation are not independently verified.","Private kod, raqamli natijalar va hozirgi ishlash holati mustaqil tasdiqlanmagan."),
    stack:["Laravel","PHP","JavaScript","MySQL","AWS EC2","Docker"],evidenceRef:"owner-managed historical portfolio"
  },
  {
    slug:"jobmatcher",name:"JobMatcher",category:"featured",
    status:l("試作・バックエンド基盤","Prototype · backend foundation","Prototip · backend asosi"),
    summary:l("説明可能な求人マッチングとAI支援ワークフローを検討する採用プラットフォーム。","Recruitment prototype exploring explainable job matching and governed AI-assisted workflows.","Izohlanadigan job matching va boshqariladigan AI workflow’larni o‘rganadigan recruitment prototipi."),
    problem:l("求職者と求人の情報を整理し、マッチング判断の根拠を明確にする。","Organize candidate and vacancy data and make matching decisions explainable.","Nomzod va vakansiya ma’lumotlarini tartiblab, matching qarorlarini izohlash."),
    role:l("個人プロジェクトの設計と開発。","Personal project design and development.","Shaxsiy loyiha dizayni va development."),
    design:l("Next.js UIとNestJS API、Prisma、MySQLを用いた構成。","Next.js UI and NestJS API with Prisma and MySQL.","Next.js UI va NestJS API, Prisma va MySQL asosidagi tuzilma."),
    evidence:l("認証・権限ガードとバックエンドモジュールがソースに存在。","Repository contains authentication and authorization guards and backend modules.","Repository’da auth, authorization guard va backend modullar mavjud."),
    limits:l("モックUI、一部統合、AIマッチングは検証中。本番E2Eは未確認。","Mock UI and partial integration; AI matching is a direction, not verified end-to-end production.","Mock UI va qisman integratsiya; AI matching yo‘nalish, production E2E tasdiqlanmagan."),
    stack:["Next.js","NestJS","Prisma","MySQL","Redis"],source:"https://github.com/sherzot/jobmatcher-platform",evidenceRef:"jobmatcher-platform@b52b7fd6: status docs, app.module.ts"
  },
  {
    slug:"github-profile-engine",name:"GitHub Profile Engine",category:"featured",
    status:l("エビデンス基盤実装・公開処理は要確認","Evidence engine implemented · publishing degraded","Evidence engine implementatsiya qilingan · publishing nosoz"),
    summary:l("根拠に基づくプロフィール生成、決定的フォールバック、レビュー付き公開。","Evidence-driven GitHub profile generation with deterministic fallback and review-gated publication.","Dalillarga asoslangan GitHub profil yaratish, deterministic fallback va review orqali publishing."),
    problem:l("プロフィールの記述を検証可能にし、自動更新の失敗時にも制御を保つ。","Make profile claims reviewable and retain control when automated generation fails.","Profil da’volarini tekshiriladigan qilish va avtomatik generatsiya xatolarida nazoratni saqlash."),
    role:l("個人プロフィールの生成基盤を設計・開発。","Design and development of the personal profile generation engine.","Shaxsiy profil generatsiya engine’ini loyihalash va ishlab chiqish."),
    design:l("Go、エビデンスパイプライン、決定的候補、権限分離とオーナー承認。","Go, evidence pipeline, deterministic candidates, separated credentials and owner approval.","Go, evidence pipeline, deterministic candidate, ajratilgan ruxsatlar va owner tasdig‘i."),
    evidence:l("エンジンのソースとテスト、公開ADR・ワークフローを確認。","Source, tests, publishing ADR and workflow are present in the repository.","Repository’da engine source, test, publishing ADR va workflow mavjud."),
    limits:l("2027年1月1日の監査では公開ワークフローが失敗。","Publishing workflow was failing at the January 1, 2027 audit.","2027-yil 1-yanvar auditida publishing workflow muvaffaqiyatsiz bo‘lgan."),
    stack:["Go","GitHub Actions","Evidence pipeline","Human approval"],source:"https://github.com/sherzot/sherzot",evidenceRef:"sherzot@73ea54a0: P3_EVIDENCE_ENGINE, ADR-013, publish run 53101814698"
  },
];
export const flagshipProjects = projects.filter(p=>p.category==="flagship");
export const supportingProjects = projects.filter(p=>p.category==="featured");
export const additional = [
  {name:"Legacy Modernization", category:"secondary", description:l("ASPシステムの段階的刷新と文字コード移行。","Incremental ASP modernization and character encoding migration.","ASP tizimini bosqichma-bosqich yangilash va kodlash migratsiyasi.")},
  {name:"Vocational Skills Center",category:"secondary",description:l("教育・就労支援向けWebと内部IT。","Web and internal IT for vocational education and employment support.","Kasbiy ta’lim va bandlik uchun web va ichki IT.")},
  {name:"TrustFlowCRM",category:"lab",description:l("CRMの実験・学習プロジェクト。","CRM experimentation project.","CRM tajriba loyihasi.")},
  {name:"Notion Clone",category:"lab",description:l("学習用のUI実験。公式製品ではない。","Learning-oriented UI experiment; not an official product.","O‘rganish uchun UI tajribasi; rasmiy mahsulot emas.")}
] as const;
