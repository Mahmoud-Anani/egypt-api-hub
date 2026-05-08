import { createFileRoute } from "@tanstack/react-router";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contribute")({
  head: () => ({
    meta: [
      { title: "Contribute — Egyptian APIs Hub" },
      {
        name: "description",
        content: "Help grow the Egyptian APIs Hub by contributing on GitHub.",
      },
      { property: "og:title", content: "Contribute" },
      { property: "og:description", content: "Add your favorite Egyptian APIs to the hub." },
    ],
  }),
  component: Contribute,
});

function Contribute() {
  const { t } = useI18n();
  return (
    <div className="container mx-auto px-4 py-20 max-w-2xl">
      <h1 className="font-display text-4xl font-bold">{t("contribute.title")}</h1>
      <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{t("contribute.body")}</p>

      <pre
        className="mt-8 rounded-lg border border-border bg-muted p-4 text-sm overflow-auto"
        dir="ltr"
      >
        {`{
  "name": "Your API",
  "category": "Payments",
  "type": "Private",
  "description": "What it does",
  "website": "https://example.com"
}`}
      </pre>

      <div className="mt-8">
        <Button asChild size="lg">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <Github className="h-4 w-4 me-2" /> Open a Pull Request
          </a>
        </Button>
      </div>
    </div>
  );
}
