import { ArrowRight, CheckCircle2, Lock, Shield, Sparkles } from 'lucide-react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';
import { SUPPORTED_PII_TARGETS } from '../../data/landingData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-800/70 bg-subtle-grid"
    >
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Hero Copy */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
              <Shield className="h-3.5 w-3.5" aria-hidden="true" />
              <span>AI-Powered Indian PII Protection · Early Build</span>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
              Your Data. Your Control.{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Your Privacy.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
              DPDP Shield is a privacy engineering platform designed to detect,
              classify, and redact sensitive Indian personal data before prompts or
              text payloads reach external AI services and third-party APIs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#features" size="lg">
                Explore Platform
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button href="#how-it-works" variant="secondary" size="lg">
                Learn How It Works
              </Button>
            </div>

            <div className="mt-8 border-t border-slate-800/80 pt-6">
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Planned Indian identifier targets
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {SUPPORTED_PII_TARGETS.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-slate-800/90 bg-slate-900/70 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Conceptual Privacy Protection Visual */}
          <div className="animate-fade-up-delay lg:col-span-6">
            <div className="glass-card rounded-2xl border border-slate-700/70 shadow-2xl shadow-black/50">
              {/* Header Bar */}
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

              <div className="space-y-4 p-5">
                {/* Step 1: Raw Input */}
                <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    <span>1 · Incoming Text (Placeholder)</span>
                    <span className="text-rose-400">Unprotected</span>
                  </div>
                  <div className="font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    <p>
                      Aadhaar:{' '}
                      <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300">
                        XXXX-XXXX-4821
                      </span>
                    </p>
                    <p className="mt-1">
                      PAN:{' '}
                      <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300">
                        ABCDE1234F
                      </span>{' '}
                      · UPI:{' '}
                      <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300">
                        example@upi
                      </span>
                    </p>
                    <p className="mt-1">
                      Phone:{' '}
                      <span className="rounded bg-rose-500/15 px-1.5 py-0.5 text-rose-300">
                        +91 98XXXXXX10
                      </span>
                    </p>
                  </div>
                </div>

                {/* Step 2: Gateway Concept */}
                <div className="flex items-center gap-3 text-[11px] text-cyan-300">
                  <span className="h-px flex-1 bg-slate-800" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 font-medium">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Planned Detection &amp; Redaction Layer
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="h-px flex-1 bg-slate-800" aria-hidden="true" />
                </div>

                {/* Step 3: Sanitized Output */}
                <div className="rounded-xl border border-cyan-500/25 bg-slate-950/80 p-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-medium uppercase tracking-wider text-slate-400">
                    <span>2 · Sanitized Output Concept</span>
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Protected
                    </span>
                  </div>
                  <div className="font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                    <p>
                      Aadhaar:{' '}
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300">
                        [AADHAAR_REDACTED]
                      </span>
                    </p>
                    <p className="mt-1">
                      PAN:{' '}
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300">
                        [PAN_REDACTED]
                      </span>{' '}
                      · UPI:{' '}
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300">
                        [UPI_REDACTED]
                      </span>
                    </p>
                    <p className="mt-1">
                      Phone:{' '}
                      <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300">
                        [PHONE_REDACTED]
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800/80 bg-slate-950/50 px-5 py-3 text-xs text-slate-500">
                Conceptual workflow preview using synthetic placeholders. No live
                detection or backend API is connected yet.
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
