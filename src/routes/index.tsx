import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Github, Sparkles, Mountain, Map, Globe, HandHeart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useHub, categorize } from "@/lib/hub";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  const { t } = useI18n();
  const { apis } = useHub();
  const cats = categorize(apis);

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-radial pointer-events-none" />
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

        <div className="container mx-auto px-4 pt-20 pb-24 md:pt-32 md:pb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium mb-6">
              <Sparkles className="h-3 w-3 text-primary" />
              <span> — Open source · Community driven</span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
              {t("hero.title")}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button asChild size="lg" className="shadow-elegant">
                <Link to="/docs/apis">
                  {t("hero.cta.explore")} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  <Github className="h-4 w-4 me-2" /> {t("hero.cta.github")}
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 -mt-8">
        <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
          {[
            { value: apis.length, label: t("stats.apis"), icon: Globe },
            { value: cats.length, label: t("stats.categories"), icon: Map },
            { value: "100%", label: t("stats.openSource"), icon: Mountain },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border border-border bg-card shadow-card p-5 text-center"
            >
              <s.icon className="mx-auto h-6 w-6 text-primary mb-2" />
              <div className="text-2xl md:text-3xl font-bold text-primary">{s.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-display text-3xl md:text-4xl font-bold">{t("docs.title")}</h2>
          <p className="mt-3 text-muted-foreground">{t("docs.intro")}</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {cats.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.3) }}
            >
              <Link
                to="/docs/categories/$category"
                params={{ category: c.name.toLowerCase().replace(/\s+/g, "-") }}
                className="block rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-elegant transition-all p-4 text-center"
              >
                <div className="font-medium">{c.name}</div>
                <div className="text-xs text-muted-foreground mt-1">{c.items.length} APIs</div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mx-auto px-4 pb-24">
        <div className="rounded-2xl gradient-hero text-primary-foreground p-10 md:p-16 text-center shadow-elegant">
          <HandHeart className="mx-auto h-12 w-12 mb-4 opacity-90" />
          <h2 className="font-display text-3xl md:text-4xl font-bold">{t("contribute.title")}</h2>
          <p className="mt-4 max-w-xl mx-auto opacity-90">{t("contribute.body")}</p>
          <div className="mt-6">
            <Button asChild size="lg" variant="secondary">
              <Link to="/contribute">
                {t("nav.contribute")} <ArrowRight className="h-4 w-4 ms-2 rtl:rotate-180" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
