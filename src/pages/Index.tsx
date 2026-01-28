import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import HeroSection from "@/components/HeroSection";
import MissionBriefing from "@/components/MissionBriefing";
import EventCarousel from "@/components/EventCarousel";
import AccommodationSection from "@/components/AccommodationSection";
import NewFooter from "@/components/NewFooter";

const Index = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      {/* Starfield Background */}
      <StarfieldBackground />
      
      {/* Content */}
      <div className="relative z-10">
        <ControlDeckNavbar />
        <HeroSection />
        <MissionBriefing />
        <EventCarousel />
        <AccommodationSection />
        <NewFooter />
      </div>
    </div>
  );
};

export default Index;
