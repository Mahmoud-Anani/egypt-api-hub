import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/60 mt-24">
      <div className="container mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>{t("footer.tag")}</p>
        <p>© {new Date().getFullYear()} EG APIs Hub</p>
      </div>
    </footer>
  );
}
