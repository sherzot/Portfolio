import { l, type Lang } from "@/content/projects";
export type { Lang };
export const copy = {
  skip:l("コンテンツへ移動","Skip to content","Kontentga o‘tish"),
  work:l("実績","Projects","Loyihalar"), experience:l("経歴","Experience","Tajriba"), skills:l("技術","Skills","Ko‘nikmalar"), about:l("自己紹介","About","Men haqimda"), contact:l("お問い合わせ","Contact","Bog‘lanish"),
  theme:l("表示テーマを切り替える","Switch color theme","Rang mavzusini almashtirish"), language:l("言語","Language","Til"),
  title:l("フルスタックエンジニア","Full-Stack Engineer","Full-Stack Engineer"),
  tagline:l("AIネイティブシステムとエンジニアリング設計","AI-native systems & engineering architecture","AI-native tizimlar va muhandislik arxitekturasi"),
  intro:l("Webプロダクト、クラウド、AIをつなぎ、保守しやすく信頼できるソフトウェアの設計と実装に取り組んでいます。","I design and build maintainable software across web products, cloud infrastructure, and AI-enabled systems.","Web mahsulotlar, bulut infratuzilmasi va AI tizimlarini bog‘lab, qo‘llab-quvvatlashga qulay dasturiy ta’minot yarataman."),
  location:l("日本・東京","Tokyo, Japan","Tokio, Yaponiya"),
  current:l("現職","Current role","Hozirgi ish"), view:l("プロジェクトを見る","View projects","Loyihalarni ko‘rish"),
  featured:l("主要プロジェクト","Selected projects","Asosiy loyihalar"),
  projectIntro:l("公開できる範囲で、設計と実装の現状を区別して紹介します。","A selection of engineering work, with design intentions separated from verified implementation.","Muhandislik loyihalarim: dizayn rejalari va tasdiqlangan implementatsiya alohida ko‘rsatilgan."),
  flagship:l("重点プロジェクト","Flagship projects","Flagman loyihalar"), supporting:l("その他の主要プロジェクト","More selected projects","Boshqa asosiy loyihalar"),
  detail:l("事例を見る","Read case study","Case study’ni ko‘rish"), source:l("ソースを見る","View source","Source’ni ko‘rish"), back:l("プロジェクト一覧","All projects","Barcha loyihalar"),
  problem:l("課題","Problem","Muammo"), role:l("担当","Contribution","Hissa"), design:l("設計と判断","Architecture & decisions","Arxitektura va qarorlar"), evidence:l("実装・記録","Implementation & evidence","Implementatsiya va dalil"), limits:l("制約・次の段階","Limitations & next milestone","Cheklovlar va keyingi bosqich"),
  additional:l("その他の経験","Additional work","Qo‘shimcha tajriba"), labs:l("実験・学習","Labs & learning","Labs va o‘rganish"),
  selectedExperience:l("職務経歴（抜粋）","Selected experience","Tanlangan ish tajribasi"),
  selectedExperienceIntro:l("公開可能な職務経験の一部。","Selected roles and responsibilities, not a complete employment record.","Ommaga mos tanlangan ish tajribasi; to‘liq mehnat tarixi emas."),
  engineering:l("開発で大切にすること","Engineering approach","Muhandislik yondashuvi"),
  approach1:l("要件と責任範囲を明確にする","Clarify requirements and ownership","Talablar va javobgarlikni aniqlash"),
  approach2:l("設計の根拠とトレードオフを記録する","Document decisions and trade-offs","Qaror va trade-off’larni hujjatlashtirish"),
  approach3:l("テスト、レビュー、運用を考慮する","Design for testing, review and operations","Test, review va operatsiyalarni hisobga olish"),
  skillsTitle:l("技術と実践領域","Technical capabilities","Texnik imkoniyatlar"),
  practical:l("職務での活用","Professional use","Ish tajribasida"),
  projectUse:l("プロジェクトでの活用","Project use","Loyihalarda"),
  learning:l("学習・深化中","Exploring / deepening","Chuqurlashtirmoqdaman"),
  aboutText:l("日本でフルスタックエンジニアとして働きながら、AI支援開発、ドメイン設計、クラウドアーキテクチャを学び実践しています。技術に軸足を置き、チームの成果に貢献できるリーダーを目指しています。","Working in Japan as a full-stack engineer while developing my practice in AI-assisted development, domain design and cloud architecture. My goal is hands-on technical leadership that improves team delivery.","Yaponiyada Full-Stack Engineer sifatida ishlab, AI yordamidagi development, domen dizayni va bulut arxitekturasini rivojlantiryapman. Maqsadim — hands-on texnik tajribaga tayangan jamoaviy yetakchilik."),
  contactTitle:l("一緒に次のプロダクトを作りましょう。","Let’s build something dependable.","Ishonchli mahsulotni birga yarataylik."),
  contactText:l("採用・技術相談・コラボレーションについて、メールまたはGitHubからご連絡ください。","For hiring, technical collaboration or project discussions, reach out by email or GitHub.","Ish taklifi, texnik hamkorlik yoki loyiha muhokamasi uchun email yoki GitHub orqali bog‘laning."),
  name:l("お名前","Name","Ism"), email:l("メールアドレス","Email","Email"), message:l("メッセージ","Message","Xabar"), send:l("送信","Send message","Xabar yuborish"), sending:l("送信中…","Sending…","Yuborilmoqda…"), sent:l("送信しました。","Message sent.","Xabar yuborildi."), error:l("送信できませんでした。メールでご連絡ください。","Could not send. Please contact me by email.","Yuborilmadi. Email orqali bog‘laning."), privacy:l("入力内容はお問い合わせへの返信のために使用されます。機密情報は送信しないでください。","Your details are used to respond to your inquiry. Do not send confidential information.","Ma’lumotlar murojaatga javob berish uchun ishlatiladi. Maxfiy ma’lumot yubormang."),
  form:l("フォームで連絡","Send an inquiry","Forma orqali bog‘lanish")
} as const;
export function strings(lang:Lang) { return Object.fromEntries(Object.entries(copy).map(([k,v])=>[k,v[lang]])) as {[K in keyof typeof copy]:string}; }
