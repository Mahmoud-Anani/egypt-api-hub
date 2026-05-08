import { useI18n } from "@/lib/i18n";
import { Pyramid, Heart } from "lucide-react";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-border/60 mt-24 bg-card/50">
      <div className="container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Pyramid className="h-4 w-4 text-primary" />
            <p>{t("footer.tag")}</p>
          </div>
          <div className="flex items-center gap-4">
            <p>© {new Date().getFullYear()}Egyptian APIs Hub</p>
            <span className="text-primary">•</span>
            <p> Built for developers, by developers 🇪🇬</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
