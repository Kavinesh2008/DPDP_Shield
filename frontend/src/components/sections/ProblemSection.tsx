import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { PROBLEMS } from '../../data/landingData';

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="border-b border-slate-800/70 bg-[#070C18]/70 py-16 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="The Problem"
          title="Sensitive personal data leaks easily into AI prompts and APIs"
          description="Modern teams share unstructured text across external tools every day. Without dedicated Indian PII guardrails, personal and financial identifiers can leave your boundary unnoticed."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROBLEMS.map((problem) => {
            const Icon = problem.icon;
            return (
              <article
                key={problem.id}
                className="glass-card flex flex-col rounded-xl border border-slate-800/80 p-5 transition-colors duration-200 hover:border-rose-500/35"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-white">
                  {problem.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {problem.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
