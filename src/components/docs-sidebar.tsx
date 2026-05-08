import { Link } from "@tanstack/react-router";
import { useHub, categorize, slug } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";

export function DocsSidebar() {
  const { apis } = useHub();
  const { t } = useI18n();
  const cats = categorize(apis);

  return (
    <aside className="hidden lg:block w-60 shrink-0 border-e border-border/60 pe-6">
      <nav className="sticky top-24 space-y-6 text-sm">
        <div>
          <h4 className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("sidebar.overview")}
          </h4>
          <Link
            to="/docs"
            className="block px-2 py-1.5 rounded hover:bg-accent"
            activeProps={{
              className: "block px-2 py-1.5 rounded bg-accent text-foreground font-medium",
            }}
          >
            {t("docs.title")}
          </Link>
          <Link
            to="/docs/apis"
            className="block px-2 py-1.5 rounded hover:bg-accent"
            activeProps={{
              className: "block px-2 py-1.5 rounded bg-accent text-foreground font-medium",
            }}
          >
            {t("sidebar.allApis")}
          </Link>
        </div>
        <div>
          <h4 className="px-2 mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            {t("sidebar.categories")}
          </h4>
          {cats.map((c) => (
            <Link
              key={c.name}
              to="/docs/categories/$category"
              params={{ category: slug(c.name) }}
              className="block px-2 py-1.5 rounded hover:bg-accent text-muted-foreground hover:text-foreground"
              activeProps={{
                className: "block px-2 py-1.5 rounded bg-accent text-foreground font-medium",
              }}
            >
              {c.name} <span className="text-xs opacity-60">({c.items.length})</span>
            </Link>
          ))}
        </div>
      </nav>
    </aside>
  );
}
