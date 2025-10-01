import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import MissionSection from '@/components/MissionSection';
import CouncilCarousel from '@/components/CouncilCarousel';
import InitiativesSection from '@/components/InitiativesSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <MissionSection />
      <CouncilCarousel />
      <InitiativesSection />
      <Footer />
    </main>
  );
}