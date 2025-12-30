'use client';

import { Zap } from 'lucide-react';
import NavMenu from '@/features/landingpage/components/nav-menu';
import Background from '@/features/landingpage/components/background';
import HeroSection from '@/features/landingpage/components/hero-section';
import FeatureSection from '@/features/landingpage/components/feature-section';
import HowItWorkSection from '@/features/landingpage/components/how-it-work-section';
import SecuritySection from '@/features/landingpage/components/security-section';
import Footer from '../components/footer';

export default function LandingPage() {
  return (
    <div className='min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black relative overflow-hidden scroll-smooth'>
      <Background />
      <NavMenu />

      <main>
        <HeroSection />
        <FeatureSection />
        <HowItWorkSection />
        <SecuritySection />
      </main>

      <Footer />
    </div>
  );
}
