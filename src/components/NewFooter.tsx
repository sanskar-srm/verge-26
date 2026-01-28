import { motion } from "framer-motion";
import { MapPin, Mail, Linkedin, Instagram, Satellite, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { href: "/events", label: "Events" },
  { href: "/schedule", label: "Schedule" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contact" },
];

const NewFooter = () => {
  return (
    <footer className="relative py-16 overflow-hidden border-t border-border/50">
      {/* Background Effects */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none bg-gradient-radial from-space-purple to-transparent" />
      <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none bg-gradient-radial from-primary to-transparent" />

      <div className="container px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
          {/* Left Column - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Rocket className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-orbitron text-xl font-bold text-foreground">
                VERGE 2025
              </h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              The biggest technical festival bringing innovation and technology together. 
              Join us for two days of intense coding, creativity, and cosmic exploration.
            </p>
          </div>

          {/* Center Column - Quick Links */}
          <div className="md:text-center">
            <h4 className="font-orbitron text-sm text-primary tracking-widest mb-6">
              // QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-muted-foreground hover:text-primary transition-colors font-medium"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column - Contact */}
          <div className="md:text-right">
            <h4 className="font-orbitron text-sm text-primary tracking-widest mb-6">
              // CONTACT INFO
            </h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 md:justify-end">
                <span className="text-muted-foreground text-sm">
                  verge@srmuniversity.ac.in
                </span>
                <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              </li>
              <li className="flex items-start gap-3 md:justify-end">
                <span className="text-muted-foreground text-sm text-right">
                  SRM University, Delhi-NCR<br />
                  Sonepat, Haryana 131029
                </span>
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-6 md:justify-end">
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
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-sm text-center md:text-left">
            © 2025 Verge - SRM University Delhi-NCR. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-orbitron tracking-wider">SYSTEMS ONLINE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default NewFooter;
