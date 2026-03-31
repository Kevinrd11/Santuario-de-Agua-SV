import { DomeSection } from '@/components/DomeSection';
import { ExperiencesSection } from '@/components/ExperiencesSection';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { HostSection } from '@/components/HostSection';
import { Navbar } from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ExperiencesSection />
        <DomeSection />
        <HostSection />
      </main>
      <Footer />
    </>
  );
}
