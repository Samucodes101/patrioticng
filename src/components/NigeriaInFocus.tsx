import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import AnimatedSection from "./AnimatedSection";

const NigeriaInFocus = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const blocks = [
    {
      title: "Diaspora Mortgage Scheme",
      description: "Unlocking homeownership opportunities for Nigerians abroad.",
      gradient: "from-primary/20 to-primary/5",
    },
    {
      title: "Student Loan Program",
      description: "Expanding access to education for the next generation.",
      gradient: "from-accent/20 to-accent/5",
    },
    {
      title: "Infrastructure Development",
      description: "Connecting cities, markets, and opportunities across the nation.",
      gradient: "from-primary/15 to-accent/10",
    },
  ];

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-card/30 to-background" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16" ref={ref}>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Impact Areas
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-4">
              Policies Meeting
              <span className="text-gradient-gold block">Real People</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {blocks.map((block, index) => (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative overflow-hidden rounded-2xl border border-border p-8 bg-gradient-to-br ${block.gradient} backdrop-blur-sm hover:border-primary/30 transition-all duration-300 group`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
              <h3 className="text-xl font-display font-semibold mb-3 relative z-10">{block.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed relative z-10">{block.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NigeriaInFocus;
