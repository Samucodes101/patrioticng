import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Globe, Home, Briefcase, GraduationCap, TrendingUp, Users, ArrowRight, Building2, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";

const opportunities = [
  {
    icon: Home,
    title: "Diaspora Mortgage Scheme",
    description: "Access homeownership opportunities in Nigeria with tailored mortgage plans designed for Nigerians abroad.",
  },
  {
    icon: TrendingUp,
    title: "Trust-Based Investment",
    description: "Invest in verified Nigerian ventures through a transparent, trust-driven platform.",
  },
  {
    icon: GraduationCap,
    title: "Knowledge Transfer",
    description: "Facilitate mentorship, professional networking, and skills exchange between diaspora and home-based Nigerians.",
  },
  {
    icon: Briefcase,
    title: "Business Development",
    description: "Launch or scale businesses in Nigeria with diaspora-focused support and market intelligence.",
  },
  {
    icon: Building2,
    title: "Infrastructure Projects",
    description: "Participate in community infrastructure development and urban planning initiatives.",
  },
  {
    icon: Landmark,
    title: "Civic Participation",
    description: "Engage in governance advocacy and policy reform from wherever you are in the world.",
  },
];

const stats = [
  { value: "17M+", label: "Nigerians in Diaspora" },
  { value: "$20B+", label: "Annual Remittances" },
  { value: "6", label: "Continents Reached" },
];

const DiasporaGateway = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/8 via-transparent to-primary/5 pointer-events-none" />
          <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        </div>
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Diaspora Gateway
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-6">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="block"
              >
                Connecting
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="text-gradient-gold block"
              >
                Nigerians Abroad
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 1.1 }}
                className="block text-3xl md:text-5xl text-muted-foreground/80"
              >
                to Opportunities at Home
              </motion.span>
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.5 }}
              className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8"
            >
              Nigeria's story is global. We connect Nigerians abroad to opportunities, investments, and initiatives shaping the future.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.8 }}
            >
              <Link to="/contact">
                <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium group">
                  Join the Gateway
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-6 bg-section-dark">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="text-4xl md:text-6xl font-display text-accent mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground tracking-wider uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Opportunities Grid */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Opportunities
            </span>
            <h2 className="text-4xl md:text-5xl font-display mb-4">
              Your Gateway to
              <span className="text-gradient-green block">Nigeria's Future</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Whether you want to invest, mentor, build, or advocate — there's a place for you.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, index) => {
              const Icon = opp.icon;
              return (
                <motion.div
                  key={opp.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card-premium group"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-display font-semibold mb-3 group-hover:text-accent transition-colors">
                    {opp.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {opp.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-gradient-to-br from-accent/10 via-background to-primary/5 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="container mx-auto max-w-3xl text-center relative z-10">
          <AnimatedSection>
            <Globe className="w-12 h-12 text-accent mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-display mb-6">
              Nigeria Needs
              <span className="text-gradient-gold block">Your Expertise</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Convert 'Brain Drain' into 'Brain Circulation.' Your skills, networks, and experience can drive national progress.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button className="btn-primary px-8 h-12 rounded-xl font-medium group">
                  Get Connected
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/impact-stories">
                <Button variant="outline" className="btn-outline-gold px-8 h-12 rounded-xl font-medium">
                  See Impact Stories
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DiasporaGateway;
