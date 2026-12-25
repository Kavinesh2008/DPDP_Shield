import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { TECH_STACK } from '../../data/landingData';

export function TechnologySection() {
  return (
    <section
      id="about"
      className="border-b border-slate-800/70 bg-[#070C18]/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="Technology Stack"
          title="Modern tools chosen for clarity and extensibility"
          description="Transparent overview of the technologies configured today alongside the detection, database, security, and DevOps stack planned for later phases."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {TECH_STACK.map((tech) => {
            const Icon = tech.icon;
            const isConfigured = tech.status === 'Configured';
            return (
              <div
                key={tech.name}
                className="glass-card flex items-start gap-4 rounded-xl border border-slate-800/80 p-5 transition-colors duration-200 hover:border-sky-500/35"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-cyan-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-sm font-semibold text-white">
                      {tech.name}
                    </h3>
                    <span
                      className={
                        isConfigured
                          ? 'shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-300'
                          : 'shrink-0 rounded-full border border-slate-700 bg-slate-800/80 px-2 py-0.5 text-[10px] font-medium text-slate-400'
                      }
                    >
                      {tech.status}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    {tech.category}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {tech.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
