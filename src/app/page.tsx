import { ContactMe } from '@/components/ui/contactMe';
import { Experience } from '@/components/ui/experience';
import { Footer } from '@/components/ui/footer';
import { Header } from '@/components/ui/header';
import { HeroSection } from '@/components/ui/heroSection';
import { Projects } from '@/components/ui/projects';
import { Skills } from '@/components/ui/skills';
import { Toaster } from '@/components/ui/sonner';

export default function Portfolio() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSection />
        <Projects />
        <Experience />
        <Skills />
        <ContactMe />
      </main>
      <Footer />
      <Toaster />
    </>
  );
}
