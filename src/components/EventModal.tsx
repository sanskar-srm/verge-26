import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, Trophy, Users, Clock } from "lucide-react";
import { LucideIcon } from "lucide-react";

interface EventModalProps {
  isOpen: boolean;
  onClose: () => void;
  event: {
    icon: LucideIcon;
    title: string;
    subtitle: string;
    description: string;
    prize: string;
    date: string;
    color: string;
  } | null;
}

const EventModal = ({ isOpen, onClose, event }: EventModalProps) => {
  if (!event) return null;

  const colorStyles = {
    primary: {
      bg: "hsl(187 96% 42% / 0.1)",
      border: "hsl(187 96% 42% / 0.3)",
      text: "hsl(187 96% 42%)",
      glow: "0 0 40px hsl(187 96% 42% / 0.3)",
    },
    "space-purple": {
      bg: "hsl(263 70% 50% / 0.1)",
      border: "hsl(263 70% 50% / 0.3)",
      text: "hsl(263 70% 50%)",
      glow: "0 0 40px hsl(263 70% 50% / 0.3)",
    },
    "space-pink": {
      bg: "hsl(330 100% 71% / 0.1)",
      border: "hsl(330 100% 71% / 0.3)",
      text: "hsl(330 100% 71%)",
      glow: "0 0 40px hsl(330 100% 71% / 0.3)",
    },
  };

  const styles = colorStyles[event.color as keyof typeof colorStyles] || colorStyles.primary;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-background/80 backdrop-blur-xl"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 50 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl glass-card p-8 md:p-12"
            style={{ boxShadow: styles.glow }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full glass-card flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Icon */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6"
              style={{
                backgroundColor: styles.bg,
                border: `1px solid ${styles.border}`,
              }}
            >
              <event.icon className="w-10 h-10" style={{ color: styles.text }} />
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="font-orbitron text-3xl md:text-4xl font-bold text-foreground mb-2"
            >
              {event.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="font-orbitron text-sm tracking-wider mb-6"
              style={{ color: styles.text }}
            >
              {event.subtitle}
            </motion.p>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-muted-foreground text-lg leading-relaxed mb-8"
            >
              {event.description} Join us for an incredible experience at Verge 2026. 
              Compete against the best minds, showcase your skills, and win amazing prizes!
            </motion.p>

            {/* Info Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
              <div className="glass-card p-4 text-center">
                <Calendar className="w-5 h-5 mx-auto mb-2" style={{ color: styles.text }} />
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="font-orbitron text-sm font-medium text-foreground">{event.date}</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Trophy className="w-5 h-5 mx-auto mb-2" style={{ color: styles.text }} />
                <p className="text-xs text-muted-foreground">Prize Pool</p>
                <p className="font-orbitron text-sm font-medium text-foreground">{event.prize}</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Users className="w-5 h-5 mx-auto mb-2" style={{ color: styles.text }} />
                <p className="text-xs text-muted-foreground">Team Size</p>
                <p className="font-orbitron text-sm font-medium text-foreground">2-4</p>
              </div>
              <div className="glass-card p-4 text-center">
                <Clock className="w-5 h-5 mx-auto mb-2" style={{ color: styles.text }} />
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="font-orbitron text-sm font-medium text-foreground">2 Days</p>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              href="https://unstop.com"
              target="_blank"
              rel="noopener noreferrer"
              className="scan-button w-full flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-orbitron font-bold transition-all duration-300"
              style={{
                backgroundColor: styles.bg,
                border: `1px solid ${styles.border}`,
                color: styles.text,
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>Register on Unstop</span>
              <ExternalLink className="w-5 h-5" />
            </motion.a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;
