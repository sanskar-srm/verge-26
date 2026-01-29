import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { ArrowRight, X, ExternalLink, Calendar, Trophy } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const events = [
  { id: "srm-builds", title: "SRM Builds", subtitle: "30+ Hour Hackathon", description: "Build, innovate, and compete in this intense coding marathon. Teams of up to 4 members work on groundbreaking solutions.", prize: "₹2,00,000+", date: "March 1-2, 2025", image: "/events/srm-builds.png", color: "primary" },
  { id: "cryptic-hunt", title: "Cryptic Hunt", subtitle: "Treasure Hunt", description: "Unravel mysteries and decode clues in this thrilling adventure through campus.", prize: "₹25,000", date: "March 2, 2025", image: "/events/cryptic-hunt.png", color: "space-purple" },
  { id: "innowave", title: "Innowave", subtitle: "Ideathon", description: "Transform your boldest ideas into reality and pitch to industry experts.", prize: "₹10,000", date: "March 1, 2025", image: "/events/innowave.png", color: "space-pink" },
  { id: "bridge-o-mania", title: "Bridge O Mania", subtitle: "Engineering Challenge", description: "Design and build the strongest bridge structure using limited materials.", prize: "₹15,000", date: "March 2, 2025", image: "/events/bridge-o-mania.png", color: "primary" },
  { id: "bug-bounty", title: "Bug Bounty", subtitle: "Security Hunt", description: "Find vulnerabilities and bugs in complex systems before time runs out.", prize: "₹20,000", date: "March 1, 2025", image: "/events/bug-bounty.png", color: "space-purple" },
  { id: "snap-syntax", title: "Snap Syntax", subtitle: "Photography + Code", description: "Capture the essence of tech through your lens and code.", prize: "₹8,000", date: "March 2, 2025", image: "/events/snap-syntax.png", color: "space-pink" },
  { id: "code-blitz", title: "Code Blitz", subtitle: "Speed Coding", description: "Race against time in rapid-fire coding challenges.", prize: "₹12,000", date: "March 1, 2025", image: "/events/code-blitz.png", color: "primary" },
  { id: "root-access-denied", title: "Root Access Denied", subtitle: "CTF Challenge", description: "Hack your way through multiple security layers in this CTF competition.", prize: "₹30,000", date: "March 1-2, 2025", image: "/events/root-access-denied.png", color: "space-purple" },
  { id: "robo-liga", title: "Robo Liga", subtitle: "Robotics Battle", description: "Build and battle your robotic creations in the arena.", prize: "₹25,000", date: "March 2, 2025", image: "/events/robo-liga.png", color: "space-pink" },
  { id: "mark-1", title: "Mark 1", subtitle: "Hardware Sprint", description: "Design innovative hardware solutions in this sprint challenge.", prize: "₹18,000", date: "March 1, 2025", image: "/events/mark-1.png", color: "primary" },
  { id: "velocity", title: "Velocity", subtitle: "Speed Challenge", description: "Test your skills under extreme time pressure.", prize: "₹10,000", date: "March 2, 2025", image: "/events/velocity.png", color: "space-purple" },
  { id: "revvo", title: "Revvo", subtitle: "Reverse Engineering", description: "Decode and understand complex systems to find solutions.", prize: "₹15,000", date: "March 1, 2025", image: "/events/revvo.png", color: "space-pink" },
  { id: "tracert", title: "Tracert", subtitle: "Network Challenge", description: "Navigate the digital pathways and networks.", prize: "₹12,000", date: "March 2, 2025", image: "/events/tracert.png", color: "primary" },
  { id: "artistic-aura", title: "Artistic Aura", subtitle: "Digital Art", description: "Express creativity through digital masterpieces.", prize: "₹8,000", date: "March 1, 2025", image: "/events/artistic-aura.png", color: "space-purple" },
  { id: "startup-expo", title: "StartUp EXPO", subtitle: "Pitch Competition", description: "Pitch your startup idea to real investors and mentors.", prize: "₹50,000", date: "March 2, 2025", image: "/events/startup-expo.png", color: "space-pink" },
];

const colorStyles = {
  primary: {
    bg: "bg-primary/10",
    border: "border-primary/30",
    text: "text-primary",
    glow: "shadow-[0_0_30px_hsl(187_96%_42%/0.3)]",
  },
  "space-purple": {
    bg: "bg-space-purple/10",
    border: "border-space-purple/30",
    text: "text-space-purple",
    glow: "shadow-[0_0_30px_hsl(263_70%_50%/0.3)]",
  },
  "space-pink": {
    bg: "bg-space-pink/10",
    border: "border-space-pink/30",
    text: "text-space-pink",
    glow: "shadow-[0_0_30px_hsl(330_100%_71%/0.3)]",
  },
};

