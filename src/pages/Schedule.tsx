import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const srmBuildsSchedule = [
  { time: "09:00", event: "Registration & Check-in", location: "Main Hall" },
  { time: "10:00", event: "Opening Ceremony", location: "Auditorium" },
  { time: "11:00", event: "Hackathon Begins", location: "Tech Arena" },
  { time: "13:00", event: "Lunch Break", location: "Cafeteria" },
  { time: "18:00", event: "Mentor Sessions", location: "Tech Arena" },
  { time: "20:00", event: "Dinner", location: "Cafeteria" },
  { time: "00:00", event: "Midnight Snacks", location: "Cafeteria" },
  { time: "06:00", event: "Breakfast", location: "Cafeteria" },
  { time: "12:00", event: "Final Submissions", location: "Tech Arena" },
  { time: "14:00", event: "Presentations", location: "Auditorium" },
  { time: "16:00", event: "Results & Awards", location: "Auditorium" },
];

const verge26Schedule = [
  { time: "08:00", event: "Venue Opens", location: "Main Gate" },
  { time: "09:00", event: "Technical Events Begin", location: "Various Venues" },
  { time: "10:00", event: "Cryptic Hunt Kickoff", location: "Campus Wide" },
  { time: "11:00", event: "Robo Liga Battles", location: "Sports Complex" },
  { time: "13:00", event: "Lunch Break", location: "Food Court" },
  { time: "14:00", event: "Innowave Presentations", location: "Seminar Hall" },
  { time: "15:00", event: "Code Blitz Finals", location: "Computer Lab" },
  { time: "17:00", event: "Cultural Events", location: "Open Air Theatre" },
  { time: "19:00", event: "Star Night Concert", location: "Main Stage" },
  { time: "21:00", event: "Closing Ceremony", location: "Auditorium" },
];

const Schedule = () => {
  const [activeTab, setActiveTab] = useState<"srm-builds" | "verge-26">("srm-builds");

  const currentSchedule = activeTab === "srm-builds" ? srmBuildsSchedule : verge26Schedule;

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
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// MISSION TIMELINE</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                Event <span className="text-gradient-cyan">Schedule</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Plan your cosmic journey through Verge 2025
              </p>
            </motion.div>
          </div>
        </section>

        {/* Toggle Buttons */}
        <section className="py-8">
          <div className="container px-4">
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab("srm-builds")}
                className={`px-8 py-4 rounded-xl font-orbitron font-bold transition-all ${
                  activeTab === "srm-builds"
                    ? "bg-primary text-primary-foreground"
                    : "glass-card text-muted-foreground hover:text-foreground"
                }`}
              >
                SRM Builds
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab("verge-26")}
                className={`px-8 py-4 rounded-xl font-orbitron font-bold transition-all ${
                  activeTab === "verge-26"
                    ? "bg-space-purple text-white"
                    : "glass-card text-muted-foreground hover:text-foreground"
                }`}
              >
                Verge 26
              </motion.button>
            </div>
          </div>
        </section>

        {/* Schedule Timeline */}
        <section className="py-12 pb-24">
          <div className="container px-4 max-w-3xl">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-4"
            >
              {currentSchedule.map((item, index) => (
                <motion.div
                  key={item.time}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card p-6 flex items-center gap-6 group hover:border-primary/30 transition-colors"
                >
                  {/* Time */}
                  <div className="flex-shrink-0 w-20">
                    <div className="flex items-center gap-2 text-primary">
                      <Clock className="w-4 h-4" />
                      <span className="font-orbitron font-bold">{item.time}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="w-px h-12 bg-border/50 flex-shrink-0" />

                  {/* Content */}
                  <div className="flex-grow">
                    <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">
                      {item.event}
                    </h3>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-3 h-3" />
                      <span>{item.location}</span>
                    </div>
                  </div>

                  {/* Icon */}
                  <Calendar className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <NewFooter />
      </div>
    </div>
  );
};

export default Schedule;
