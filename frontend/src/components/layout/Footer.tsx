import { BookOpen, Github, ShieldCheck } from 'lucide-react';
import { Container } from './Container';

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#050810]">
      <Container className="py-10 sm:py-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-sky-500/30 bg-sky-500/10 text-sky-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                DPDP <span className="text-sky-400">Shield</span>
              </span>
            </a>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">
              AI-powered Indian personal data detection, protection, and redaction
              platform. Early-stage open-source project under active development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <a
              href="#get-started"
              aria-label="GitHub repository placeholder"
              className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub (Link TBD)</span>
            </a>
            <a
              href="#about"
              aria-label="Documentation placeholder"
              className="inline-flex items-center gap-2 rounded-md border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Docs (Link TBD)</span>
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DPDP Shield. Licensed under MIT.</p>
          <p>
            Commit 2: Initial UI layout only — detection &amp; redaction APIs are not
            yet implemented.
          </p>
        </div>
      </Container>
    </footer>
  );
}
