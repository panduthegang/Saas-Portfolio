import { AboutSection } from '../components/AboutSection';
import { HeroSection } from '../components/HeroSection';
import { InsightsSection } from '../components/InsightsSection';
import { ServicesSection } from '../components/ServicesSection';
import { StatisticsSection } from '../components/StatisticsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <StatisticsSection />
      <ServicesSection />
      <InsightsSection />
    </>
  );
}
