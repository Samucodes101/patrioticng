import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Eye, Heart } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description:
        "To highlight and amplify Nigeria's positive developments, creating awareness of progress that inspires national pride and continued growth.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "A Nigeria where citizens recognize, celebrate, and build upon the nation's achievements while working together for sustainable development.",
    },
    {
      icon: Heart,
      title: "Our Values",
      description:
        "Truth, optimism, and constructive engagement. We believe in balanced narratives that acknowledge progress while inspiring continued improvement.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">
            Not Everything Is <span className="text-gradient">Bad</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're an advocacy group dedicated to showing Nigerians the positive
            changes happening across our nation. While challenges exist, remarkable
            progress is being made every day.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-card rounded-2xl p-8 hover-lift border border-border hover:border-primary/50 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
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
