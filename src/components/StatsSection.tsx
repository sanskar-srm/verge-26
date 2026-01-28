import { motion } from "framer-motion";
import { Users, Trophy, Globe, UserCheck } from "lucide-react";

const stats = [
  { icon: Users, value: "5,000+", label: "Cosmic Travelers", sublabel: "Attendees" },
  { icon: Trophy, value: "₹10L+", label: "Treasure Pool", sublabel: "Prize Pool" },
  { icon: Globe, value: "100+", label: "Star Systems", sublabel: "Universities" },
  { icon: UserCheck, value: "1,500+", label: "Commanders", sublabel: "Participants" },
];

const StatsSection = () => {
  return (
    <section className="relative py-12 overflow-hidden">
      {/* Glassmorphic Dashboard Strip */}
      <div className="container px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="glass-card p-6 md:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative text-center group"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 mb-3 rounded-lg bg-primary/10 border border-primary/30 group-hover:bg-primary/20 transition-colors">
                  <stat.icon className="w-6 h-6 text-primary" />
                </div>
                
                {/* Value */}
                <motion.h3
                  className="font-orbitron text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-1"
                  whileInView={{ 
                    textShadow: [
                      "0 0 0px transparent",
                      "0 0 10px hsl(187 96% 42% / 0.5)",
                      "0 0 0px transparent"
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {stat.value}
                </motion.h3>
                
                {/* Label */}
                <p className="font-orbitron text-sm text-primary font-medium">{stat.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{stat.sublabel}</p>

                {/* Decorative line */}
                {index < stats.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-px h-16 -translate-y-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default StatsSection;
