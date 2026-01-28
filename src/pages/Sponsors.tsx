import { motion } from "framer-motion";
import { Star, Sparkles, Zap } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const titanSponsors = [
  { name: "Cosmic Corp", icon: "🌟" },
  { name: "Nebula Tech", icon: "🌌" },
];

const galaxySponsors = [
  { name: "StarForge", icon: "⭐" },
  { name: "Quantum Labs", icon: "🔬" },
  { name: "Orbital Systems", icon: "🛸" },
  { name: "Pulsar AI", icon: "🤖" },
];

const stellarSponsors = [
  { name: "Meteor Inc", icon: "☄️" },
  { name: "Astro Dev", icon: "👨‍🚀" },
  { name: "Nova Solutions", icon: "💫" },
  { name: "Comet Labs", icon: "🌠" },
  { name: "Lunar Tech", icon: "🌙" },
  { name: "Solar Dynamics", icon: "☀️" },
];

const SponsorCard = ({ name, icon, tier }: { name: string; icon: string; tier: "titan" | "galaxy" | "stellar" }) => {
  const tierStyles = {
    titan: {
      size: "h-48",
      iconSize: "text-6xl",
      glow: "shadow-[0_0_60px_hsl(187_96%_42%/0.3)]",
    },
    galaxy: {
      size: "h-40",
      iconSize: "text-5xl",
      glow: "shadow-[0_0_40px_hsl(263_70%_50%/0.3)]",
    },
    stellar: {
      size: "h-32",
      iconSize: "text-4xl",
      glow: "shadow-[0_0_20px_hsl(330_100%_71%/0.2)]",
    },
  };

  const style = tierStyles[tier];

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className={`glass-card ${style.size} flex flex-col items-center justify-center ${style.glow} transition-all`}
    >
      <span className={style.iconSize}>{icon}</span>
      <p className="font-orbitron text-sm font-bold text-foreground mt-4">{name}</p>
    </motion.div>
  );
};

const Sponsors = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <StarfieldBackground />
      <div className="relative z-10">
        <ControlDeckNavbar />

        {/* Hero */}
        <section className="pt-32 pb-12">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// COSMIC ALLIES</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Our <span className="text-gradient-purple">Sponsors</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                The stellar partners powering Verge 2025
              </p>
            </motion.div>
          </div>
        </section>

        {/* Titan Sponsors */}
        <section className="py-12">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Star className="w-5 h-5 text-primary" />
                <span className="font-orbitron text-sm text-primary tracking-widest">TITAN SPONSORS</span>
                <Star className="w-5 h-5 text-primary" />
              </div>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              {titanSponsors.map((sponsor, index) => (
                <motion.div
                  key={sponsor.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SponsorCard {...sponsor} tier="titan" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Galaxy Sponsors */}
        <section className="py-12">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-space-purple" />
                <span className="font-orbitron text-sm text-space-purple tracking-widest">GALAXY SPONSORS</span>
                <Sparkles className="w-5 h-5 text-space-purple" />
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {galaxySponsors.map((sponsor, index) => (
                <motion.div
                  key={sponsor.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <SponsorCard {...sponsor} tier="galaxy" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Stellar Sponsors */}
        <section className="py-12 pb-24">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <Zap className="w-5 h-5 text-space-pink" />
                <span className="font-orbitron text-sm text-space-pink tracking-widest">STELLAR SPONSORS</span>
                <Zap className="w-5 h-5 text-space-pink" />
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {stellarSponsors.map((sponsor, index) => (
                <motion.div
                  key={sponsor.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <SponsorCard {...sponsor} tier="stellar" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <NewFooter />
      </div>
    </div>
  );
};

export default Sponsors;
