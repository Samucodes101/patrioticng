import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { TrendingUp, Users, Building2, Lightbulb } from "lucide-react";
import { useEffect } from "react";

interface AnimatedCounterProps {
  value: string;
  inView: boolean;
}

const AnimatedCounter = ({ value, inView }: AnimatedCounterProps) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (inView) {
      if (value === "∞" || value === "100%") {
        return; // These don't need animation
      }
      const numValue = parseInt(value);
      const animation = animate(count, numValue, { duration: 2 });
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
    threshold: 0.1,
  });

  const stats = [
    {
      icon: Users,
      value: "2",
      label: "Continents Connected",
      color: "text-primary",
    },
    {
      icon: Lightbulb,
      value: "1",
      label: "Unified Mission",
      color: "text-accent",
    },
    {
      icon: Building2,
      value: "∞",
      label: "Impact Potential",
      color: "text-primary",
    },
    {
      icon: TrendingUp,
      value: "100%",
      label: "Commitment to Nigeria",
      color: "text-accent",
    },
  ];

  return (
    <section id="impact" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl"></div>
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
            Our Impact
          </h2>
          <p className="text-xl text-primary-foreground/80 max-w-2xl mx-auto">
            Connecting Nigerians at home and abroad to build a stronger, more prosperous nation together.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary-foreground/10 mb-6 backdrop-blur-sm border border-primary-foreground/20">
                  <Icon className={`w-10 h-10 ${stat.color === "text-accent" ? "text-accent" : "text-primary-foreground"}`} />
                </div>
                <div className="text-5xl md:text-6xl font-display font-bold mb-2">
                  <AnimatedCounter value={stat.value} inView={inView} />
                </div>
                <div className="text-lg text-primary-foreground/80">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
