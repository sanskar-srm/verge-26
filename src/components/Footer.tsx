import { motion } from "framer-motion";
import { MapPin, Mail, Phone, Linkedin, Instagram, Satellite } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative py-16 overflow-hidden border-t border-border/50">
      {/* Nebula Glow */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none bg-gradient-radial from-space-purple to-transparent" />

      <div className="container px-4 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="font-orbitron text-2xl font-bold text-foreground mb-4 neon-text text-primary">
              VERGE 2025
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              The biggest technical extravaganza at SRM University Delhi-NCR. 
              Join us on this cosmic journey of innovation and creativity.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 glass-card rounded-lg flex items-center justify-center group hover:border-primary/50 transition-colors"
              >
                <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </motion.a>
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 glass-card rounded-lg flex items-center justify-center group hover:border-space-pink/50 transition-colors"
              >
                <Instagram className="w-5 h-5 text-muted-foreground group-hover:text-space-pink transition-colors" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 glass-card rounded-lg flex items-center justify-center group hover:border-space-purple/50 transition-colors"
              >
                <Satellite className="w-5 h-5 text-muted-foreground group-hover:text-space-purple transition-colors" />
              </motion.a>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-orbitron text-sm text-primary tracking-widest mb-6">// DEEP SPACE COORDINATES</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground text-sm">
                  SRM University Delhi-NCR,<br />
                  Delhi-NCR Campus, Sonepat,<br />
                  Haryana 131029
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:verge@srmuniversity.ac.in" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  verge@srmuniversity.ac.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+919876543210" className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>
          </div>

          {/* Map Placeholder */}
          <div>
            <h4 className="font-orbitron text-sm text-primary tracking-widest mb-6">// MISSION CONTROL</h4>
            <div className="glass-card aspect-video rounded-xl overflow-hidden relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3493.5876547654!2d77.1234567!3d28.9876543!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDU5JzE1LjYiTiA3N8KwMDcnMjQuNCJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SRM University Delhi-NCR Location"
              />
              {/* Overlay for styling */}
              <div className="absolute inset-0 pointer-events-none border border-primary/20 rounded-xl" />
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © 2025 Verge - SRM University Delhi-NCR. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
