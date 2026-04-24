"use client";

import { Languages } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { locales, type Locale } from "@/lib/i18n";

export function LocaleToggle({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const next = locales.find((locale) => locale !== current) ?? current;
  const nextPath = pathname.replace(
    new RegExp(`^/${current}(?=/|$)`),
    `/${next}`
  );

  return (
    <Link
      href={nextPath}
      aria-label={`${label}: ${next.toUpperCase()}`}
      className={cn(
        buttonVariants({ variant: "ghost", size: "sm" }),
        "gap-1.5 text-[0.7rem] uppercase tracking-wider"
      )}
    >
      <Languages aria-hidden />
      {next.toUpperCase()}
    </Link>
  );
}
