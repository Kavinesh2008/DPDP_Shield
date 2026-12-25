import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { PIPELINE_STEPS } from '../../data/landingData';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-slate-800/70 bg-[#070C18]/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="How It Works"
          title="End-to-end privacy protection workflow"
          description="Proposed six-stage pipeline ensuring sensitive fields are inspected, classified, masked, and reviewed before leaving your environment."
        />

        {/* Flow Summary Strip */}
        <div className="mt-8 hidden flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-4 py-3 font-mono text-xs text-slate-300 lg:flex">
          {PIPELINE_STEPS.map((item, idx) => (
            <div key={item.step} className="inline-flex items-center gap-2">
              <span className="text-cyan-300">{item.title}</span>
              {idx < PIPELINE_STEPS.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-slate-600" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PIPELINE_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card flex flex-col rounded-xl border border-slate-800/80 p-5 transition-colors duration-200 hover:border-sky-500/40"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-sky-400">
                    STEP {item.step}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/80 bg-slate-900 text-cyan-300">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
