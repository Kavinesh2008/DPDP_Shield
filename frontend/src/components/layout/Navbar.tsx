import { useState } from 'react';
import { Menu, ShieldCheck, X } from 'lucide-react';
import { Container } from './Container';
import { Button } from '../ui/Button';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#070B14]/85 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <a
            href="#home"
            className="flex items-center gap-2.5 rounded-md text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label="DPDP Shield Home"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight sm:text-base">
              DPDP <span className="text-sky-400">Shield</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-1.5 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:flex">
            <Button href="#get-started" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-800/80 bg-[#070B14] md:hidden"
        >
          <Container className="py-4">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800/70 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 border-t border-slate-800/80 pt-3">
                <Button
                  href="#get-started"
                  size="md"
                  className="w-full"
                  onClick={handleLinkClick}
                >
                  Get Started
                </Button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
