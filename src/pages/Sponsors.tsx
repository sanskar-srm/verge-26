import { motion } from "framer-motion";
import { Star, Sparkles, Zap, ExternalLink, Mail } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const titanSponsors = [
  { name: "Cosmic Corp", logo: "/sponsors/cosmic-corp.png" },
  { name: "Nebula Tech", logo: "/sponsors/nebula-tech.png" },
];

const galaxySponsors = [
  { name: "StarForge", logo: "/sponsors/starforge.png" },
  { name: "Quantum Labs", logo: "/sponsors/quantum-labs.png" },
  { name: "Orbital Systems", logo: "/sponsors/orbital-systems.png" },
  { name: "Pulsar AI", logo: "/sponsors/pulsar-ai.png" },
];

const stellarSponsors = [
  { name: "Meteor Inc", logo: "/sponsors/meteor-inc.png" },
  { name: "Astro Dev", logo: "/sponsors/astro-dev.png" },
  { name: "Nova Solutions", logo: "/sponsors/nova-solutions.png" },
  { name: "Comet Labs", logo: "/sponsors/comet-labs.png" },
  { name: "Lunar Tech", logo: "/sponsors/lunar-tech.png" },
  { name: "Solar Dynamics", logo: "/sponsors/solar-dynamics.png" },
];

const SponsorCard = ({ name, logo, tier }: { name: string; logo: string; tier: "titan" | "galaxy" | "stellar" }) => {
  const tierStyles = {
    titan: {
      size: "h-56",
      logoSize: "w-32 h-32",
      glow: "shadow-[0_0_60px_hsl(187_96%_42%/0.4)]",
      border: "border-primary/40",
      bg: "bg-primary/5",
    },
    galaxy: {
      size: "h-48",
      logoSize: "w-24 h-24",
      glow: "shadow-[0_0_40px_hsl(263_70%_50%/0.3)]",
      border: "border-space-purple/30",
      bg: "bg-space-purple/5",
    },
    stellar: {
      size: "h-40",
      logoSize: "w-20 h-20",
      glow: "shadow-[0_0_20px_hsl(330_100%_71%/0.2)]",
      border: "border-space-pink/20",
      bg: "bg-space-pink/5",
    },
  };

  const style = tierStyles[tier];

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      className={`glass-card ${style.size} ${style.bg} ${style.border} border-2 flex flex-col items-center justify-center ${style.glow} transition-all group cursor-pointer`}
    >
      {/* Logo Placeholder */}
      <div className={`${style.logoSize} rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-4 group-hover:scale-105 transition-transform overflow-hidden`}>
        <img
          src={logo}
          alt={name}
          className="w-full h-full object-contain p-4"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
            e.currentTarget.parentElement!.innerHTML = `<span class="text-4xl text-muted-foreground">🏢</span>`;
          }}
        />
      </div>
      <p className="font-orbitron text-sm font-bold text-foreground text-center px-4">{name}</p>
      <motion.div
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <ExternalLink className="w-6 h-6 text-primary" />
      </motion.div>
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
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card mb-4">
                <Star className="w-5 h-5 text-primary" />
                <span className="font-orbitron text-sm text-primary tracking-widest">TITAN SPONSORS</span>
                <Star className="w-5 h-5 text-primary" />
              </div>
              <p className="text-muted-foreground text-sm">Premier partners of Verge 2025</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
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
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card mb-4">
                <Sparkles className="w-5 h-5 text-space-purple" />
                <span className="font-orbitron text-sm text-space-purple tracking-widest">GALAXY SPONSORS</span>
                <Sparkles className="w-5 h-5 text-space-purple" />
              </div>
              <p className="text-muted-foreground text-sm">Key contributors to our mission</p>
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
        <section className="py-12">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full glass-card mb-4">
                <Zap className="w-5 h-5 text-space-pink" />
                <span className="font-orbitron text-sm text-space-pink tracking-widest">STELLAR SPONSORS</span>
                <Zap className="w-5 h-5 text-space-pink" />
              </div>
              <p className="text-muted-foreground text-sm">Supporting partners</p>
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

        {/* Become a Sponsor CTA */}
        <section className="py-16 pb-24">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto"
            >
              <div className="glass-card p-8 md:p-12 text-center relative overflow-hidden">
                {/* Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-space-purple/10 pointer-events-none" />
                
                <div className="relative z-10">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary via-space-purple to-space-pink p-[2px]"
                  >
                    <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                  </motion.div>

                  <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground mb-4">
                    Become a <span className="text-gradient-purple">Sponsor</span>
                  </h2>
                  <p className="text-muted-foreground max-w-lg mx-auto mb-8">
                    Join the cosmic alliance and reach 5,000+ tech enthusiasts, innovators, and future leaders at Verge 2025.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.a
                      href="mailto:sponsors@verge2025.com"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-orbitron font-bold transition-all hover:shadow-[0_0_30px_hsl(187_96%_42%/0.5)]"
                    >
                      <Mail className="w-5 h-5" />
                      Contact Us
                    </motion.a>
                    <motion.a
                      href="#"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl glass-card font-orbitron font-bold text-foreground hover:bg-primary/10 transition-all"
                    >
                      <ExternalLink className="w-5 h-5" />
                      View Brochure
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <NewFooter />
      </div>
    </div>
  );
};

export default Sponsors;
