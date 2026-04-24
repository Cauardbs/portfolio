import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function LocaleNotFound() {
  return (
    <main className="flex min-h-[70vh] flex-1 items-center justify-center px-4 py-20">
      <div className="flex max-w-xl flex-col items-center gap-6 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          404
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Página não encontrada / Page not found
          </h1>
          <p className="text-base text-muted-foreground">
            O endereço que você acessou não existe. / The address you
            visited doesn&apos;t exist.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Link
            href="/pt"
            className={cn(buttonVariants({ variant: "default", size: "lg" }))}
          >
            Voltar para a home
          </Link>
          <Link
            href="/en"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Back to home
          </Link>
        </div>
      </div>
    </main>
  );
}
