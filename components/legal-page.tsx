import Link from "next/link";
import type { ReactNode } from "react";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/site";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink/10">
        <div className="mx-auto max-w-3xl px-5 py-4 sm:px-8">
          <Link href="/" className="inline-flex items-center gap-2 font-mono text-sm font-bold tracking-[0.15em]">
            <span className="inline-block h-3 w-3 bg-signal" aria-hidden="true" />
            STEADY WINS®
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-16 font-body leading-relaxed sm:px-8 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_li]:mt-3 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="font-display text-5xl font-bold tracking-[-0.03em]">{title}</h1>
        <p className="font-mono text-xs tracking-[0.05em] text-ink/70">Effective {LEGAL_EFFECTIVE_DATE}</p>
        {children}
      </main>
    </div>
  );
}
