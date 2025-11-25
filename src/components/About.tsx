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
        "To build and create a network of Nigerians committed to creating a dynamic ecosystem that links the expertise, capital, and influence of the Diaspora with the resilience and innovation of Nigerians at home.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description:
        "To build and steer Nigeria towards a firm foundation of equity, transparent governance, and global competitiveness, powered by the united strength of its citizens worldwide.",
    },
    {
      icon: Heart,
      title: "The Bridge",
      description:
        "We are the bridge that converts 'Brain Drain' into 'Brain Circulation,' facilitating mentorship, cultural exchange, and professional networking between Nigerians around the world.",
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
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.3 }}
              className="inline-block"
            >
              Bridging{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="text-gradient inline-block"
            >
              Borders{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.9 }}
              className="inline-block"
            >
              for{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 1.2 }}
              className="inline-block"
            >
              National{" "}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 1.5 }}
              className="inline-block"
            >
              Growth
            </motion.span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            PNN is dedicated to bridging the gap between Nigerians at home and in the Diaspora. We are the bridge that turns individual success into collective national growth through Shared Prosperity and Good Governance.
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
