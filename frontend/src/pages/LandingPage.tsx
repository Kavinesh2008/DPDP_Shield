import { ArrowRight, CheckCircle2, Info, Lock, Shield, Terminal } from 'lucide-react';
import { Container } from '../components/layout/Container';
import { Button } from '../components/ui/Button';
import { FeatureCard } from '../components/ui/FeatureCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import {
  FEATURES,
  PIPELINE_STEPS,
  SUPPORTED_PII_TARGETS,
  TECH_GROUPS,
} from '../data/landingData';

export function LandingPage() {
  return (
    <main>
      {/* Hero Section */}
      <section
        id="home"
        className="relative overflow-hidden border-b border-slate-800/70 bg-subtle-grid"
      >
        <Container className="py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Early-Stage Open-Source Platform · Commit 2</span>
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                Protect Indian Personal Data Before It Leaves Your Boundary
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                DPDP Shield is a planned privacy gateway designed to detect, classify,
                and redact sensitive Indian identifiers—such as Aadhaar, PAN, phone
                numbers, UPI IDs, and bank details—before text reaches external tools
                or AI providers.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="#get-started" size="lg">
                  Get Started
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button href="#features" variant="secondary" size="lg">
                  Explore Features
                </Button>
              </div>

              {/* Planned target identifiers */}
              <div className="mt-8 border-t border-slate-800/80 pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                  Target identifier categories (planned)
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {SUPPORTED_PII_TARGETS.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-slate-800 bg-slate-900/70 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Hero Conceptual Preview */}
            <div className="lg:col-span-6">
              <div className="rounded-2xl border border-slate-800/90 bg-[#0B111E]/95 shadow-2xl shadow-black/40">
                {/* Window Bar */}
                <div className="flex items-center justify-between border-b border-slate-800/80 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                    <span className="h-2.5 w-2.5 rounded-full bg-slate-700" aria-hidden="true" />
                    <span className="ml-2 font-mono text-xs text-slate-400">
                      privacy-gateway-concept
                    </span>
                  </div>
                  <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-300">
                    Static Illustration
                  </span>
                </div>

                {/* Before / After Conceptual Snippet */}
                <div className="space-y-4 p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
                  <div>
                    <div className="mb-2 flex items-center justify-between font-sans text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      <span>Sample Input Payload (Synthetic)</span>
                      <span className="text-rose-400">Sensitive</span>
                    </div>
                    <div className="rounded-lg border border-slate-800 bg-slate-950/80 p-3.5 text-slate-300">
                      <p>
                        Customer Aadhaar:{' '}
                        <span className="rounded bg-rose-500/15 px-1 py-0.5 text-rose-300">
                          XXXX-XXXX-4821
                        </span>
                      </p>
                      <p className="mt-1">
                        PAN:{' '}
                        <span className="rounded bg-rose-500/15 px-1 py-0.5 text-rose-300">
                          ABCDE1234F
                        </span>{' '}
                        · UPI:{' '}
                        <span className="rounded bg-rose-500/15 px-1 py-0.5 text-rose-300">
                          sample@upi
                        </span>
                      </p>
                      <p className="mt-1">
                        Phone:{' '}
                        <span className="rounded bg-rose-500/15 px-1 py-0.5 text-rose-300">
                          +91 98XXXXXX10
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Conceptual divider */}
                  <div className="flex items-center gap-3 font-sans text-[11px] text-sky-400">
                    <span className="h-px flex-1 bg-slate-800" aria-hidden="true" />
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-medium">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Planned Redaction Layer
                    </span>
                    <span className="h-px flex-1 bg-slate-800" aria-hidden="true" />
                  </div>

                  <div>
                    <div className="mb-2 flex items-center justify-between font-sans text-[11px] font-medium uppercase tracking-wider text-slate-400">
                      <span>Protected Output Preview</span>
                      <span className="inline-flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Sanitized
                      </span>
                    </div>
                    <div className="rounded-lg border border-sky-500/20 bg-slate-950/80 p-3.5 text-slate-300">
                      <p>
                        Customer Aadhaar:{' '}
                        <span className="rounded bg-sky-500/15 px-1 py-0.5 text-sky-300">
                          [AADHAAR_REDACTED]
                        </span>
                      </p>
                      <p className="mt-1">
                        PAN:{' '}
                        <span className="rounded bg-sky-500/15 px-1 py-0.5 text-sky-300">
                          [PAN_REDACTED]
                        </span>{' '}
                        · UPI:{' '}
                        <span className="rounded bg-sky-500/15 px-1 py-0.5 text-sky-300">
                          [UPI_REDACTED]
                        </span>
                      </p>
                      <p className="mt-1">
                        Phone:{' '}
                        <span className="rounded bg-sky-500/15 px-1 py-0.5 text-sky-300">
                          [PHONE_REDACTED]
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800/80 bg-slate-950/50 px-5 py-3 text-xs text-slate-500">
                  Conceptual preview using placeholder data. No live detection engine is
                  connected in Commit 2.
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Features Section */}
      <section id="features" className="border-b border-slate-800/70 py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Planned Capabilities"
            title="Built around Indian personal data protection"
            description="A modular architecture separating detection, classification, redaction, and auditability. Each capability below represents the planned platform roadmap."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                statusLabel={feature.statusLabel}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* How It Works / Architecture Section */}
      <section
        id="architecture"
        className="border-b border-slate-800/70 bg-[#0A0F1C]/60 py-16 sm:py-24"
      >
        <Container>
          <SectionHeading
            eyebrow="How It Works"
            title="Proposed privacy gateway pipeline"
            description="End-to-end processing flow designed to inspect, classify, and sanitize sensitive information before downstream sharing."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PIPELINE_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="relative flex flex-col rounded-xl border border-slate-800/90 bg-[#0D1321]/80 p-5"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-sky-400">
                      STEP {item.step}
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-md border border-slate-700/80 bg-slate-900 text-slate-300">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-base font-semibold text-white">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                  {idx < PIPELINE_STEPS.length - 1 && (
                    <span
                      className="mt-3 hidden font-mono text-[11px] text-slate-600 lg:block"
                      aria-hidden="true"
                    >
                      → Next: {PIPELINE_STEPS[idx + 1].title}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Technology & About Section */}
      <section id="about" className="border-b border-slate-800/70 py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Technology Stack"
            title="Transparent engineering foundation"
            description="Clear separation between the foundation configured today and the detection, storage, and gateway layers planned for upcoming commits."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TECH_GROUPS.map((group) => (
              <div
                key={group.title}
                className="flex flex-col rounded-xl border border-slate-800/90 bg-[#0D1321]/80 p-6"
              >
                <div className="mb-5 flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                  <span
                    className={
                      group.badgeTone === 'configured'
                        ? 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300'
                        : 'rounded-full border border-slate-700 bg-slate-800/80 px-2.5 py-0.5 text-[11px] font-medium text-slate-400'
                    }
                  >
                    {group.badge}
                  </span>
                </div>
                <ul className="space-y-3">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className="border-b border-slate-800/60 pb-3 last:border-b-0 last:pb-0"
                    >
                      <p className="text-sm font-medium text-slate-100">{item.name}</p>
                      <p className="text-xs text-slate-400">{item.role}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Honest Disclaimer */}
          <div className="mt-10 flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/50 p-5 text-sm text-slate-400">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-sky-400"
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              <strong className="font-medium text-slate-200">Project scope note:</strong>{' '}
              DPDP Shield is an independent software project designed to explore
              privacy-preserving data handling patterns. It is not legally certified or
              guaranteed to provide compliance with India&apos;s Digital Personal Data
              Protection Act, 2023.
            </p>
          </div>
        </Container>
      </section>

      {/* Get Started / Local Setup Section */}
      <section id="get-started" className="py-16 sm:py-24">
        <Container>
          <div className="rounded-2xl border border-slate-800 bg-gradient-to-b from-[#0E1628] to-[#090E1A] p-8 sm:p-10 lg:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-sky-400">
                  Local Development
                </p>
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  Ready to explore the codebase?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Commit 1 provides the FastAPI backend skeleton and Commit 2 establishes
                  this frontend layout. Start either workspace locally to inspect the
                  current foundation.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button href="#architecture" variant="secondary">
                    Review Architecture
                  </Button>
                  <Button href="#home" variant="ghost">
                    Back to Top
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-5 font-mono text-xs leading-relaxed text-slate-300">
                  <div className="mb-3 flex items-center gap-2 font-sans text-xs font-medium text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
                    <span>Run locally</span>
                  </div>
                  <p className="text-slate-500"># Frontend (Commit 2)</p>
                  <p className="text-sky-300">cd frontend &amp;&amp; npm install &amp;&amp; npm run dev</p>
                  <p className="mt-3 text-slate-500"># Backend foundation (Commit 1)</p>
                  <p className="text-sky-300">cd backend &amp;&amp; uvicorn app.main:app --reload</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
