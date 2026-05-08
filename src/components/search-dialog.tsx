"use client";

import * as React from "react";
import { useRouter } from "@tanstack/react-router";
import {
  Search,
  CreditCard,
  MapPin,
  Landmark,
  Package,
  Phone,
  Database,
  Wallet,
  Briefcase,
} from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from "@/components/ui/command";
import { useI18n } from "@/lib/i18n";
import { useHub, categorize } from "@/lib/hub";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Payments: CreditCard,
  Maps: MapPin,
  Government: Landmark,
  Logistics: Package,
  Telecom: Phone,
  Data: Database,
  Finance: Briefcase,
};

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchDialog({ open, onOpenChange }: SearchDialogProps) {
  console.log("dilog-> ", open);

  const { t, lang } = useI18n();
  const router = useRouter();
  const { apis } = useHub();
  const cats = categorize(apis);

  const handleSelect = (category: string) => {
    onOpenChange(false);
    router.navigate({
      to: "/docs/categories/$category",
      params: { category: category.toLowerCase().replace(/\s+/g, "-") },
    });
  };

  const handleApiSelect = (apiName: string, website: string) => {
    onOpenChange(false);
    window.open(website, "_blank");
  };

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder={t("search.placeholder")} />
      <CommandList>
        <CommandEmpty>{t("search.noResults")}</CommandEmpty>

        <CommandGroup heading={t("search.categories")}>
          {cats.map((c) => {
            const Icon = iconMap[c.name] || Database;
            return (
              <CommandItem key={c.name} onSelect={() => handleSelect(c.name)}>
                <Icon className="ml-2 h-4 w-4" />
                <span>{c.name}</span>
                <span className="mr-auto text-xs text-muted-foreground ms-2">
                  ({c.items.length})
                </span>
              </CommandItem>
            );
          })}
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t("search.topics")}>
          <CommandItem onSelect={() => handleSelect("Payments")}>
            <Wallet className="ml-2 h-4 w-4" />
            <span>Payment</span>
            <span className="mr-auto text-xs text-muted-foreground ms-2">(دفع إلكتروني)</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("Maps")}>
            <MapPin className="ml-2 h-4 w-4" />
            <span>Map</span>
            <span className="mr-auto text-xs text-muted-foreground ms-2">(خرائط وعناوين)</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("Government")}>
            <Landmark className="ml-2 h-4 w-4" />
            <span>Governorates</span>
            <span className="mr-auto text-xs text-muted-foreground ms-2">(المحافظات)</span>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect("Logistics")}>
            <Package className="ml-2 h-4 w-4" />
            <span>Districts & Villages</span>
            <span className="mr-auto text-xs text-muted-foreground ms-2">(مراكز وقرى)</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading={t("apis.title")}>
          {apis.slice(0, 10).map((api) => (
            <CommandItem key={api.name} onSelect={() => handleApiSelect(api.name, api.website)}>
              <span className="ml-2">{api.name}</span>
              <span className="mr-auto text-xs text-muted-foreground ms-2">({api.category})</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function useSearchShortcut() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  return { open, setOpen };
}
