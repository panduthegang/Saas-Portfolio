import { AboutSection } from '../components/AboutSection';
import { CaseStudiesSection } from '../components/CaseStudiesSection';
import { HeroSection } from '../components/HeroSection';
import { InsightsSection } from '../components/InsightsSection';
import { ServicesSection } from '../components/ServicesSection';
import { StatisticsSection } from '../components/StatisticsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <CaseStudiesSection />
      <AboutSection />
      <StatisticsSection />
      <ServicesSection />
      <InsightsSection />
    </>
  );
}
