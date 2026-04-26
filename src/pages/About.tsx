import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Users, TrendingUp, Award, Eye, GitBranch } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Eye,
      title: "Our Vision",
      description: "To become the foremost global community of Nigerians united by purpose, pride, and participation in nation building.",
    },
    {
      icon: Target,
      title: "Our Mission",
      description: "To bridge the gap between policy and people through citizen engagement and diaspora participation, shaping a stronger, more inclusive Nigeria.",
    },
    {
      icon: GitBranch,
      title: "The Bridge",
      description: "We convert 'Brain Drain' into 'Brain Circulation,' facilitating mentorship, cultural exchange, and professional networking between Nigerians globally.",
    },
    {
      icon: Users,
      title: "Shared Prosperity",
      description: "Creating avenues for ethical investment, job creation, and economic empowerment that benefit Nigerians everywhere.",
    },
    {
      icon: Award,
      title: "Good Governance",
      description: "Advocating for accountability, civic engagement, and policy reform through a united patriotic voice.",
    },
    {
      icon: TrendingUp,
      title: "Narrative Rebranding",
      description: "Promoting stories of Nigerian excellence and development to counter negative stereotypes globally.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                {/* About PNN */}
              </span>
              <h1 className="text-5xl mt-10 md:text-7xl lg:text-8xl font-display leading-[0.95] mb-8">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.3 }}
                  className="block"
                >
                  Why PNN
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.7 }}
                  className="text-gradient-green block"
                >
                  Exists
                </motion.span>
              </h1>
              <div className="max-w-xl">
                <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
                  Patriotic Nigerian Network is a platform that documents, validates, and amplifies the real stories shaping Nigeria's future. We believe that beyond headlines lies a more complete story, one of resilience, innovation, and opportunity.
                </p>
                <p className="text-base text-muted-foreground/80 font-light leading-relaxed">
                  Our work focuses on documenting real impact, connecting policy to people, and building a platform where Nigerians, at home and abroad, can see, share, and shape the nation's evolving narrative.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex justify-center"
            >
              <div className="relative">
                <img src="/ab.png" alt="About PNN" className="w-72 h-auto relative z-10" />
                <div className="absolute -inset-8 bg-primary/10 rounded-3xl blur-2xl -z-0" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-24 px-6 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Our Pillars
            </span>
            <h2 className="text-4xl md:text-5xl font-display">
              What Drives
              <span className="text-gradient-gold"> Us</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-premium group"
                >
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-display font-semibold mb-3 group-hover:text-primary transition-colors">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="grid grid-cols-3 gap-8">
            {[
              { number: "1", label: "Unified Mission" },
              { number: "∞", label: "Impact Potential" },
              { number: "100%", label: "Commitment" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="text-5xl md:text-7xl font-display text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-xs text-muted-foreground tracking-wider uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
