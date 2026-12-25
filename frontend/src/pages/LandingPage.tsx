import { HeroSection } from '../components/sections/HeroSection';
import { ProblemSection } from '../components/sections/ProblemSection';
import { FeaturesSection } from '../components/sections/FeaturesSection';
import { HowItWorksSection } from '../components/sections/HowItWorksSection';
import { ArchitectureSection } from '../components/sections/ArchitectureSection';
import { TechnologySection } from '../components/sections/TechnologySection';
import { GetStartedSection } from '../components/sections/GetStartedSection';

export function LandingPage() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <FeaturesSection />
      <HowItWorksSection />
      <ArchitectureSection />
      <TechnologySection />
      <GetStartedSection />
    </main>
  );
}
