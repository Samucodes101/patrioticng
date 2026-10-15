import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { ArrowRight, Users, Pen, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const JoinCTA = () => {
  const actions = [
    { icon: Users, label: "Join PNN", description: "Become part of a growing network of patriots", href: "/contact" },
    { icon: Handshake, label: "Partner With Us", description: "Collaborate on impactful projects", href: "/contact" },
    { icon: Pen, label: "Share Your Story", description: "Let your voice be heard globally", href: "/contact" },
  ];

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
            Get Involved
          </span>
          <h2 className="text-4xl md:text-6xl font-display mb-6">
            Be Part of
            <span className="text-gradient-gold block">The Story</span>
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Join a growing network of Nigerians committed to shaping a more accurate, balanced, and forward-looking narrative.
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {actions.map((action, index) => {
            const Icon = action.icon;
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <Link
                  to={action.href}
                  className="block card-premium text-center group h-full"
                >
                  <div className="w-14 h-14 rounded-xl bg-accent/10 flex items-center justify-center mb-5 mx-auto group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-7 h-7 text-accent" />
                  </div>
                  <h3 className="text-lg font-display font-semibold mb-2 group-hover:text-accent transition-colors">
                    {action.label}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{action.description}</p>
                  <span className="inline-flex items-center gap-1 text-accent text-sm font-medium group-hover:gap-2 transition-all">
                    Get Started <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default JoinCTA;
