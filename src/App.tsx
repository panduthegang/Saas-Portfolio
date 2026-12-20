import { MotionConfig } from 'framer-motion';
import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { InsightsSection } from './components/InsightsSection';
import { LoadingScreen } from './components/LoadingScreen';
import { ServicesSection } from './components/ServicesSection';
import { StatisticsSection } from './components/StatisticsSection';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-paper text-cobalt">
        {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
        <Header />
        <main className="flex-1">
          <HeroSection />
          <StatisticsSection />
          <ServicesSection />
          <InsightsSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
