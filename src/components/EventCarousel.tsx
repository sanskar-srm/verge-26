import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { 
  Code, Search, Lightbulb, Wrench, Bug, Camera, Zap, Lock, 
  Bot, Cpu, Gauge, RotateCcw, Route, Palette, Rocket 
} from "lucide-react";
import EventModal from "./EventModal";

const events = [
  { icon: Code, title: "SRM Builds", subtitle: "30+ Hour Hackathon", description: "Build, innovate, and compete in this intense coding marathon.", prize: "₹2,00,000+", date: "March 2026", color: "primary" },
  { icon: Search, title: "Cryptic Hunt", subtitle: "Treasure Hunt", description: "Unravel mysteries and decode clues in this thrilling adventure.", prize: "₹25,000", date: "March 2026", color: "space-purple" },
  { icon: Lightbulb, title: "Innowave", subtitle: "Ideathon", description: "Transform your boldest ideas into reality.", prize: "₹10,000", date: "March 2026", color: "space-pink" },
  { icon: Wrench, title: "Bridge O Mania", subtitle: "Engineering Challenge", description: "Design and build the strongest bridge structure.", prize: "₹15,000", date: "March 2026", color: "primary" },
  { icon: Bug, title: "Bug Bounty", subtitle: "Security Hunt", description: "Find vulnerabilities and bugs in complex systems.", prize: "₹20,000", date: "March 2026", color: "space-purple" },
  { icon: Camera, title: "Snap Syntax", subtitle: "Photography + Code", description: "Capture the essence of tech through your lens.", prize: "₹8,000", date: "March 2026", color: "space-pink" },
  { icon: Zap, title: "Code Blitz", subtitle: "Speed Coding", description: "Race against time in rapid-fire coding challenges.", prize: "₹12,000", date: "March 2026", color: "primary" },
  { icon: Lock, title: "Root Access Denied", subtitle: "CTF Challenge", description: "Hack your way through security barriers.", prize: "₹30,000", date: "March 2026", color: "space-purple" },
  { icon: Bot, title: "Robo Liga", subtitle: "Robotics Battle", description: "Build and battle your robotic creations.", prize: "₹25,000", date: "March 2026", color: "space-pink" },
  { icon: Cpu, title: "Mark 1", subtitle: "Hardware Sprint", description: "Design innovative hardware solutions.", prize: "₹18,000", date: "March 2026", color: "primary" },
  { icon: Gauge, title: "Velocity", subtitle: "Speed Challenge", description: "Test your skills under extreme time pressure.", prize: "₹10,000", date: "March 2026", color: "space-purple" },
  { icon: RotateCcw, title: "Revvo", subtitle: "Reverse Engineering", description: "Decode and understand complex systems.", prize: "₹15,000", date: "March 2026", color: "space-pink" },
  { icon: Route, title: "Tracert", subtitle: "Network Challenge", description: "Navigate the digital pathways and networks.", prize: "₹12,000", date: "March 2026", color: "primary" },
  { icon: Palette, title: "Artistic Aura", subtitle: "Digital Art", description: "Express creativity through digital masterpieces.", prize: "₹8,000", date: "March 2026", color: "space-purple" },
  { icon: Rocket, title: "StartUp EXPO", subtitle: "Pitch Competition", description: "Pitch your startup idea to investors.", prize: "₹50,000", date: "March 2026", color: "space-pink" },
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

const EventCarousel = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<typeof events[0] | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  // Duplicate events for seamless infinite scroll
  const duplicatedEvents = [...events, ...events];

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setScrollPosition((prev) => {
        const newPosition = prev + 1;
        // Reset when we've scrolled through the first set
        if (scrollRef.current) {
          const halfWidth = scrollRef.current.scrollWidth / 2;
          if (newPosition >= halfWidth) {
            return 0;
          }
        }
        return newPosition;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [isPaused]);

  const handleLearnMore = (event: typeof events[0]) => {
    setSelectedEvent(event);
    setIsModalOpen(true);
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Section Header */}
      <div className="container px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// MISSION OBJECTIVES</p>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            15 <span className="text-gradient-purple">Stellar</span> Events
          </h2>
        </motion.div>
      </div>

      {/* Carousel Container */}
      <div
        className="relative overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        {/* Scrolling Container */}
        <motion.div
          ref={scrollRef}
          className="flex gap-6 py-4"
          animate={{ x: -scrollPosition }}
          transition={{ duration: 0, ease: "linear" }}
        >
          {duplicatedEvents.map((event, index) => {
            const styles = colorStyles[event.color as keyof typeof colorStyles];
            
            return (
              <motion.div
                key={`${event.title}-${index}`}
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
                className="flex-shrink-0 w-72 md:w-80"
              >
                <div className="glass-card h-full p-6 group relative overflow-hidden">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{
                      backgroundColor: styles.bg,
                      border: `1px solid ${styles.border}`,
                    }}
                  >
                    <event.icon className="w-7 h-7" style={{ color: styles.text }} />
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">{event.title}</h3>
                  <p className="font-orbitron text-xs tracking-wider mb-3" style={{ color: styles.text }}>
                    {event.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-2">
                    {event.description}
                  </p>

                  {/* Date & Prize */}
                  <div className="flex items-center justify-between mb-4 text-xs">
                    <span className="text-muted-foreground">{event.date}</span>
                    <span className="font-orbitron font-bold text-foreground">{event.prize}</span>
                  </div>

                  {/* Learn More Button */}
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
        </motion.div>
      </div>

      {/* Event Modal */}
      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        event={selectedEvent}
      />
    </section>
  );
};

export default EventCarousel;
