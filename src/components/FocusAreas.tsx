import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Stethoscope,
  Zap,
  Hammer,
  Wifi,
  Sprout,
} from "lucide-react";
import patternBg from "@/assets/pattern-bg.jpg";

const FocusAreas = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const areas = [
    {
      icon: Hammer,
      title: "Infrastructure Development",
      description:
        "Highlighting new roads, bridges, airports, and urban development projects transforming Nigerian cities and connecting communities.",
      achievements: ["New highway networks", "Airport expansions", "Urban renewal"],
    },
    {
      icon: GraduationCap,
      title: "Education Advancement",
      description:
        "Showcasing improvements in educational infrastructure, digital learning initiatives, and increased access to quality education.",
      achievements: ["Digital classrooms", "University upgrades", "Literacy programs"],
    },
    {
      icon: Stethoscope,
      title: "Healthcare Progress",
      description:
        "Documenting new healthcare facilities, improved medical services, and successful public health initiatives across regions.",
      achievements: ["New hospitals", "Medical training", "Health coverage"],
    },
    {
      icon: Zap,
      title: "Energy & Power",
      description:
        "Tracking renewable energy projects, grid improvements, and initiatives bringing reliable power to more communities.",
      achievements: ["Solar projects", "Grid expansion", "Power generation"],
    },
    {
      icon: Wifi,
      title: "Technology & Innovation",
      description:
        "Celebrating Nigeria's growing tech ecosystem, digital innovation hubs, and the rise of homegrown tech solutions.",
      achievements: ["Tech startups", "Innovation hubs", "Digital infrastructure"],
    },
    {
      icon: Sprout,
      title: "Agricultural Innovation",
      description:
        "Spotlighting modern farming techniques, agri-tech solutions, and food security initiatives driving agricultural growth.",
      achievements: ["Smart farming", "Export growth", "Food processing"],
    },
  ];

  return (
    <section id="focus" className="py-24 relative">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <img
          src={patternBg}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Where We're <span className="text-gradient">Making Progress</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Key sectors where Nigeria is experiencing significant positive development
            and creating opportunities for sustainable growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card rounded-2xl p-8 hover-lift border border-border hover:shadow-xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">
                  {area.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {area.description}
                </p>
                <div className="space-y-2">
                  {area.achievements.map((achievement) => (
                    <div
                      key={achievement}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-accent mr-2"></div>
                      {achievement}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
