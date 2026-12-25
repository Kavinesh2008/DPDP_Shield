import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  statusLabel?: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  statusLabel,
}: FeatureCardProps) {
  return (
    <article className="glass-card group flex h-full flex-col rounded-xl border border-slate-800/80 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-sky-950/30">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/90 text-cyan-400 transition-colors duration-200 group-hover:border-cyan-500/40 group-hover:bg-cyan-500/10">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        {statusLabel && (
          <span className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-slate-400">
            {statusLabel}
          </span>
        )}
      </div>
      <h3 className="text-base font-semibold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{description}</p>
    </article>
  );
}
