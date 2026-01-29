import { useState } from "react";
import { motion } from "framer-motion";
import { User, Users, GraduationCap, Award, ChevronRight, Instagram, Linkedin } from "lucide-react";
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
  { name: "Arjun Sharma", position: "Technical Lead", department: "Computer Science", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Priya Patel", position: "Design Lead", department: "UI/UX", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Rahul Verma", position: "Operations Lead", department: "Management", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Sneha Gupta", position: "Marketing Lead", department: "Communications", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Amit Singh", position: "Sponsorship Lead", department: "Business", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Kavya Reddy", position: "Content Lead", department: "Media", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
];

const teamCoordinators = [
  { name: "Rohan Kumar", position: "SRM Builds Coordinator", department: "Hackathon", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Ananya Joshi", position: "Cryptic Hunt Coordinator", department: "Mystery Events", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Vikash Mehra", position: "Robo Liga Coordinator", department: "Robotics", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Tanvi Shah", position: "Innowave Coordinator", department: "Innovation", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Karan Malhotra", position: "Code Blitz Coordinator", department: "Speed Coding", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Ishika Bansal", position: "StartUp EXPO Coordinator", department: "Entrepreneurship", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
];

const faculty = [
  { name: "Dr. Rajesh Kumar", position: "Faculty Advisor", department: "CSE Department", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Dr. Sunita Agarwal", position: "Technical Advisor", department: "IT Department", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Prof. Anil Sharma", position: "Event Advisor", department: "ECE Department", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Dr. Meena Rani", position: "Research Advisor", department: "R&D", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
];

const mentors = [
  { name: "Sameer Kapoor", position: "Industry Mentor", department: "Google", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Neha Agarwal", position: "Design Mentor", department: "Microsoft", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Akash Gupta", position: "Tech Mentor", department: "Amazon", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Divya Sharma", position: "Startup Mentor", department: "YC Alum", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
];

const judges = [
  { name: "Vikram Sinha", position: "Chief Judge", department: "Tech Industry", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Dr. Anita Desai", position: "Academic Judge", department: "IIT Delhi", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Rohit Khanna", position: "Industry Judge", department: "Startup Founder", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
  { name: "Priyanka Chopra", position: "Design Judge", department: "Design Director", image: "/placeholder.svg", instagram: "https://instagram.com", linkedin: "https://linkedin.com" },
];

interface Person {
  name: string;
  position: string;
  department: string;
  image: string;
  instagram: string;
  linkedin: string;
}

const PersonnelCard = ({ name, position, department, image, instagram, linkedin }: Person) => {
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

      {/* Circular Profile Image */}
      <div className="relative w-24 h-24 mx-auto mb-4">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary via-space-purple to-space-pink p-[2px]">
          <div className="w-full h-full rounded-full bg-background p-1">
            <img
              src={image}
              alt={name}
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info */}
      <div className="text-center">
        <h3 className="font-orbitron text-lg font-bold text-foreground mb-1">{name}</h3>
        <p className="text-primary text-sm font-medium mb-1">{position}</p>
        <p className="text-muted-foreground text-xs mb-4">{department}</p>
      </div>

      {/* Social Links */}
      <div className="flex justify-center gap-3 mb-4">
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-space-pink/20 hover:border-space-pink/50 transition-all group/social"
        >
          <Instagram className="w-4 h-4 text-muted-foreground group-hover/social:text-space-pink transition-colors" />
        </a>
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="w-9 h-9 rounded-lg glass-card flex items-center justify-center hover:bg-primary/20 hover:border-primary/50 transition-all group/social"
        >
          <Linkedin className="w-4 h-4 text-muted-foreground group-hover/social:text-primary transition-colors" />
        </a>
      </div>

      {/* Decorative Footer */}
      <div className="pt-4 border-t border-border/50 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground">STATUS: ACTIVE</span>
        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </motion.div>
  );
};

const Humans = () => {
  const [activeTab, setActiveTab] = useState("team");
  const [activeSubTab, setActiveSubTab] = useState("leads");

  const getCurrentData = (): Person[] => {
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

  const getSectionTitle = () => {
    switch (activeTab) {
      case "team":
        return activeSubTab === "leads" ? "Event Leads" : "Event Coordinators";
      case "faculty":
        return "Faculty Advisors";
      case "mentors":
        return "Industry Mentors";
      case "judges":
        return "Distinguished Judges";
      default:
        return "";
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

        {/* Section Title */}
        <section className="py-6">
          <div className="container px-4">
            <motion.div
              key={`title-${activeTab}-${activeSubTab}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-foreground">
                <span className="text-primary">{getSectionTitle()}</span>
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary via-space-purple to-space-pink mx-auto mt-4 rounded-full" />
            </motion.div>
          </div>
        </section>

        {/* Personnel Grid */}
        <section className="py-8 pb-24">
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
