import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Egyptian APIs Hub" },
      { name: "description", content: "About the Egyptian Public APIs Hub project." },
      { property: "og:title", content: "About — Egyptian APIs Hub" },
      { property: "og:description", content: "Community-driven Egyptian API directory." },
    ],
  }),
  component: About,
});

function About() {
  const { t } = useI18n();
  return (
    <div className="container mx-auto px-4 py-20 max-w-2xl">
      <h1 className="font-display text-4xl font-bold">{t("about.title")}</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{t("about.body")}</p>
    </div>
  );
}
