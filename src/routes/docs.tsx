import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { DocsSidebar } from "@/components/docs-sidebar";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — Egyptian APIs Hub" },
      {
        name: "description",
        content: "Browse Egyptian APIs by category. Payments, telecom, government and more.",
      },
      { property: "og:title", content: "Docs — Egyptian APIs Hub" },
      { property: "og:description", content: "Browse Egyptian APIs by category." },
    ],
  }),
  component: DocsLayout,
});

function DocsLayout() {
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex gap-10">
        <DocsSidebar />
        <div className="flex-1 min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
