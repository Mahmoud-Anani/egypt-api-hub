import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Github,
  Sparkles,
  Mountain,
  Map,
  Globe,
  HandHeart,
  Star,
  Code,
  Lightbulb,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { useHub, categorize } from "@/lib/hub";

export const Route = createFileRoute("/")({
  component: Index,
});

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.4 },
};

function Index() {
  const { t } = useI18n();
  const { apis } = useHub();
  const cats = categorize(apis);

  const stats = [
    { value: apis.length, label: t("stats.apis"), icon: Globe },
    { value: cats.length, label: t("stats.categories"), icon: Map },
    { value: "100%", label: t("stats.openSource"), icon: Mountain },
  ];

  return (
    <>
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        <div className="absolute inset-0 gradient-radial pointer-events-none" />
        <div className="absolute inset-0 bg-grid opacity-30 pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />

        <motion.div
          className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-96 h-96 bg-nile/10 rounded-full blur-3xl animate-pulse-slow"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <div className="container mx-auto px-4 pt-20 pb-24 md:pt-32 md:pb-32 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-4 py-2 text-sm font-medium mb-8 hover:bg-card/80 transition-colors cursor-default"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="h-4 w-4 text-primary" />
              </motion.span>
              <span>{t("hero.subtitle").split("—")[0]} — Open source · Community driven</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="font-display text-5xl md:text-7xl font-bold tracking-tight"
            >
              {t("hero.title")}
              <motion.span
                className="ml-3 inline-block"
                animate={{ rotate: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🇪🇬
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
            >
              {t("hero.subtitle")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="lg" className="shadow-elegant bg-primary hover:bg-primary/90">
                  <Link to="/docs/apis" className="flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    {t("hero.cta.explore")}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button asChild size="lg" variant="outline" className="hover:bg-accent/50">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    {t("hero.cta.github")}
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
            <motion.div
              className="w-1 h-2 rounded-full bg-primary"
              animate={{ y: [0, 12, 0], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-4 -mt-12 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-3 gap-4 max-w-2xl mx-auto"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              whileHover={{ scale: 1.05, y: -5 }}
              className="rounded-xl border border-border bg-card shadow-card p-5 text-center hover:shadow-elegant hover:border-primary/30 transition-all duration-300"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                <s.icon className="mx-auto h-6 w-6 text-primary mb-2" />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="text-2xl md:text-3xl font-bold text-primary"
              >
                {s.value}
              </motion.div>
              <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="container mx-auto px-4 py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold">{t("docs.title")}</h2>
          <p className="mt-3 text-muted-foreground">{t("docs.intro")}</p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          {cats.map((c, i) => (
            <motion.div key={c.name} variants={scaleIn}>
              <Link
                to="/docs/categories/$category"
                params={{ category: c.name.toLowerCase().replace(/\s+/g, "-") }}
                className="block rounded-lg border border-border bg-card hover:border-primary/50 hover:shadow-elegant transition-all duration-300 p-5 text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div className="font-medium group-hover:text-primary transition-colors">
                    {c.name}
                  </div>
                </motion.div>
                <div className="text-xs text-muted-foreground mt-2 group-hover:text-primary/70 transition-colors">
                  {c.items.length} APIs
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className="container mx-auto px-4 pb-28">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl gradient-hero text-primary-foreground p-12 md:p-20 text-center shadow-elegant relative overflow-hidden"
        >
          <motion.div
            className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full blur-3xl"
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl"
            animate={{ scale: [1.5, 1, 1.5], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            <motion.div whileHover={{ scale: 1.1 }} transition={{ type: "spring" }}>
              <HandHeart className="mx-auto h-16 w-16 mb-6 opacity-90" />
            </motion.div>
            <h2 className="font-display text-3xl md:text-5xl font-bold">{t("contribute.title")}</h2>
            <p className="mt-4 text-lg max-w-xl mx-auto opacity-90">{t("contribute.body")}</p>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-8">
              <Button asChild size="lg" variant="secondary" className="shadow-lg">
                <Link to="/contribute" className="flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  {t("nav.contribute")}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </>
  );
}
