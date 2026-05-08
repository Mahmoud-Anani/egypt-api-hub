import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

const dict: Dict = {
  "nav.docs": { en: "Docs", ar: "التوثيق" },
  "nav.apis": { en: "APIs", ar: "الواجهات" },
  "nav.about": { en: "About", ar: "عن المشروع" },
  "nav.contribute": { en: "Contribute", ar: "ساهم" },
  "nav.github": { en: "GitHub", ar: "جيت هاب" },
  "hero.title": { en: "Discover Egyptian APIs", ar: "اكتشف واجهات مصر البرمجية" },
  "hero.subtitle": {
    en: "A curated, open hub of public and private APIs from Egypt — built for developers.",
    ar: "مرجع مفتوح ومنسّق لواجهات API العامة والخاصة في مصر — مبني للمطوّرين.",
  },
  "hero.cta.explore": { en: "Explore APIs", ar: "تصفّح الواجهات" },
  "hero.cta.github": { en: "Star on GitHub", ar: "ادعمنا على GitHub" },
  "stats.apis": { en: "APIs", ar: "واجهة" },
  "stats.categories": { en: "Categories", ar: "تصنيف" },
  "stats.openSource": { en: "Open Source", ar: "مفتوح المصدر" },
  "search.placeholder": { en: "Search APIs...", ar: "ابحث عن واجهة..." },
  "docs.title": { en: "Documentation", ar: "التوثيق" },
  "docs.intro": {
    en: "Browse APIs by category or search the entire hub.",
    ar: "تصفّح الواجهات حسب التصنيف أو ابحث في المركز كاملاً.",
  },
  "apis.title": { en: "All APIs", ar: "كل الواجهات" },
  "apis.empty": { en: "No APIs match your search.", ar: "لا توجد نتائج مطابقة." },
  "card.visit": { en: "Visit", ar: "زيارة" },
  "card.copy": { en: "Copy link", ar: "نسخ الرابط" },
  "card.copied": { en: "Copied!", ar: "تم النسخ!" },
  "about.title": { en: "About the Hub", ar: "عن المركز" },
  "about.body": {
    en: "Egyptian Public APIs Hub is a community-driven directory of APIs available in Egypt — payments, telecom, government, logistics and more. Our goal is to help local and international developers ship faster.",
    ar: "مركز واجهات مصر البرمجية هو دليل مجتمعي للواجهات المتاحة في مصر — المدفوعات، الاتصالات، الحكومة، اللوجستيات وغيرها. هدفنا مساعدة المطوّرين على بناء منتجاتهم بسرعة.",
  },
  "contribute.title": { en: "Contribute", ar: "ساهم معنا" },
  "contribute.body": {
    en: "Know an Egyptian API we're missing? Open a pull request on GitHub and add it to hub.json.",
    ar: "تعرف واجهة مصرية غير موجودة؟ افتح طلب دمج على GitHub وأضفها إلى hub.json.",
  },
  "footer.tag": { en: "Made with ❤️ in Egypt", ar: "صُنع بـ ❤️ في مصر" },
  "sidebar.overview": { en: "Overview", ar: "نظرة عامة" },
  "sidebar.allApis": { en: "All APIs", ar: "كل الواجهات" },
  "sidebar.categories": { en: "Categories", ar: "التصنيفات" },
  "type.private": { en: "Private", ar: "خاص" },
  "type.government": { en: "Government", ar: "حكومي" },
  "type.public": { en: "Public", ar: "عام" },
};

interface Ctx {
  lang: Lang;
  dir: "ltr" | "rtl";
  t: (key: string) => string;
  setLang: (l: Lang) => void;
}

const I18nContext = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const saved = (typeof window !== "undefined" && localStorage.getItem("lang")) as Lang | null;
    if (saved === "ar" || saved === "en") setLangState(saved);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("lang", l);
  };

  const t = (key: string) => dict[key]?.[lang] ?? key;

  return (
    <I18nContext.Provider value={{ lang, dir: lang === "ar" ? "rtl" : "ltr", t, setLang }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be inside I18nProvider");
  return ctx;
}
