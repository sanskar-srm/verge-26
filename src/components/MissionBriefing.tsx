import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Cpu, Zap, Star, Rocket, Users, Trophy, Globe, UserCheck } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "COSMIC_TRAVELERS", unit: "attendees" },
  { icon: Trophy, value: "₹10L+", label: "TREASURE_POOL", unit: "prize" },
  { icon: Globe, value: "100+", label: "STAR_SYSTEMS", unit: "universities" },
  { icon: UserCheck, value: "1,500+", label: "COMMANDERS", unit: "participants" },
];

const terminalText = `> INITIALIZING MISSION BRIEFING...
> LOADING VERGE 2026 PARAMETERS...
> STATUS: ACTIVE

Welcome to VERGE - the biggest technical extravaganza 
of the year, where innovation meets imagination.

Hosted by SRM University Delhi-NCR, Verge brings 
together the brightest minds from across the galaxy 
to compete, collaborate, and create.

Two days of non-stop coding, ideation, and exploration 
await you. From intense hackathons to mind-bending 
treasure hunts, Verge 2026 is your launchpad to the stars.

> MISSION STATUS: READY FOR LAUNCH
> AWAITING CREW MEMBERS...`;

const MissionBriefing = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !isTyping) {
          setIsTyping(true);
          let index = 0;
          const interval = setInterval(() => {
            if (index < terminalText.length) {
              setDisplayedText(terminalText.slice(0, index + 1));
              index++;
            } else {
              clearInterval(interval);
            }
          }, 15);
          return () => clearInterval(interval);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById("mission-briefing");
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [isTyping]);

  return (
    <section id="mission-briefing" className="relative py-24 overflow-hidden">
      {/* Holographic Effect Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
          <motion.div
            animate={{
              boxShadow: [
                "0 0 100px hsl(187 96% 42% / 0.2), inset 0 0 100px hsl(187 96% 42% / 0.1)",
                "0 0 150px hsl(263 70% 50% / 0.2), inset 0 0 150px hsl(263 70% 50% / 0.1)",
                "0 0 100px hsl(187 96% 42% / 0.2), inset 0 0 100px hsl(187 96% 42% / 0.1)",
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="w-full h-full rounded-full opacity-30"
          />
        </div>
      </div>

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Section Header */}
          <div className="text-center mb-12">
            <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// MISSION BRIEFING</p>
            <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
              About <span className="text-gradient-cyan">Verge</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: 3D Holographic Projection */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Holographic Base */}
                <motion.div
                  animate={{ rotateY: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "conic-gradient(from 0deg, hsl(187 96% 42% / 0.2), hsl(263 70% 50% / 0.2), hsl(330 100% 71% / 0.2), hsl(187 96% 42% / 0.2))",
                    filter: "blur(40px)",
                  }}
                />

                {/* Outer Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-4 rounded-full border border-primary/20"
                  style={{
                    boxShadow: "0 0 20px hsl(187 96% 42% / 0.3)",
                  }}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary pulse-glow" />
                </motion.div>

                {/* Middle Ring */}
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-12 rounded-full border border-space-purple/30"
                >
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-space-purple" />
                </motion.div>

                {/* Inner Ring */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-20 rounded-full border border-space-pink/20"
                />

                {/* Center Hub */}
                <div className="absolute inset-28 rounded-full glass-card flex items-center justify-center">
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 30px hsl(187 96% 42% / 0.4)",
                        "0 0 50px hsl(187 96% 42% / 0.6)",
                        "0 0 30px hsl(187 96% 42% / 0.4)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/30 to-space-purple/30 flex items-center justify-center"
                  >
                    <Cpu className="w-8 h-8 text-primary" />
                  </motion.div>
                </div>

                {/* Floating Icons */}
                <motion.div
                  animate={{ y: [0, -15, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-12 right-8 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
                >
                  <Zap className="w-6 h-6 text-space-pink" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, 15, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute bottom-16 left-4 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
                >
                  <Star className="w-6 h-6 text-primary" />
                </motion.div>

                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity }}
                  className="absolute bottom-8 right-12 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
                >
                  <Rocket className="w-6 h-6 text-space-purple" />
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Terminal with Typing Effect */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="glass-card p-6 rounded-xl overflow-hidden">
                {/* Terminal Header */}
                <div className="flex items-center gap-2 mb-4 pb-4 border-b border-border/50">
                  <div className="w-3 h-3 rounded-full bg-destructive" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="ml-4 font-orbitron text-xs text-muted-foreground">mission_briefing.log</span>
                </div>

                {/* Terminal Content */}
                <div className="font-mono text-sm leading-relaxed min-h-[300px]">
                  <pre className="whitespace-pre-wrap text-green-400/80">
                    {displayedText}
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-2 h-4 bg-green-400 ml-1"
                    />
                  </pre>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Starship Telemetry Data - Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16"
          >
            <div className="glass-card p-6 md:p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="font-orbitron text-xs text-primary tracking-widest">STARSHIP TELEMETRY // LIVE DATA FEED</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative group"
                  >
                    <div className="glass-card p-4 border-l-2 border-primary/50">
                      {/* Icon */}
                      <stat.icon className="w-5 h-5 text-primary mb-2" />

                      {/* Label */}
                      <p className="font-mono text-[10px] text-muted-foreground tracking-wider mb-1">
                        {stat.label}
                      </p>

                      {/* Value */}
                      <motion.p
                        className="font-orbitron text-2xl md:text-3xl font-bold text-foreground"
                        animate={{
                          textShadow: [
                            "0 0 0px transparent",
                            "0 0 10px hsl(187 96% 42% / 0.5)",
                            "0 0 0px transparent",
                          ],
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                      >
                        {stat.value}
                      </motion.p>

                      {/* Unit */}
                      <p className="font-mono text-[10px] text-primary/70 uppercase mt-1">
                        [{stat.unit}]
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MissionBriefing;
