import { createFileRoute } from "@tanstack/react-router";
import { useHub } from "@/lib/hub";
import { useMemo } from "react";

export const Route = createFileRoute("/hub/json")({
  head: () => ({
    meta: [
      { title: "Egyptian APIs Hub - JSON Data" },
      { name: "Content-Type", content: "application/json" },
    ],
  }),
  component: HubJson,
});

function HubJson() {
  const { apis } = useHub();

  const jsonData = useMemo(() => {
    return JSON.stringify({ apis }, null, 2);
  }, [apis]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-display text-2xl font-bold">Egyptian APIs Hub — JSON</h1>
          <a
            href="/hub.json"
            download="egypt-api-hub.json"
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-colors text-sm font-medium"
          >
            Download JSON
          </a>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-sm font-medium">Content-Type: application/json</span>
            </div>
            <div className="text-sm text-muted-foreground">{apis.length} APIs available</div>
          </div>

          <pre className="text-sm overflow-x-auto bg-muted/50 p-4 rounded-md font-mono leading-relaxed">
            <code>{jsonData}</code>
          </pre>
        </div>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          <p>Use this endpoint in your applications to fetch the latest API data.</p>
          <p className="mt-2">
            Example: <code className="bg-muted px-2 py-1 rounded">fetch('/hub.json')</code>
          </p>
        </div>
      </div>
    </div>
  );
}
