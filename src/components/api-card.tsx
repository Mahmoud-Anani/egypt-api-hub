import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Copy, Check } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import type { Api } from "@/lib/hub";
import { useI18n } from "@/lib/i18n";

export function ApiCard({ api, index = 0 }: { api: Api; index?: number }) {
  const [copied, setCopied] = useState(false);
  const { t } = useI18n();

  const copy = async () => {
    await navigator.clipboard.writeText(api.website);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const typeKey = `type.${api.type.toLowerCase()}`;
  const typeLabel = t(typeKey) === typeKey ? api.type : t(typeKey);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.3) }}
    >
      <Card className="group p-5 h-full flex flex-col gap-3 hover:border-primary/50 hover:shadow-elegant transition-all">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold text-base group-hover:text-primary transition-colors">
              {api.name}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">{api.category}</p>
          </div>
          <Badge variant={api.type === "Government" ? "secondary" : "default"} className="shrink-0">
            {typeLabel}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground line-clamp-3 flex-1">{api.description}</p>
        <div className="flex items-center gap-2 pt-2">
          <Button asChild size="sm" className="flex-1">
            <a href={api.website} target="_blank" rel="noreferrer">
              {t("card.visit")} <ExternalLink className="h-3 w-3 ms-1" />
            </a>
          </Button>
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button size="sm" variant="outline" onClick={copy} aria-label={t("card.copy")}>
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                </Button>
              </TooltipTrigger>
              <TooltipContent>{copied ? t("card.copied") : t("card.copy")}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </Card>
    </motion.div>
  );
}
