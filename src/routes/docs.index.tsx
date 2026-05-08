import { createFileRoute, Link } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";
import { useHub, categorize, slug } from "@/lib/hub";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/docs/")({
  component: DocsHome,
});

function DocsHome() {
  const { t } = useI18n();
  const { apis } = useHub();
  const cats = categorize(apis);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">{t("docs.title")}</h1>
      <p className="mt-2 text-muted-foreground">{t("docs.intro")}</p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {cats.map(c => (
          <Link
            key={c.name}
            to="/docs/categories/$category"
            params={{ category: slug(c.name) }}
          >
            <Card className="p-5 hover:border-primary/50 hover:shadow-elegant transition-all">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{c.name}</h3>
                <span className="text-xs text-muted-foreground">{c.items.length}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                {c.items.map(i => i.name).join(" · ")}
              </p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
