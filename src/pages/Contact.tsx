import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, MessageSquare } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const Contact = () => {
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
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// TRANSMISSION CENTER</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Contact <span className="text-gradient-cyan">Us</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Send us a signal across the cosmos
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-12 pb-24">
          <div className="container px-4">
            <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-orbitron text-2xl font-bold text-foreground mb-6">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground mb-8">
                  Have questions about Verge 2026? Want to partner with us? 
                  Send us a message and we'll respond faster than light speed.
                </p>

                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 5 }}
                    className="glass-card p-6 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-foreground mb-1">Email</h3>
                      <a href="mailto:verge@srmuniversity.ac.in" className="text-muted-foreground hover:text-primary transition-colors">
                        verge@srmuniversity.ac.in
                      </a>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="glass-card p-6 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-space-purple/10 border border-space-purple/30 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-space-purple" />
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-foreground mb-1">Phone</h3>
                      <a href="tel:+919876543210" className="text-muted-foreground hover:text-space-purple transition-colors">
                        +91 98765 43210
                      </a>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 5 }}
                    className="glass-card p-6 flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-space-pink/10 border border-space-pink/30 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-space-pink" />
                    </div>
                    <div>
                      <h3 className="font-orbitron font-bold text-foreground mb-1">Address</h3>
                      <p className="text-muted-foreground">
                        SRM University Delhi-NCR<br />
                        Delhi-NCR Campus, Sonepat<br />
                        Haryana 131029
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="glass-card p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <MessageSquare className="w-5 h-5 text-primary" />
                    <h2 className="font-orbitron text-xl font-bold text-foreground">
                      Send a Message
                    </h2>
                  </div>

                  <form className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-orbitron text-xs text-muted-foreground mb-2">
                          NAME
                        </label>
                        <input
                          type="text"
                          placeholder="Your name"
                          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block font-orbitron text-xs text-muted-foreground mb-2">
                          EMAIL
                        </label>
                        <input
                          type="email"
                          placeholder="your@email.com"
                          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block font-orbitron text-xs text-muted-foreground mb-2">
                        SUBJECT
                      </label>
                      <input
                        type="text"
                        placeholder="What's this about?"
                        className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-orbitron text-xs text-muted-foreground mb-2">
                        MESSAGE
                      </label>
                      <textarea
                        rows={5}
                        placeholder="Your message..."
                        className="w-full px-4 py-3 bg-muted/50 border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full scan-button flex items-center justify-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-orbitron font-bold transition-all"
                    >
                      <span>Transmit Message</span>
                      <Send className="w-5 h-5" />
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <NewFooter />
      </div>
    </div>
  );
};

export default Contact;
