import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Approach = () => {
  const steps = [
    { number: "01", title: "Identify", description: "Key themes and reforms shaping Nigeria" },
    { number: "02", title: "Research", description: "Conduct field research and interviews" },
    { number: "03", title: "Produce", description: "Create documentary and editorial content" },
    { number: "04", title: "Amplify", description: "Share across platforms for engagement" },
  ];

  return (
    <section className="py-28 bg-card/30 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Our Approach
            </span>
            <h2 className="text-4xl md:text-5xl font-display mb-6">
              How We
              <span className="text-gradient-green"> Work</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-lg">
              We combine storytelling, research, and citizen engagement to deliver credible and compelling narratives about Nigeria's evolution.
            </p>
            <Link to="/contact">
              <Button className="btn-primary px-8 py-5 rounded-xl font-medium group">
                Partner With Us
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </AnimatedSection>

          <div className="space-y-6">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="flex items-start gap-6 group cursor-default"
              >
                <span className="text-3xl font-display text-primary/30 group-hover:text-primary transition-colors duration-300 flex-shrink-0">
                  {step.number}
                </span>
                <div className="border-b border-border/50 pb-6 flex-1 group-hover:border-primary/30 transition-colors duration-300">
                  <h3 className="text-lg font-display font-semibold mb-1 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Approach;
