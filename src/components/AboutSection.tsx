import { motion } from "framer-motion";
import { Cpu, Zap, Star, Rocket } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="relative py-24 overflow-hidden">
      {/* Background Nebula Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-radial from-space-purple/30 via-transparent to-transparent blur-3xl" />
      </div>

      <div className="container px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-2 gap-12 items-center"
        >
          {/* Left: Tech Hub Graphic */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-primary/20"
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary pulse-glow" />
              </motion.div>

              {/* Middle Ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-space-purple/30"
              >
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2 h-2 rounded-full bg-space-purple" />
              </motion.div>

              {/* Inner Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-16 rounded-full border border-space-pink/20"
              />

              {/* Center Hub */}
              <div className="absolute inset-24 rounded-full glass-card flex items-center justify-center">
                <motion.div
                  animate={{ 
                    boxShadow: [
                      "0 0 20px hsl(187 96% 42% / 0.3)",
                      "0 0 40px hsl(187 96% 42% / 0.5)",
                      "0 0 20px hsl(187 96% 42% / 0.3)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/20 to-space-purple/20 flex items-center justify-center"
                >
                  <Cpu className="w-10 h-10 text-primary" />
                </motion.div>
              </div>

              {/* Floating Icons */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-16 right-8 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
              >
                <Zap className="w-6 h-6 text-space-pink" />
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-20 left-4 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
              >
                <Star className="w-6 h-6 text-primary" />
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute bottom-8 right-16 w-12 h-12 glass-card rounded-lg flex items-center justify-center"
              >
                <Rocket className="w-6 h-6 text-space-purple" />
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="hud-border p-6">
              <p className="font-orbitron text-sm text-primary tracking-widest mb-2">// THE NEBULA HUB</p>
              <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
                Welcome to <span className="text-gradient-cyan">Verge</span>
              </h2>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                The biggest technical extravaganza of the year, where innovation meets imagination. 
                Hosted by <span className="text-foreground font-medium">SRM University Delhi-NCR</span>, 
                Verge brings together the brightest minds from across the galaxy to compete, collaborate, and create.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Two days of non-stop coding, ideation, and exploration await you. From intense hackathons 
                to mind-bending treasure hunts, Verge 2025 is your launchpad to the stars.
              </p>
            </div>

            {/* Feature Tags */}
            <div className="flex flex-wrap gap-3">
              {["Hackathons", "Workshops", "Competitions", "Networking"].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 glass-card text-sm font-orbitron text-primary/80 rounded-full border border-primary/20"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
