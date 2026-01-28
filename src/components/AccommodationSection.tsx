import { motion } from "framer-motion";
import { Sun, Moon, Rocket, Check } from "lucide-react";

const plans = [
  {
    icon: Sun,
    title: "Day Pass",
    subtitle: "Surface Landing",
    price: "₹500",
    features: ["Event Access", "Workshops", "Competitions", "Networking"],
    note: "No food included",
    recommended: false,
  },
  {
    icon: Moon,
    title: "Full Access",
    subtitle: "Full Orbit",
    price: "₹900",
    features: ["Complete Event Access", "4 Meals Included", "Hostel Stay", "All Workshops", "Priority Seating"],
    note: "Best value",
    recommended: true,
  },
  {
    icon: Rocket,
    title: "Hackathon Special",
    subtitle: "Engine Room",
    price: "Free",
    features: ["Hackathon Access", "Dedicated Workspace", "Meals During Event", "Mentorship Sessions"],
    note: "For registered participants",
    recommended: false,
  },
];

const AccommodationSection = () => {
  return (
    <section id="accommodation" className="relative py-24 overflow-hidden">
      {/* Nebula Background */}
      <div className="absolute inset-0 bg-nebula opacity-30 pointer-events-none" />

      <div className="container px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// BASECAMP</p>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Choose Your <span className="text-gradient-cyan">Orbit</span>
          </h2>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative ${plan.recommended ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Recommended Badge */}
              {plan.recommended && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                  <span className="px-4 py-1 bg-primary text-primary-foreground text-xs font-orbitron font-bold rounded-full">
                    RECOMMENDED
                  </span>
                </div>
              )}

              <motion.div
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
                className={`glass-card h-full p-6 flex flex-col ${
                  plan.recommended ? 'border-primary/50 ring-1 ring-primary/20' : ''
                }`}
              >
                {/* Icon & Title */}
                <div className="text-center mb-6">
                  <motion.div
                    animate={plan.recommended ? {
                      boxShadow: [
                        "0 0 20px hsl(187 96% 42% / 0.3)",
                        "0 0 40px hsl(187 96% 42% / 0.5)",
                        "0 0 20px hsl(187 96% 42% / 0.3)",
                      ]
                    } : {}}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-4 ${
                      plan.recommended 
                        ? 'bg-primary/20 border border-primary/50' 
                        : 'bg-muted/50 border border-border'
                    }`}
                  >
                    <plan.icon className={`w-8 h-8 ${plan.recommended ? 'text-primary' : 'text-muted-foreground'}`} />
                  </motion.div>

                  <h3 className="font-orbitron text-xl font-bold text-foreground">{plan.title}</h3>
                  <p className="font-orbitron text-xs text-primary tracking-wider">{plan.subtitle}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-6">
                  <span className="font-orbitron text-4xl font-black text-foreground">{plan.price}</span>
                  {plan.price !== "Free" && <span className="text-muted-foreground text-sm ml-1">/person</span>}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-6 flex-grow">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Check className={`w-4 h-4 flex-shrink-0 ${plan.recommended ? 'text-primary' : 'text-muted-foreground'}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Note */}
                <p className={`text-xs text-center mb-4 ${
                  plan.recommended ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  {plan.note}
                </p>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`scan-button w-full py-3 rounded-lg font-orbitron font-bold text-sm transition-all ${
                    plan.recommended
                      ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : 'bg-muted border border-border text-foreground hover:bg-muted/80'
                  }`}
                >
                  Select Plan
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AccommodationSection;
