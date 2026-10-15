import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Users,
  GraduationCap,
  Hammer,
  Zap,
  Wifi,
  Sprout,
} from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const FocusAreas = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const areas = [
    {
      icon: Users,
      title: "Civic Advocacy",
      description: "Creating a unified network to advocate for good governance and better accountability for leaders at home.",
    },
    {
      icon: GraduationCap,
      title: "Knowledge Transfer",
      description: "Facilitating mentorship, professional networking, and skills exchange between Diaspora and home-based Nigerians.",
    },
    {
      icon: Hammer,
      title: "Trust-Based Investment",
      description: "Building a verified platform where Diaspora members can invest in Nigeria with confidence and transparency.",
    },
    {
      icon: Zap,
      title: "Narrative Rebranding",
      description: "Promoting stories of Nigerian excellence and development to counter negative stereotypes globally.",
    },
    {
      icon: Wifi,
      title: "Shared Prosperity",
      description: "Creating avenues for economic opportunities that benefit Nigerians at home and in the Diaspora.",
    },
    {
      icon: Sprout,
      title: "Good Governance",
      description: "Advocating for accountability, transparent governance, and policy reform through a united voice of patriots.",
    },
  ];

  return (
    <section className="py-28 bg-card/50 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20" ref={ref}>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Strategic Focus
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-6">
              Nigeria in
              <span className="text-gradient-green"> Focus</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A closer look at the policies, initiatives, and transformations shaping everyday lives.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {areas.map((area, index) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-card border border-border rounded-xl p-7 hover:border-primary/30 transition-all duration-400 cursor-default"
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 20px 50px -15px hsl(151 100% 30% / 0.15)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = '';
                  e.currentTarget.style.transform = '';
                }}
              >
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-3 group-hover:text-primary transition-colors">
                  {area.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {area.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FocusAreas;
