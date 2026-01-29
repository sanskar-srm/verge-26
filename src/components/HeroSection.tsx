import { motion } from "framer-motion";
import { Rocket } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Nebula glow effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full opacity-30 blur-3xl pointer-events-none bg-gradient-radial from-space-purple to-transparent" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full opacity-30 blur-3xl pointer-events-none bg-gradient-radial from-primary/50 to-transparent" />
      
      <div className="container relative z-10 px-4">
        <div className="flex flex-col items-center text-center">
          {/* Black Hole / Planet with Logo */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="relative mb-8"
          >
            {/* Accretion Disk */}
            <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1000px" }}>
              <div 
                className="w-80 h-80 md:w-96 md:h-96 rounded-full accretion-disk"
                style={{
                  background: `conic-gradient(from 0deg, 
                    hsl(187 96% 42% / 0.8), 
                    hsl(263 70% 50% / 0.6), 
                    hsl(330 100% 71% / 0.4), 
                    hsl(187 96% 42% / 0.8)
                  )`,
                  filter: "blur(8px)",
                }}
              />
            </div>
            
            {/* Planet Core with Logo */}
            <motion.div 
              animate={{ 
                boxShadow: [
                  "0 0 60px hsl(263 70% 50% / 0.4), 0 0 120px hsl(263 70% 50% / 0.2), inset 0 0 60px hsl(187 96% 42% / 0.1)",
                  "0 0 80px hsl(263 70% 50% / 0.6), 0 0 160px hsl(263 70% 50% / 0.3), inset 0 0 80px hsl(187 96% 42% / 0.2)",
                  "0 0 60px hsl(263 70% 50% / 0.4), 0 0 120px hsl(263 70% 50% / 0.2), inset 0 0 60px hsl(187 96% 42% / 0.1)",
                ]
              }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 30% 30%, 
                  hsl(222 84% 8%) 0%, 
                  hsl(222 84% 4%) 40%, 
                  hsl(222 84% 2%) 100%
                )`,
              }}
            >
              {/* Logo inside the planet */}
              <motion.img
                src="/VergeWebLogo.png"
                alt="Verge Logo"
                className="w-50 h-50 md:w-48 md:h-w-52 object-contain"
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.9, 1, 0.9]
                }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{
                  filter: "drop-shadow(0 0 20px hsl(187 2% 14% / 0.5))"
                }}
              />
            </motion.div>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-orbitron text-6xl md:text-8xl lg:text-9xl font-black tracking-wider mb-4 neon-text text-primary"
          >
            VERGE 2026
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="font-orbitron text-lg md:text-2xl text-foreground/80 tracking-widest mb-8"
          >
            March 12th - 14th | <span className="text-primary">Innovate</span> • <span className="text-space-purple">Create</span> • <span className="text-space-pink">Elevate</span>
          </motion.p>

          {/* CTA Button - Scroll to Events */}
          <motion.a
            href="#mission-briefing"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 1.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="scan-button group relative px-8 py-4 bg-primary/10 border border-primary rounded-full font-orbitron font-bold text-primary 
                       hover:bg-primary hover:text-primary-foreground transition-all duration-300 pulse-glow flex items-center gap-3"
          >
            <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Explore Events
          </motion.a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center pt-2"
        >
          <motion.div
            animate={{ opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-primary rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
