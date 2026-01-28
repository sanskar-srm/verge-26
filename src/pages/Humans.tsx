import { useState } from "react";
import { motion } from "framer-motion";
import { User, Users, GraduationCap, Award, ChevronRight } from "lucide-react";
import StarfieldBackground from "@/components/StarfieldBackground";
import ControlDeckNavbar from "@/components/ControlDeckNavbar";
import NewFooter from "@/components/NewFooter";

const tabs = [
  { id: "team", label: "Team", icon: Users },
  { id: "faculty", label: "Faculty", icon: GraduationCap },
  { id: "mentors", label: "Mentors", icon: User },
  { id: "judges", label: "Judges", icon: Award },
];

const teamSubTabs = [
  { id: "leads", label: "Event Leads" },
  { id: "coordinators", label: "Event Coordinators" },
];

const teamLeads = [
  { name: "Arjun Sharma", position: "Technical Lead", avatar: "👨‍💻", department: "Computer Science" },
  { name: "Priya Patel", position: "Design Lead", avatar: "👩‍🎨", department: "UI/UX" },
  { name: "Rahul Verma", position: "Operations Lead", avatar: "👨‍💼", department: "Management" },
  { name: "Sneha Gupta", position: "Marketing Lead", avatar: "👩‍💻", department: "Communications" },
  { name: "Amit Singh", position: "Sponsorship Lead", avatar: "🤝", department: "Business" },
  { name: "Kavya Reddy", position: "Content Lead", avatar: "✍️", department: "Media" },
];

const teamCoordinators = [
  { name: "Rohan Kumar", position: "SRM Builds Coordinator", avatar: "💻", department: "Hackathon" },
  { name: "Ananya Joshi", position: "Cryptic Hunt Coordinator", avatar: "🔍", department: "Mystery Events" },
  { name: "Vikash Mehra", position: "Robo Liga Coordinator", avatar: "🤖", department: "Robotics" },
  { name: "Tanvi Shah", position: "Innowave Coordinator", avatar: "💡", department: "Innovation" },
  { name: "Karan Malhotra", position: "Code Blitz Coordinator", avatar: "⚡", department: "Speed Coding" },
  { name: "Ishika Bansal", position: "StartUp EXPO Coordinator", avatar: "🚀", department: "Entrepreneurship" },
];

const faculty = [
  { name: "Dr. Rajesh Kumar", position: "Faculty Advisor", avatar: "👨‍🏫", department: "CSE Department" },
  { name: "Dr. Sunita Agarwal", position: "Technical Advisor", avatar: "👩‍🏫", department: "IT Department" },
  { name: "Prof. Anil Sharma", position: "Event Advisor", avatar: "👨‍🎓", department: "ECE Department" },
  { name: "Dr. Meena Rani", position: "Research Advisor", avatar: "👩‍🔬", department: "R&D" },
];

const mentors = [
  { name: "Sameer Kapoor", position: "Industry Mentor", avatar: "🎯", department: "Google" },
  { name: "Neha Agarwal", position: "Design Mentor", avatar: "🎨", department: "Microsoft" },
  { name: "Akash Gupta", position: "Tech Mentor", avatar: "🛠️", department: "Amazon" },
  { name: "Divya Sharma", position: "Startup Mentor", avatar: "💰", department: "YC Alum" },
];

const judges = [
  { name: "Vikram Sinha", position: "Chief Judge", avatar: "⚖️", department: "Tech Industry" },
  { name: "Dr. Anita Desai", position: "Academic Judge", avatar: "📚", department: "IIT Delhi" },
  { name: "Rohit Khanna", position: "Industry Judge", avatar: "🏢", department: "Startup Founder" },
  { name: "Priyanka Chopra", position: "Design Judge", avatar: "✨", department: "Design Director" },
];

const PersonnelCard = ({ name, position, avatar, department }: { 
  name: string; 
  position: string; 
  avatar: string; 
  department: string;
}) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="glass-card p-6 group"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] text-primary tracking-wider">PERSONNEL_FILE</span>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
      </div>

      {/* Avatar */}
      <div className="w-16 h-16 rounded-xl glass-card flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform">
        {avatar}
      </div>

      {/* Info */}
      <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">{name}</h3>
      <p className="text-primary text-sm font-medium mb-1">{position}</p>
      <p className="text-muted-foreground text-xs">{department}</p>

      {/* Decorative */}
      <div className="mt-4 pt-4 border-t border-border/50 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground">STATUS: ACTIVE</span>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </motion.div>
  );
};

const Humans = () => {
  const [activeTab, setActiveTab] = useState("team");
  const [activeSubTab, setActiveSubTab] = useState("leads");

  const getCurrentData = () => {
    switch (activeTab) {
      case "team":
        return activeSubTab === "leads" ? teamLeads : teamCoordinators;
      case "faculty":
        return faculty;
      case "mentors":
        return mentors;
      case "judges":
        return judges;
      default:
        return [];
    }
  };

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
              <p className="font-orbitron text-sm text-primary tracking-widest mb-3">// CREW MANIFEST</p>
              <h1 className="font-orbitron text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
                The <span className="text-gradient-purple">Humans</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                Meet the brilliant minds behind Verge 2025
              </p>
            </motion.div>
          </div>
        </section>

        {/* Main Tabs */}
        <section className="py-8">
          <div className="container px-4">
            <div className="flex flex-wrap justify-center gap-3">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-orbitron text-sm font-bold transition-all ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "glass-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Sub Tabs for Team */}
        {activeTab === "team" && (
          <section className="py-4">
            <div className="container px-4">
              <div className="flex justify-center gap-2">
                {teamSubTabs.map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveSubTab(tab.id)}
                    className={`px-5 py-2 rounded-lg font-orbitron text-xs font-bold transition-all ${
                      activeSubTab === tab.id
                        ? "bg-space-purple/20 text-space-purple border border-space-purple/30"
                        : "glass-card text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Personnel Grid */}
        <section className="py-12 pb-24">
          <div className="container px-4">
            <motion.div
              key={`${activeTab}-${activeSubTab}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {getCurrentData().map((person, index) => (
                <motion.div
                  key={person.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <PersonnelCard {...person} />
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

export default Humans;
