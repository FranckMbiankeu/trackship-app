/**
 * Page d'accueil principale
 */

import { HeroSection } from '@/components/home/HeroSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { CarriersSection } from '@/components/home/CarriersSection';
import { StatsSection } from '@/components/home/StatsSection';
import { CTASection } from '@/components/home/CTASection';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <FeaturesSection />
      <CarriersSection />
      <StatsSection />
      <CTASection />
    </main>
  );
}
