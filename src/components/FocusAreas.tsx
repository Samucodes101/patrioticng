import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  GraduationCap,
  Users,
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
      icon: Users,
      title: "Civic Advocacy",
      description:
        "Creating a unified network of like-minded Nigerians to advocate for good governance and promote better accountability for leaders at home.",
      achievements: ["Policy advocacy", "Civic engagement", "Leadership accountability"],
    },
    {
      icon: GraduationCap,
      title: "Knowledge Transfer",
      description:
        "Facilitating mentorship, professional networking, and skills exchange between Nigerians in the Diaspora and those at home.",
      achievements: ["Mentorship programs", "Professional training", "Cultural exchange"],
    },
    {
      icon: Hammer,
      title: "Trust-Based Investment",
      description:
        "Building a verified platform where Diaspora members can invest in Nigeria with confidence and transparency.",
      achievements: ["Ethical investment", "Job creation", "Economic empowerment"],
    },
    {
      icon: Zap,
      title: "Narrative Rebranding",
      description:
        "Promoting stories of Nigerian excellence and development to counter negative stereotypes globally.",
      achievements: ["Success stories", "Media campaigns", "Global advocacy"],
    },
    {
      icon: Wifi,
      title: "Shared Prosperity",
      description:
        "Creating avenues for economic opportunities that benefit Nigerians at home and in the Diaspora through ethical partnerships.",
      achievements: ["Business partnerships", "Entrepreneurship", "Wealth creation"],
    },
    {
      icon: Sprout,
      title: "Good Governance",
      description:
        "Advocating for accountability, transparent governance, and policy reform through a united voice of patriots.",
      achievements: ["Accountability measures", "Policy reform", "Democratic values"],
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
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="inline-block"
            >
              Our{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="text-gradient inline-block"
            >
              Strategic{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.9 }}
              className="text-gradient inline-block"
            >
              Focus
            </motion.span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Key pillars driving our mission to bridge the gap between Nigerians at home and in the Diaspora for national development.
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
