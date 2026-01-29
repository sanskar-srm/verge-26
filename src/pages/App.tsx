import { motion } from "framer-motion";
import { Download, Smartphone, Apple, Play, Star, Shield, Zap, Bell } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const features = [
  { icon: Zap, title: "Real-time Updates", description: "Get instant notifications about events, schedules, and announcements" },
  { icon: Shield, title: "QR Check-in", description: "Seamless event check-in with your unique QR code" },
  { icon: Bell, title: "Push Notifications", description: "Never miss important updates with smart notifications" },
  { icon: Star, title: "Event Tracking", description: "Track your registered events and view detailed schedules" },
];

const AppPage = () => {
  return (
    <div className="relative min-h-screen bg-background overflow-x-hidden">
      <StarfieldBackground />
      <div className="relative z-10">
        <ControlDeckNavbar />

        {/* Hero Section */}
        <section className="pt-32 pb-16">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// MOBILE COMMAND CENTER</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Verge <span className="text-gradient-purple">App</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Your mission control in your pocket. Download the official Verge 2026 app.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Phone Mockups Section */}
        <section className="py-16">
          <div className="container px-4">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20">
              {/* Android Mockup */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center"
              >
                <div className="relative">
                  {/* Phone Frame */}
                  <div className="relative w-64 h-[520px] rounded-[3rem] bg-gradient-to-b from-gray-800 to-gray-900 p-2 shadow-[0_0_60px_hsl(187_96%_42%/0.3)]">
                    <div className="w-full h-full rounded-[2.5rem] bg-background overflow-hidden border-2 border-border/30">
                      {/* Screen Content */}
                      <div className="w-full h-full bg-gradient-to-b from-space-navy via-background to-background p-4">
                        {/* Status Bar */}
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-xs text-muted-foreground">9:41</span>
                          <div className="flex gap-1">
                            <div className="w-4 h-2 rounded-sm bg-primary" />
                          </div>
                        </div>
                        {/* App Content Mockup */}
                        <div className="glass-card p-4 mb-3">
                          <p className="font-orbitron text-xs text-primary mb-2">VERGE 2026</p>
                          <h3 className="font-orbitron text-lg font-bold text-foreground">Welcome Back!</h3>
                        </div>
                        <div className="space-y-2">
                          <div className="glass-card p-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                              <Zap className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">SRM Builds</p>
                              <p className="text-xs text-muted-foreground">Starting in 2h</p>
                            </div>
                          </div>
                          <div className="glass-card p-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-space-purple/20 flex items-center justify-center">
                              <Star className="w-5 h-5 text-space-purple" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">Cryptic Hunt</p>
                              <p className="text-xs text-muted-foreground">March 2, 10 AM</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* Android Badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full glass-card">
                    <span className="font-orbitron text-xs text-primary">Android</span>
                  </div>
                </div>

                {/* Play Store Button */}
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 flex items-center gap-3 px-6 py-3 glass-card rounded-xl hover:bg-primary/10 transition-all group"
                >
                  <Play className="w-6 h-6 text-primary" />
                  <div className="text-left">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Get it on</p>
                    <p className="font-orbitron font-bold text-foreground">Google Play</p>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>
              </motion.div>

              {/* iOS Mockup */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <div className="relative">
                  {/* Phone Frame - iOS style */}
                  <div className="relative w-64 h-[520px] rounded-[3rem] bg-gradient-to-b from-gray-700 to-gray-800 p-2 shadow-[0_0_60px_hsl(263_70%_50%/0.3)]">
                    <div className="w-full h-full rounded-[2.5rem] bg-background overflow-hidden border-2 border-border/30">
                      {/* Notch */}
                      <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-900 rounded-full z-10" />
                      {/* Screen Content */}
                      <div className="w-full h-full bg-gradient-to-b from-space-navy via-background to-background p-4 pt-10">
                        {/* App Content Mockup */}
                        <div className="glass-card p-4 mb-3 mt-2">
                          <p className="font-orbitron text-xs text-space-purple mb-2">MY EVENTS</p>
                          <div className="flex items-center justify-between">
                            <h3 className="font-orbitron text-lg font-bold text-foreground">3 Active</h3>
                            <div className="w-8 h-8 rounded-full bg-space-purple/20 flex items-center justify-center">
                              <Bell className="w-4 h-4 text-space-purple" />
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="glass-card p-3">
                            <div className="flex items-center justify-between mb-2">
                              <p className="text-sm font-medium text-foreground">Innowave</p>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-space-pink/20 text-space-pink">Live</span>
                            </div>
                            <div className="w-full h-1 rounded-full bg-border/50">
                              <div className="w-2/3 h-full rounded-full bg-space-pink" />
                            </div>
                          </div>
                          <div className="glass-card p-3 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
                              <Shield className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">Bug Bounty</p>
                              <p className="text-xs text-muted-foreground">Registered</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* iOS Badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full glass-card">
                    <span className="font-orbitron text-xs text-space-purple">iOS</span>
                  </div>
                </div>

                {/* App Store Button */}
                <motion.a
                  href="#"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 flex items-center gap-3 px-6 py-3 glass-card rounded-xl hover:bg-space-purple/10 transition-all group"
                >
                  <Apple className="w-6 h-6 text-space-purple" />
                  <div className="text-left">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Download on the</p>
                    <p className="font-orbitron font-bold text-foreground">App Store</p>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-space-purple transition-colors" />
                </motion.a>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 pb-24">
          <div className="container px-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// APP FEATURES</p>
              <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-foreground">
                Mission <span className="text-gradient-purple">Capabilities</span>
              </h2>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="glass-card p-6 text-center"
                >
                  <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-orbitron font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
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

export default AppPage;
