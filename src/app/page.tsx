import Header from '@/components/landing/header';
import Hero from '@/components/landing/hero';
import Services from '@/components/landing/services';
import WhyMe from '@/components/landing/why-me';
import Projects from '@/components/landing/projects';
import Process from '@/components/landing/process';
import FinalCta from '@/components/landing/final-cta';
import Footer from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <WhyMe />
        <Projects />
        <Process />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
