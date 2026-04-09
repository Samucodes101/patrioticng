import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import AnimatedSection from "./AnimatedSection";

interface AnimatedCounterProps {
  value: string;
  inView: boolean;
}

const AnimatedCounter = ({ value, inView }: AnimatedCounterProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (inView) {
      if (value === "∞" || value === "100%") return;
      const numValue = parseInt(value);
      if (isNaN(numValue)) return;
      const animation = animate(count, numValue, { duration: 2.5, ease: "easeOut" });
      return animation.stop;
    }
  }, [inView, value, count]);

  if (value === "∞") return <span>∞</span>;
  if (value === "100%") return <span>100%</span>;
  return <motion.span>{rounded}</motion.span>;
};

const Statistics = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const stats = [
    { value: "2", label: "Continents Connected", description: "Bridging Nigeria and its global Diaspora across continents." },
    { value: "1", label: "Unified Mission", description: "Erasing geographic borders to build a single, stronger nation." },
    { value: "∞", label: "Impact Potential", description: "Creating scalable networks where one connection changes countless lives." },
    { value: "100%", label: "Commitment to Nigeria", description: "An uncompromising, relentless focus on national progress." },
  ];

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/5" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/8 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10" ref={ref}>
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Our Impact
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-4">
              Numbers That
              <span className="text-gradient-gold block">Speak Volumes</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2, type: "spring", stiffness: 100 }}
              className="text-center group"
            >
              <motion.div
                className="text-5xl md:text-7xl font-display text-primary mb-3"
                animate={inView ? { scale: [1, 1.05, 1] } : {}}
                transition={{ duration: 0.8, delay: index * 0.2 + 0.5 }}
              >
                <AnimatedCounter value={stat.value} inView={inView} />
              </motion.div>
              <div className="text-sm font-semibold text-foreground tracking-wider uppercase mb-2">
                {stat.label}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-[200px] mx-auto">
                {stat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
