import { Info } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { ARCHITECTURE_LAYERS } from '../../data/landingData';

export function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="border-b border-slate-800/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Architecture"
          title="Layered, modular system design"
          description="Clear separation across frontend, backend gateway, detection/redaction engine, and storage layers—with honest status labels distinguishing configured foundations from planned work."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {ARCHITECTURE_LAYERS.map((layer) => {
            const Icon = layer.icon;
            const isConfigured = layer.status === 'Configured';
            return (
              <article
                key={layer.id}
                className="glass-card flex flex-col rounded-xl border border-slate-800/80 p-6 transition-colors duration-200 hover:border-cyan-500/35"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-sky-400">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        {layer.layer}
                      </p>
                      <h3 className="text-base font-semibold text-white">
                        {layer.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={
                      isConfigured
                        ? 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300'
                        : 'rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-400'
                    }
                  >
                    {layer.status}
                  </span>
                </div>

                <p className="text-sm text-slate-300">{layer.summary}</p>
                <ul className="mt-4 space-y-2 border-t border-slate-800/70 pt-4 text-xs text-slate-400">
                  {layer.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400/80"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Scope note */}
        <div className="mt-10 flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-sm text-slate-400">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
            aria-hidden="true"
          />
          <p className="leading-relaxed">
            <strong className="font-medium text-slate-200">
              Engineering scope note:
            </strong>{' '}
            DPDP Shield is a privacy engineering project built to explore practical
            data protection workflows. It is not legally certified and does not
            guarantee compliance with India&apos;s Digital Personal Data Protection
            Act, 2023.
          </p>
        </div>
      </Container>
    </section>
  );
}
