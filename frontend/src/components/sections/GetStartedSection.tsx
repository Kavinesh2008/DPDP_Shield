import { Terminal } from 'lucide-react';
import { Container } from '../layout/Container';
import { Button } from '../ui/Button';

export function GetStartedSection() {
  return (
    <section id="get-started" className="py-16 sm:py-24">
      <Container>
        <div className="glass-card rounded-2xl border border-slate-800 p-8 sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                Local Development
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Explore the initial foundation locally
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
                Backend integration is not part of this commit yet. You can run the
                FastAPI foundation and this React interface independently to review
                the current structure.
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
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                  <span>Quick start commands</span>
                </div>
                <p className="text-slate-500"># Frontend interface</p>
                <p className="text-sky-300">cd frontend &amp;&amp; npm install &amp;&amp; npm run dev</p>
                <p className="mt-3 text-slate-500"># Backend foundation</p>
                <p className="text-sky-300">cd backend &amp;&amp; uvicorn app.main:app --reload</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
