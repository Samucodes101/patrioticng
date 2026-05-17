// src/pages/DiasporaGateway.jsx
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const opportunities = [
  {
    title: "Diaspora Mortgage Scheme",
    description: "Access homeownership opportunities in Nigeria with tailored mortgage plans designed for Nigerians abroad.",
    image: "/one.jpg",
  },
  {
    title: "Trust-Based Investment",
    description: "Invest in verified Nigerian ventures through a transparent, trust-driven platform.",
    image: "/two.jpg",
  },
  {
    title: "Knowledge Transfer",
    description: "Facilitate mentorship, professional networking, and skills exchange between diaspora and home-based Nigerians.",
    image: "/three.jpg",
  },
  {
    title: "Business Development",
    description: "Launch or scale businesses in Nigeria with diaspora-focused support and market intelligence.",
    image: "/four.jpg",
  },
  {
    title: "Infrastructure Projects",
    description: "Participate in community infrastructure development and urban planning initiatives.",
    image: "/five.jpg",
  },
  {
    title: "Civic Participation",
    description: "Engage in governance advocacy and policy reform from wherever you are in the world.",
    image: "/six.jpg",
  },
];

const stats = [
  { value: "17M+", label: "Nigerians in Diaspora" },
  { value: "$20B+", label: "Annual Remittances" },
  { value: "6", label: "Continents Reached" },
];

const DiasporaGateway = () => (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Diaspora Gateway
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-6">
              <span className="block">Connecting</span>
              <span className="text-gradient-gold block">Nigerians Abroad</span>
              <span className="block text-3xl md:text-5xl text-muted-foreground/80">
                to Opportunities at Home
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              Nigeria's story is global. We connect Nigerians abroad to
              opportunities, investments, and initiatives shaping the future.
            </p>
            <Link to="/diaspora-gateway/apply">
              <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium group">
                Join the Gateway
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 bg-section-dark">
        <div className="container mx-auto max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full aspect-[21/7] rounded-2xl bg-muted border border-border flex items-center justify-center mb-12 overflow-hidden"
          >
            <img src="/dia.png" alt="Diaspora Impact" className="w-full rounded-2xl object-cover" />
          </motion.div>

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
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp, index) => (
              <motion.div
                key={opp.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-premium group flex flex-col"
              >
                <div className="w-full h-56 rounded-2xl overflow-hidden mb-5">
                  <img
                    src={opp.image}
                    alt={opp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <h3 className="text-lg font-display font-semibold mb-3 group-hover:text-accent transition-colors">
                  {opp.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {opp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-section-dark">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-[2rem] border border-border bg-muted p-10 md:p-16 text-center">
            <AnimatedSection>
              <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
                Join the Gateway
              </span>
              <h2 className="text-4xl md:text-5xl font-display mb-4">
                Ready to make an impact?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                Click through to tell us about your goals and connect with the gateway team.
              </p>
              <Link to="/diaspora-gateway/apply">
                <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium">
                  Apply now
                </Button>
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <Footer />
    </div>
);

export default DiasporaGateway;