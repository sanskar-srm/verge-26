import StarfieldBackground from "@/components/StarfieldBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsSection from "@/components/StatsSection";
import AboutSection from "@/components/AboutSection";
import EventsSection from "@/components/EventsSection";
import AccommodationSection from "@/components/AccommodationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Starfield Background */}
      <StarfieldBackground />
      
      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <StatsSection />
        <AboutSection />
        <EventsSection />
        <AccommodationSection />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
