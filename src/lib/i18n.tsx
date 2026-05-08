import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Lang = "en" | "ar";

type Dict = Record<string, { en: string; ar: string }>;

const dict: Dict = {
  "nav.docs": { en: "Documentation", ar: "التوثيق" },
  "nav.apis": { en: "APIs", ar: "الـ APIs" },
  "nav.about": { en: "About", ar: "عن المركز" },
  "nav.contribute": { en: "Contribute", ar: "ساهم معنا" },
  "nav.github": { en: "GitHub", ar: "جيت هاب" },
  "hero.title": { en: "Egyptian APIs Hub", ar: "مركز واجهات مصر" },
  "hero.subtitle": {
    en: "Community-driven hub of Egyptian APIs — payments, maps, government services, locations & more. Built for developers to build solutions that make life easier for Egyptians and visitors.",
    ar: "مركز مجتمعي للواجهات البرمجية المصرية — مدفوعات، خرائط، خدمات حكومية، مواقع وأكتر. مصمم للمطوّرين علشان يقدروا يبنوا حلول تسهل الحياة على Egyptians والزوار.",
  },
  "hero.cta.explore": { en: "Explore APIs", ar: "تصفح الواجهات" },
  "hero.cta.github": { en: "Star on GitHub", ar: "ادعمنا" },
  "stats.apis": { en: "APIs", ar: "واجهة" },
  "stats.categories": { en: "Categories", ar: "تصنيفات" },
  "stats.openSource": { en: "Open Source", ar: "مفتوح Source" },
  "search.placeholder": {
    en: "Search for APIs, categories, topics...",
    ar: "ابحث عن واجهات، تصنيفات، مواضيع زي الدفع، الخريطة، المحافظات...",
  },
  "search.title": { en: "Search APIs & Topics", ar: "ابحث في الواجهات والمواضيع" },
  "search.hint": {
    en: "Try: payment, map, governorates, districts, villages...",
    ar: "جرب: دفع، خريطة، محافظات، مراكز، قرى، نواحي...",
  },
  "search.noResults": { en: "No results found", ar: "مفيش نتائج" },
  "search.categories": { en: "Categories", ar: "التصنيفات" },
  "search.topics": { en: "Topics", ar: "المواضيع" },
  "docs.title": { en: "Documentation", ar: "التوثيق" },
  "docs.intro": {
    en: "Browse APIs by category or search the entire hub.",
    ar: "تصفح الواجهات حسب التصنيف أو ابحث في المركز.",
  },
  "apis.title": { en: "All APIs", ar: "كل الواجهات" },
  "apis.empty": { en: "No APIs match your search.", ar: "مفيش واجهات مطابقة." },
  "card.visit": { en: "Visit", ar: "فتح" },
  "card.copy": { en: "Copy link", ar: "نسخ الرابط" },
  "card.copied": { en: "Copied!", ar: "تم النسخ!" },
  "about.title": { en: "About the Hub", ar: "عن المركز" },
  "about.body": {
    en: "Egyptian APIs Hub is a community-driven directory of APIs available in Egypt — payments, telecom, government, logistics, maps and more. Our goal is to help young developers create programs that simplify daily life for both Egyptians and foreigners visiting Egypt.",
    ar: "مركز واجهات مصر البرمجية هو دليل مجتمعي للواجهات المتاحة في مصر — المدفوعات، الاتصالات، الحكومة، اللوجستيات، الخرائط وأكتر. هدفنا مساعدة المطورين الصغار يقدروا يبنوا برامج تسهل الحياة اليومية على Egyptians والزوار الأجانب.",
  },
  "contribute.title": { en: "Contribute", ar: "ساهم معنا" },
  "contribute.body": {
    en: "Know an Egyptian API we're missing? Open a pull request on GitHub and add it to hub.json.",
    ar: "عارف واجهة مصرية ناقصتنا؟ افتح طلب على GitHub وأضفها في hub.json.",
  },
  "footer.tag": { en: "Made with love in Egypt 🇪🇬", ar: "صُنع بـحب في مصر 🇪🇬" },
  "sidebar.overview": { en: "Overview", ar: "الرئيسية" },
  "sidebar.allApis": { en: "All APIs", ar: "كل الواجهات" },
  "sidebar.categories": { en: "Categories", ar: "التصنيفات" },
  "type.private": { en: "Private", ar: "خاص" },
  "type.government": { en: "Government", ar: "حكومي" },
  "type.public": { en: "Public", ar: "عام" },
  "category.Payments": { en: "Payments", ar: "مدفوعات" },
  "category.Logistics": { en: "Logistics", ar: "شحن وتوصيل" },
  "category.Telecom": { en: "Telecom", ar: "اتصالات" },
  "category.Government": { en: "Government", ar: "حكومي" },
  "category.Data": { en: "Data", ar: "بيانات" },
  "category.Maps": { en: "Maps", ar: "خرائط ومواقع" },
  "category.Finance": { en: "Finance", ar: "مالية" },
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
