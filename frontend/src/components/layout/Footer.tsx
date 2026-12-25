import { ShieldCheck } from 'lucide-react';
import { Container } from './Container';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Problem', href: '#problem' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'About', href: '#about' },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#04070F]">
      <Container className="py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
          {/* Project info */}
          <div className="lg:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight">
                DPDP <span className="text-cyan-400">Shield</span>
              </span>
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              AI-powered Indian personal data detection, protection, and redaction
              platform. Built as an open-source privacy engineering project.
            </p>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Navigation
            </h3>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Developer information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Developer
            </h3>
            <p className="mt-3 text-sm text-slate-400">DPDP Shield Maintainers</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Portfolio project under active development. Repository and contact
              links available in project README.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/70 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DPDP Shield. MIT License.</p>
          <p>
            Initial frontend interface — detection, redaction, and backend
            integrations are planned.
          </p>
        </div>
      </Container>
    </footer>
  );
}