const Events = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleCardClick = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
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
                Click on any event to explore details and register
              </p>
            </motion.div>
          </div>
        </section>

        {/* Events Grid with Expandable Cards */}
        <section className="py-12 pb-24">
          <div className="container px-4">
            <LayoutGroup>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {events.map((event, index) => {
                    const styles = colorStyles[event.color as keyof typeof colorStyles];
                    const isExpanded = expandedId === event.id;

                    return (
                      <motion.div
                        key={event.id}
                        layoutId={event.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.03 }}
                        onClick={() => handleCardClick(event.id)}
                        className={`glass-card overflow-hidden cursor-pointer transition-all ${
                          isExpanded ? `${styles.glow} col-span-1 sm:col-span-2 lg:col-span-3` : "hover:scale-[1.02]"
                        }`}
                      >
                        <motion.div layout className="p-6">
                          <div className={`flex ${isExpanded ? "flex-col md:flex-row gap-6" : "flex-col"}`}>
                            {/* Event Image */}
                            <motion.div
                              layout
                              className={`relative rounded-xl overflow-hidden ${styles.bg} ${styles.border} border ${
                                isExpanded ? "w-full md:w-64 h-48 md:h-64 flex-shrink-0" : "w-full h-40"
                              }`}
                            >
                              <img
                                src={event.image}
                                alt={event.title}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                  e.currentTarget.src = "/placeholder.svg";
                                }}
                              />
                              <div className={`absolute inset-0 bg-gradient-to-t from-background/80 to-transparent`} />
                              <div className="absolute bottom-3 left-3">
                                <span className={`font-orbitron text-xs ${styles.text} tracking-wider`}>
                                  {event.subtitle}
                                </span>
                              </div>
                            </motion.div>

                            {/* Content */}
                            <motion.div layout className={`flex-1 ${isExpanded ? "" : "mt-4"}`}>
                              <div className="flex items-start justify-between">
                                <motion.h3
                                  layout="position"
                                  className={`font-orbitron font-bold text-foreground ${isExpanded ? "text-2xl md:text-3xl" : "text-lg"}`}
                                >
                                  {event.title}
                                </motion.h3>
                                {isExpanded && (
                                  <motion.button
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setExpandedId(null);
                                    }}
                                    className="p-2 glass-card rounded-lg hover:bg-primary/10 transition-colors"
                                  >
                                    <X className="w-5 h-5 text-muted-foreground" />
                                  </motion.button>
                                )}
                              </div>

                              <motion.p
                                layout="position"
                                className={`text-muted-foreground leading-relaxed ${isExpanded ? "text-base mt-4" : "text-sm mt-2 line-clamp-2"}`}
                              >
                                {event.description}
                              </motion.p>

                              {/* Expanded Content */}
                              <AnimatePresence>
                                {isExpanded && (
                                  <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: 0.1 }}
                                    className="mt-6 space-y-4"
                                  >
                                    {/* Date & Prize Info */}
                                    <div className="flex flex-wrap gap-4">
                                      <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${styles.bg} ${styles.border} border`}>
                                        <Calendar className={`w-4 h-4 ${styles.text}`} />
                                        <span className="text-sm text-foreground">{event.date}</span>
                                      </div>
                                      <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${styles.bg} ${styles.border} border`}>
                                        <Trophy className={`w-4 h-4 ${styles.text}`} />
                                        <span className="font-orbitron font-bold text-foreground">{event.prize}</span>
                                      </div>
                                    </div>

                                    {/* Register Button */}
                                    <motion.a
                                      href="https://unstop.com"
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={(e) => e.stopPropagation()}
                                      whileHover={{ scale: 1.02 }}
                                      whileTap={{ scale: 0.98 }}
                                      className={`inline-flex items-center gap-3 px-6 py-3 rounded-xl font-orbitron font-bold text-sm ${styles.bg} ${styles.border} border ${styles.text} hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all`}
                                    >
                                      <span>Register on Unstop</span>
                                      <ExternalLink className="w-4 h-4" />
                                    </motion.a>
                                  </motion.div>
                                )}
                              </AnimatePresence>

                              {/* Collapsed Footer */}
                              {!isExpanded && (
                                <div className="flex items-center justify-between mt-4">
                                  <div>
                                    <p className="text-xs text-muted-foreground">{event.date}</p>
                                    <p className="font-orbitron font-bold text-foreground">{event.prize}</p>
                                  </div>
                                  <span className={`flex items-center gap-2 text-sm font-medium ${styles.text}`}>
                                    <span>Expand</span>
                                    <ArrowRight className="w-4 h-4" />
                                  </span>
                                </div>
                              )}
                            </motion.div>
                          </div>
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </LayoutGroup>
          </div>
        </section>

        <NewFooter />
      </div>
    </div>
  );
};

export default Events;
