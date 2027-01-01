import { l } from "@/content/projects";
export { projects, additional, identity } from "@/content/projects";
export const experienceData = [
  {current:true,company:"Trabox Co., Ltd. · Visional Group / Finto",period:l("2026年6月 – 現在","Jun 2026 – present","2026-yil iyun – hozir"),role:l("フルスタックエンジニア","Full-Stack Engineer","Full-Stack Engineer"),description:l("金融サービス関連のフロントエンド・バックエンド開発。設計、クラウド、運用、保守性に取り組む。","Frontend and backend development for financial services. Contributing to system design, cloud infrastructure, operations and maintainability.","Moliyaviy xizmatlar uchun frontend va backend development; tizim dizayni, cloud, operatsiyalar va maintainability’ga hissa.")},
  {current:false,company:l("リス株式会社","Risu Co., Ltd.","Risu Co., Ltd."),period:l("2024年4月 – 2025年10月","Apr 2024 – Oct 2025","2024-yil aprel – 2025-yil oktabr"),role:l("フルスタックエンジニア（主担当）","Full-Stack Engineer (lead developer)","Full-Stack Engineer (asosiy dasturchi)"),description:l("求人・採用システムの開発、登録フローと管理画面の改善、クラウド環境の刷新、レガシー保守。","Recruitment system development, registration and administration workflows, cloud modernization and legacy maintenance.","Recruitment tizimi, ro‘yxatdan o‘tish va boshqaruv workflow’lari, cloud modernizatsiyasi va legacy maintenance.")},
  {current:false,company:l("サマルカンド市職業技能センター","Samarkand City Vocational Skills Center","Samarqand shahar kasbiy ko‘nikmalar markazi"),period:l("2021年6月 – 2022年12月","Jun 2021 – Dec 2022","2021-yil iyun – 2022-yil dekabr"),role:l("バックエンド・インフラ・内部IT担当","Backend, Infrastructure & Internal IT / Full-Stack Engineer","Backend, infratuzilma va ichki IT / Full-Stack Engineer"),description:l("教育・就労支援向けWebシステム、サーバー環境、内部ITの開発と運用。","Web systems for education and employment support, server environments and internal IT operations.","Ta’lim va bandlik uchun web tizimlari, server muhiti va ichki IT operatsiyalari.")}
] as const;
export const skillGroups = [
  {level:"practical",items:["PHP / Laravel","JavaScript","MySQL / SQL Server","AWS EC2 / S3 / RDS","Linux","Docker"]},
  {level:"projectUse",items:["Go","React / Next.js","TypeScript","NestJS","Hono","Supabase / PostgreSQL","Redis","GitHub Actions","Clean Architecture / DDD","AI agents / MCP"]},
  {level:"learning",items:["Kubernetes","RAG / pgvector","Cloud architecture","AI governance"]}
] as const;
