import Navbar from '@/components/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import LogoBar from '@/components/LogoBar/LogoBar';
import Features from '@/components/Features/Features';
import HowItWorks from '@/components/HowItWorks/HowItWorks';
import Testimonials from '@/components/Testimonials/Testimonials';
import Pricing from '@/components/Pricing/Pricing';
import Faq from '@/components/Faq/Faq';
import CtaBanner from '@/components/CtaBanner/CtaBanner';
import Footer from '@/components/Footer/Footer';

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoBar />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <Faq />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
