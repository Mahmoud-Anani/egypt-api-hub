import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ApiCard } from "@/components/api-card";
import { useHub } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/docs/apis")({
  head: () => ({
    meta: [
      { title: "All APIs — Egyptian APIs Hub" },
      { name: "description", content: "Browse and search every Egyptian API in the hub." },
      { property: "og:title", content: "All Egyptian APIs" },
      { property: "og:description", content: "The complete list of Egyptian APIs." },
    ],
  }),
  component: ApisPage,
});

function ApisPage() {
  const { apis, loading } = useHub();
  const { t } = useI18n();
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return apis;
    return apis.filter(
      (a) =>
        a.name.toLowerCase().includes(s) ||
        a.category.toLowerCase().includes(s) ||
        a.description.toLowerCase().includes(s),
    );
  }, [apis, q]);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold">{t("apis.title")}</h1>
      <div className="relative mt-6 max-w-md">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("search.placeholder")}
          className="ps-10"
        />
      </div>

      {loading ? (
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-44 rounded-lg bg-muted animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">{t("apis.empty")}</p>
      ) : (
        <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((a, i) => (
            <ApiCard key={a.name} api={a} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
