import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { 
  Code, Search, Lightbulb, Wrench, Bug, Camera, Zap, Lock, 
  Bot, Cpu, Gauge, RotateCcw, Route, Palette, Rocket 
} from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";
import EventModal from "@/components/EventModal";

const events = [
  { icon: Code, title: "SRM Builds", subtitle: "30+ Hour Hackathon", description: "Build, innovate, and compete in this intense coding marathon.", prize: "₹2,00,000+", date: "March 2025", color: "primary" },
  { icon: Search, title: "Cryptic Hunt", subtitle: "Treasure Hunt", description: "Unravel mysteries and decode clues in this thrilling adventure.", prize: "₹25,000", date: "March 2025", color: "space-purple" },
  { icon: Lightbulb, title: "Innowave", subtitle: "Ideathon", description: "Transform your boldest ideas into reality.", prize: "₹10,000", date: "March 2025", color: "space-pink" },
  { icon: Wrench, title: "Bridge O Mania", subtitle: "Engineering Challenge", description: "Design and build the strongest bridge structure.", prize: "₹15,000", date: "March 2025", color: "primary" },
  { icon: Bug, title: "Bug Bounty", subtitle: "Security Hunt", description: "Find vulnerabilities and bugs in complex systems.", prize: "₹20,000", date: "March 2025", color: "space-purple" },
  { icon: Camera, title: "Snap Syntax", subtitle: "Photography + Code", description: "Capture the essence of tech through your lens.", prize: "₹8,000", date: "March 2025", color: "space-pink" },
  { icon: Zap, title: "Code Blitz", subtitle: "Speed Coding", description: "Race against time in rapid-fire coding challenges.", prize: "₹12,000", date: "March 2025", color: "primary" },
  { icon: Lock, title: "Root Access Denied", subtitle: "CTF Challenge", description: "Hack your way through security barriers.", prize: "₹30,000", date: "March 2025", color: "space-purple" },
  { icon: Bot, title: "Robo Liga", subtitle: "Robotics Battle", description: "Build and battle your robotic creations.", prize: "₹25,000", date: "March 2025", color: "space-pink" },
  { icon: Cpu, title: "Mark 1", subtitle: "Hardware Sprint", description: "Design innovative hardware solutions.", prize: "₹18,000", date: "March 2025", color: "primary" },
  { icon: Gauge, title: "Velocity", subtitle: "Speed Challenge", description: "Test your skills under extreme time pressure.", prize: "₹10,000", date: "March 2025", color: "space-purple" },
  { icon: RotateCcw, title: "Revvo", subtitle: "Reverse Engineering", description: "Decode and understand complex systems.", prize: "₹15,000", date: "March 2025", color: "space-pink" },
  { icon: Route, title: "Tracert", subtitle: "Network Challenge", description: "Navigate the digital pathways and networks.", prize: "₹12,000", date: "March 2025", color: "primary" },
  { icon: Palette, title: "Artistic Aura", subtitle: "Digital Art", description: "Express creativity through digital masterpieces.", prize: "₹8,000", date: "March 2025", color: "space-purple" },
  { icon: Rocket, title: "StartUp EXPO", subtitle: "Pitch Competition", description: "Pitch your startup idea to investors.", prize: "₹50,000", date: "March 2025", color: "space-pink" },
];

const colorStyles = {
  primary: {
    bg: "hsl(187 96% 42% / 0.1)",
    border: "hsl(187 96% 42% / 0.3)",
    text: "hsl(187 96% 42%)",
  },
  "space-purple": {
    bg: "hsl(263 70% 50% / 0.1)",
    border: "hsl(263 70% 50% / 0.3)",
    text: "hsl(263 70% 50%)",
  },
  "space-pink": {
    bg: "hsl(330 100% 71% / 0.1)",
    border: "hsl(330 100% 71% / 0.3)",
    text: "hsl(330 100% 71%)",
  },
};

const Events = () => {
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLearnMore = (event: typeof events[0]) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <StarfieldBackground />
      <div className="relative z-10">
        <ControlDeckNavbar />

        {/* Hero */}
        <section className="pt-32 pb-16">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// ALL EVENTS</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                15 <span className="text-gradient-purple">Stellar</span> Events
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Explore all the competitions and challenges awaiting you at Verge 2025
              </p>
            </motion.div>
          </div>
        </section>

        {/* Events Grid */}
        <section className="py-12 pb-24">
          <div className="container px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event, index) => {
                const styles = colorStyles[event.color as keyof typeof colorStyles];

                return (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="glass-card p-6 group"
                  >
                    {/* Icon */}
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform"
                      style={{ backgroundColor: styles.bg, border: `1px solid ${styles.border}` }}
                    >
                      <event.icon className="w-7 h-7" style={{ color: styles.text }} />
                    </div>

                    {/* Content */}
                    <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">{event.title}</h3>
                    <p className="font-orbitron text-xs tracking-wider mb-3" style={{ color: styles.text }}>
                      {event.subtitle}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {event.description}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs text-muted-foreground">{event.date}</p>
                        <p className="font-orbitron font-bold text-foreground">{event.prize}</p>
                      </div>
                      <button
                        onClick={() => handleLearnMore(event)}
                        className="flex items-center gap-2 text-sm font-medium group/btn"
                        style={{ color: styles.text }}
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <NewFooter />
      </div>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        event={selectedEvent}
      />
    </div>
  );
};

export default Events;
