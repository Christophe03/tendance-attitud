import { ThemeProvider } from '@/context/ThemeContext';
import Header from '@/components/layout/Header';
import HeroSection from '@/components/home/HeroSection';
import ServicesGrid from '@/components/home/ServicesGrid';
import ServicesSection from '@/components/home/ServicesSection';
import AboutSection from '@/components/home/AboutSection';
import InstagramSection from '@/components/home/InstagramSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import FaqSection from '@/components/home/FaqSection';
import ContactMapSection from '@/components/home/ContactMapSection';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden bg-[#FAF8F5] dark:bg-[#242B17] text-[#242B17] dark:text-[#FDFBF7] transition-colors duration-300 selection:bg-[#FFE88B] selection:text-[#242B17]">
        <Header />
        <main id="main-content">
          <HeroSection />
          <ServicesGrid />
          <ServicesSection />
          <AboutSection />
          <InstagramSection />
          <ReviewsSection />
          {/* <FaqSection /> */}
          <ContactMapSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
