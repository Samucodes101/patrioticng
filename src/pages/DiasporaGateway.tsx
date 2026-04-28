// src/pages/DiasporaGateway.jsx
import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Send, Globe, CheckCircle2, ArrowRight } from "lucide-react";
import AnimatedSection from "@/components/AnimatedSection";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const interestOptions = [
  "Diaspora Mortgage Scheme",
  "Trust-Based Investment",
  "Knowledge Transfer & Mentorship",
  "Business Development",
  "Infrastructure Projects",
  "Civic Participation",
  "Other",
];

const dialCodes = [
  { country: "Nigeria", code: "234", flag: "🇳🇬" },
  { country: "United States", code: "1", flag: "🇺🇸" },
  { country: "United Kingdom", code: "44", flag: "🇬🇧" },
  { country: "Canada", code: "1", flag: "🇨🇦" },
  { country: "Australia", code: "61", flag: "🇦🇺" },
  { country: "Germany", code: "49", flag: "🇩🇪" },
  { country: "France", code: "33", flag: "🇫🇷" },
  { country: "Italy", code: "39", flag: "🇮🇹" },
  { country: "Spain", code: "34", flag: "🇪🇸" },
  { country: "Netherlands", code: "31", flag: "🇳🇱" },
  { country: "UAE", code: "971", flag: "🇦🇪" },
  { country: "Saudi Arabia", code: "966", flag: "🇸🇦" },
  { country: "South Africa", code: "27", flag: "🇿🇦" },
  { country: "Kenya", code: "254", flag: "🇰🇪" },
  { country: "Ghana", code: "233", flag: "🇬🇭" },
  { country: "India", code: "91", flag: "🇮🇳" },
  { country: "China", code: "86", flag: "🇨🇳" },
  { country: "Japan", code: "81", flag: "🇯🇵" },
  { country: "Brazil", code: "55", flag: "🇧🇷" },
];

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

const DiasporaGateway = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [interest, setInterest] = useState("");
  const [dialCode, setDialCode] = useState("234");
  const [submittedName, setSubmittedName] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const phoneNumber = formData.get("phone")?.toString().trim();
    const fullPhone = phoneNumber.startsWith("0") ? phoneNumber.slice(1) : phoneNumber;
    
    const payload = {
      name: formData.get("name")?.toString().trim(),
      email: formData.get("email")?.toString().trim(),
      phone: `+${dialCode}${fullPhone}`,
      country: formData.get("country")?.toString().trim(),
      profession: formData.get("profession")?.toString().trim() || undefined,
      interest,
      message: formData.get("message")?.toString().trim(),
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.country || !interest || !payload.message) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/diaspora`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      
      const data = await response.json();
      
      if (!response.ok) throw new Error(data.message || `Server error: ${response.status}`);
      
      if (data.success) {
        setSubmittedName(payload.name);
        setIsSuccess(true);
        toast({ 
          title: "Application submitted!", 
          description: "A diaspora team member will reach out within 3-5 business days.",
        });
        e.target.reset();
        setInterest("");
        setDialCode("234");
      } else {
        throw new Error(data.message || "Failed to submit");
      }
    } catch (error) {
      // Fallback to email client
      const mailBody = `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: ${payload.phone}\nCountry: ${payload.country}\nProfession: ${payload.profession || "—"}\nInterest: ${interest}\n\nMessage:\n${payload.message}`;
      const mailto = `mailto:info@patrioticng.org?subject=${encodeURIComponent(`[Diaspora Gateway] ${interest}`)}&body=${encodeURIComponent(mailBody)}`;
      toast({
        title: "Opening email client",
        description: "We'll send your message via email instead.",
      });
      window.open(mailto, "_blank");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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
            <a href="#diaspora-form">
              <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium group">
                Join the Gateway
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </a>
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

      {/* Diaspora Form */}
      <section id="diaspora-form" className="py-24 px-6 bg-section-dark scroll-mt-24">
        <div className="container mx-auto max-w-5xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <AnimatedSection>
              <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
                Join the Gateway
              </span>
              <h2 className="text-4xl md:text-5xl font-display leading-tight mb-5">
                Tell Us About
                <span className="text-gradient-gold block">Your Journey</span>
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed mb-6">
                Whether you're investing, mentoring, building, or returning home —
                share where you are and what you'd like to contribute.
              </p>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <Globe className="w-5 h-5 text-accent" />
                <span>Connecting Nigerians across 6 continents</span>
              </div>
            </AnimatedSection>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium text-center py-12"
              >
                <CheckCircle2 className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-display mb-2">Thank You, {submittedName.split(' ')[0]}!</h3>
                <p className="text-muted-foreground mb-6">
                  A diaspora team member will reach out within 3-5 business days.
                </p>
                <Button onClick={() => setIsSuccess(false)} variant="outline">
                  Submit Another Response
                </Button>
              </motion.div>
            ) : (
              <motion.form
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="card-premium space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Full name *</label>
                    <Input name="name" required maxLength={100} className="h-12" />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Email *</label>
                    <Input type="email" name="email" required maxLength={255} className="h-12" />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Phone *</label>
                    <div className="flex gap-2">
                      <Select value={dialCode} onValueChange={setDialCode}>
                        <SelectTrigger className="h-12 w-[130px] shrink-0">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {dialCodes.map((d) => (
                            <SelectItem key={`${d.country}-${d.code}`} value={d.code}>
                              <span className="mr-2">{d.flag}</span> +{d.code}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Input type="tel" name="phone" required className="h-12 flex-1" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground mb-1.5 block">Country *</label>
                    <Input name="country" required maxLength={100} className="h-12" />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Profession</label>
                  <Input name="profession" maxLength={150} className="h-12" />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Area of interest *</label>
                  <Select value={interest} onValueChange={setInterest} required>
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select an opportunity area" />
                    </SelectTrigger>
                    <SelectContent>
                      {interestOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-xs text-muted-foreground mb-1.5 block">Your message *</label>
                  <Textarea name="message" required rows={5} maxLength={1500} />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full h-12 btn-primary">
                  {isSubmitting ? "Submitting..." : "Join the Gateway"}
                  <Send className="ml-2 w-4 h-4" />
                </Button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default DiasporaGateway;