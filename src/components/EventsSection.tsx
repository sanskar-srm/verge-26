import { motion } from "framer-motion";
import { Code, Search, Lightbulb, ArrowRight } from "lucide-react";

const events = [
  {
    icon: Code,
    title: "SRM Builds 6.0",
    subtitle: "30+ Hour Hackathon",
    description: "Push your limits in this intense coding marathon. Build, innovate, and compete for glory.",
    prize: "₹2,00,000+",
    color: "primary",
    gradient: "from-primary/20 to-primary/5",
  },
  {
    icon: Search,
    title: "Cryptic Hunt",
    subtitle: "Treasure Hunt",
    description: "Unravel mysteries and decode clues in this thrilling adventure of logic and wit.",
    prize: "Exciting Prizes",
    color: "space-purple",
    gradient: "from-space-purple/20 to-space-purple/5",
  },
  {
    icon: Lightbulb,
    title: "Innowave",
    subtitle: "Ideathon",
    description: "Transform your boldest ideas into reality. Pitch, present, and win.",
    prize: "₹10,000",
    color: "space-pink",
    gradient: "from-space-pink/20 to-space-pink/5",
  },
];

const EventsSection = () => {
  return (
    <section id="events" className="relative py-24 overflow-hidden">
      {/* Section Header */}
      <div className="container px-4 mb-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// FEATURED EXPEDITIONS</p>
          <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Chart Your <span className="text-gradient-purple">Course</span>
          </h2>
        </motion.div>
      </div>

      {/* Horizontal Scroll Cards */}
      <div className="container px-4">
        <div className="scroll-container">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="flex-shrink-0 w-80 md:w-96"
            >
              <div className={`glass-card h-full p-6 group relative overflow-hidden`}>
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${event.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-${event.color}/10 border border-${event.color}/30 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                       style={{
                         backgroundColor: event.color === 'primary' ? 'hsl(187 96% 42% / 0.1)' : 
                                         event.color === 'space-purple' ? 'hsl(263 70% 50% / 0.1)' : 
                                         'hsl(330 100% 71% / 0.1)',
                         borderColor: event.color === 'primary' ? 'hsl(187 96% 42% / 0.3)' : 
                                      event.color === 'space-purple' ? 'hsl(263 70% 50% / 0.3)' : 
                                      'hsl(330 100% 71% / 0.3)',
                       }}
                  >
                    <event.icon 
                      className="w-7 h-7" 
                      style={{
                        color: event.color === 'primary' ? 'hsl(187 96% 42%)' : 
                               event.color === 'space-purple' ? 'hsl(263 70% 50%)' : 
                               'hsl(330 100% 71%)',
                      }}
                    />
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-orbitron text-xl font-bold text-foreground mb-1">{event.title}</h3>
                  <p className="font-orbitron text-xs tracking-wider mb-3"
                     style={{
                       color: event.color === 'primary' ? 'hsl(187 96% 42%)' : 
                              event.color === 'space-purple' ? 'hsl(263 70% 50%)' : 
                              'hsl(330 100% 71%)',
                     }}
                  >
                    {event.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {event.description}
                  </p>

                  {/* Prize & CTA */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Prize Pool</p>
                      <p className="font-orbitron font-bold text-foreground">{event.prize}</p>
                    </div>
                    <motion.button
                      whileHover={{ x: 5 }}
                      className="flex items-center gap-2 text-sm font-medium"
                      style={{
                        color: event.color === 'primary' ? 'hsl(187 96% 42%)' : 
                               event.color === 'space-purple' ? 'hsl(263 70% 50%)' : 
                               'hsl(330 100% 71%)',
                      }}
                    >
                      Explore <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Corner Decorations */}
                <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                  <div className="absolute top-2 right-2 w-2 h-8 rounded-full opacity-30"
                       style={{
                         backgroundColor: event.color === 'primary' ? 'hsl(187 96% 42%)' : 
                                          event.color === 'space-purple' ? 'hsl(263 70% 50%)' : 
                                          'hsl(330 100% 71%)',
                       }}
                  />
                  <div className="absolute top-2 right-6 w-2 h-4 rounded-full opacity-20"
                       style={{
                         backgroundColor: event.color === 'primary' ? 'hsl(187 96% 42%)' : 
                                          event.color === 'space-purple' ? 'hsl(263 70% 50%)' : 
                                          'hsl(330 100% 71%)',
                       }}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
