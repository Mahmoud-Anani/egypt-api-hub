import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { ApiCard } from "@/components/api-card";
import { useHub, slug } from "@/lib/hub";

export const Route = createFileRoute("/docs/categories/$category")({
  component: CategoryPage,
});

function CategoryPage() {
  const { category } = Route.useParams();
  const { apis, loading } = useHub();
  const items = apis.filter((a) => slug(a.category) === category);
  const name = items[0]?.category ?? category;

  return (
    <div>
      <Link
        to="/docs"
        className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
      >
        <ArrowLeft className="h-3 w-3 rtl:rotate-180" /> Docs
      </Link>
      <h1 className="font-display text-3xl font-bold mt-2 capitalize">{name}</h1>
      <p className="mt-2 text-muted-foreground">{items.length} APIs</p>

      {loading ? null : (
        <div className="mt-8 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {items.map((a, i) => (
            <ApiCard key={a.name} api={a} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
