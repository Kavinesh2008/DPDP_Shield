import { Container } from '../layout/Container';
import { FeatureCard } from '../ui/FeatureCard';
import { SectionHeading } from '../ui/SectionHeading';
import { FEATURES } from '../../data/landingData';

export function FeaturesSection() {
  return (
    <section id="features" className="border-b border-slate-800/70 py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Planned Capabilities"
          title="Designed specifically for Indian PII workflows"
          description="A modular set of privacy engineering capabilities planned across upcoming commits. All features below are currently on the roadmap and not yet implemented."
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
  );
}
