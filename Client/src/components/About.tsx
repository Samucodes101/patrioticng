import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Film, BarChart3, Globe } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const pillars = [
    {
      icon: Film,
      title: "Documentary Storytelling",
      description: "We produce high-quality, narrative-driven documentaries that capture the lived experiences of Nigerians across sectors.",
    },
    {
      icon: BarChart3,
      title: "Evidence-Based Insights",
      description: "We connect policies to real outcomes, grounding every story in verifiable impact.",
    },
    {
      icon: Globe,
      title: "Diaspora Engagement",
      description: "We bridge Nigerians abroad with opportunities, reforms, and initiatives shaping the future at home.",
    },
  ];

  return (
    <section id="about" className="py-28 bg-section-dark relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-20">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              What We Do
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-6">
              We Tell the Stories
              <span className="text-gradient-green block">That Matter</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              At Patriotic Nigerian Network, we go beyond opinions and headlines. We document real experiences, validate impact, and amplify voices that reflect the trajectory of Nigeria.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="card-premium group cursor-default"
              >
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-4 group-hover:text-primary transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {pillar.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default About;
