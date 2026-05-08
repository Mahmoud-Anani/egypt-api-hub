import { useEffect, useState } from "react";

export interface Api {
  name: string;
  category: string;
  type: string;
  description: string;
  website: string;
}

export function useHub() {
  const [apis, setApis] = useState<Api[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/hub.json")
      .then((r) => r.json())
      .then((d) => setApis(d.apis ?? []))
      .finally(() => setLoading(false));
  }, []);

  return { apis, loading };
}

export function categorize(apis: Api[]) {
  const map = new Map<string, Api[]>();
  for (const a of apis) {
    if (!map.has(a.category)) map.set(a.category, []);
    map.get(a.category)!.push(a);
  }
  return Array.from(map.entries()).map(([name, items]) => ({ name, items }));
}

export function slug(s: string) {
  return s
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}
