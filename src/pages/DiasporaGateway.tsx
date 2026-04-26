import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Globe,
  Home,
  Briefcase,
  GraduationCap,
  TrendingUp,
  Users,
  ArrowRight,
  Building2,
  Landmark,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";
import DiasporaForm from "@/components/DiasporaForm";

const opportunities = [
  {
    icon: Home,
    title: "Diaspora Mortgage Scheme",
    description:
      "Access homeownership opportunities in Nigeria with tailored mortgage plans designed for Nigerians abroad.",
    imageLabel: "Home Ownership Image",
  },
  {
    icon: TrendingUp,
    title: "Trust-Based Investment",
    description:
      "Invest in verified Nigerian ventures through a transparent, trust-driven platform.",
    imageLabel: "Investment Image",
  },
  {
    icon: GraduationCap,
    title: "Knowledge Transfer",
    description:
      "Facilitate mentorship, professional networking, and skills exchange between diaspora and home-based Nigerians.",
    imageLabel: "Mentorship Image",
  },
  {
    icon: Briefcase,
    title: "Business Development",
    description:
      "Launch or scale businesses in Nigeria with diaspora-focused support and market intelligence.",
    imageLabel: "Business Image",
  },
  {
    icon: Building2,
    title: "Infrastructure Projects",
    description:
      "Participate in community infrastructure development and urban planning initiatives.",
    imageLabel: "Infrastructure Image",
  },
  {
    icon: Landmark,
    title: "Civic Participation",
    description:
      "Engage in governance advocacy and policy reform from wherever you are in the world.",
    imageLabel: "Civic Participation Image",
  },
];

const stats = [
  { value: "17M+", label: "Nigerians in Diaspora" },
  { value: "$20B+", label: "Annual Remittances" },
  { value: "6", label: "Continents Reached" },
];

const testimonials = [
  {
    name: "Adaeze Okonkwo",
    country: "United Kingdom",
    quote: "This platform helped me invest back home with confidence.",
  },
  {
    name: "Emeka Nwachukwu",
    country: "United States",
    quote: "I finally own a home in Lagos — from Houston.",
  },
  {
    name: "Chisom Eze",
    country: "Canada",
    quote: "Mentoring young Nigerians through this network changed my life.",
  },
];

const DiasporaGateway = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* ── Hero (UNTOUCHED) ── */}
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
              Nigeria's story is global. We connect Nigerians abroad to
              opportunities, investments, and initiatives shaping the future.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.8 }}
            >
              <a href="#diaspora-form">
                <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium group">
                  Join the Gateway
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats (Enhanced with wide image placeholder) ── */}
      <section className="py-16 px-6 bg-section-dark">
        <div className="container mx-auto max-w-5xl">
          {/* Wide rectangular image placeholder above stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="w-full aspect-[21/7] rounded-2xl bg-muted border border-border flex items-center justify-center text-sm text-muted-foreground mb-12 overflow-hidden"
          >
            <span className="tracking-wide">Community &amp; Collaboration Image</span>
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

      {/* ── Opportunities Grid (Cards with image placeholders) ── */}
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
              Whether you want to invest, mentor, build, or advocate — there's a
              place for you.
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
                  className="card-premium group flex flex-col"
                >
                  {/* Image placeholder at top of card */}
                  <div className="aspect-[16/10] w-full rounded-2xl bg-muted border border-border flex items-center justify-center text-sm text-muted-foreground mb-4 overflow-hidden flex-shrink-0">
                    {opp.imageLabel}
                  </div>

                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors flex-shrink-0">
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

      {/* ── Human Story Section (NEW) ── */}
      <section className="py-24 px-6 bg-section-dark">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Large rectangular image placeholder */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <div className="aspect-[4/3] rounded-2xl bg-muted border border-border flex items-center justify-center text-muted-foreground text-sm w-full overflow-hidden">
                Community Impact Image
              </div>
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col justify-center"
            >
              <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
                Real People, Real Impact
              </span>
              <h2 className="text-3xl md:text-4xl font-display mb-5 leading-tight">
                Every Contribution
                <span className="text-gradient-gold block">
                  Builds a Nation
                </span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-base">
                Behind every remittance, investment, and mentorship is a
                Nigerian who chose to give back. Our platform bridges the
                emotional distance between home and abroad, turning personal
                success into national progress — one connection at a time.
              </p>

              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    Over 2,000 Nigerians have secured mortgages and investments
                    through our verified network since launch.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground leading-relaxed">
                    Diaspora mentors have trained 15,000+ young professionals
                    across Lagos, Abuja, and Port Harcourt.
                  </span>
                </li>
              </ul>

              <Link to="/impact-stories">
                <Button className="btn-primary px-8 h-12 rounded-xl font-medium group w-fit">
                  Explore Impact Stories
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Testimonial Strip — ONLY section with circular photos ── */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-5xl">
          <AnimatedSection className="text-center mb-12">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-3 block">
              Voices from the Diaspora
            </span>
            <h2 className="text-3xl md:text-4xl font-display">
              Heard Around the World
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="card-premium flex flex-col items-center text-center gap-4"
              >
                {/* Circular photo — ONLY in this section */}
                <div className="w-16 h-16 rounded-full bg-muted border border-border flex items-center justify-center text-xs text-muted-foreground flex-shrink-0 overflow-hidden">
                  Photo
                </div>

                <blockquote className="text-sm text-muted-foreground leading-relaxed italic">
                  "{t.quote}"
                </blockquote>

                <div>
                  <p className="text-sm font-semibold font-display">{t.name}</p>
                  <p className="text-xs text-muted-foreground tracking-wide uppercase mt-0.5">
                    {t.country}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA (Enhanced visual richness) ── */}
      <section className="py-24 px-6 bg-gradient-to-br from-accent/10 via-background to-primary/5 relative overflow-hidden">
        {/* Abstract background image blocks — no circular portraits */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-5xl relative z-10">
          {/* Background decorative image row */}
          <div className="grid grid-cols-3 gap-4 mb-14 opacity-40">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="aspect-[3/2] rounded-2xl bg-muted border border-border flex items-center justify-center text-xs text-muted-foreground"
            >
              Community Image
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="aspect-[3/2] rounded-2xl bg-muted border border-border flex items-center justify-center text-xs text-muted-foreground"
            >
              People at Work Image
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-[3/2] rounded-2xl bg-muted border border-border flex items-center justify-center text-xs text-muted-foreground"
            >
              Future Nigeria Image
            </motion.div>
          </div>

          {/* CTA content */}
          <div className="text-center">
            <AnimatedSection>
              <Globe className="w-12 h-12 text-accent mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-display mb-6">
                Nigeria Needs
                <span className="text-gradient-gold block">Your Expertise</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                Convert 'Brain Drain' into 'Brain Circulation.' Your skills,
                networks, and experience can drive national progress.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#diaspora-form">
                  <Button className="btn-primary px-8 h-12 rounded-xl font-medium group">
                    Get Connected
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </a>
                <Link to="/impact-stories">
                  <Button
                    variant="outline"
                    className="btn-outline-gold px-8 h-12 rounded-xl font-medium"
                  >
                    See Impact Stories
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <DiasporaForm />

      <Footer />
    </div>
  );
};

export default DiasporaGateway;