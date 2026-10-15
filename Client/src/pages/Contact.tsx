import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Facebook, Instagram, Linkedin, Send } from "lucide-react";
import XIcon from "@/components/icons/XIcon";
import AnimatedSection from "@/components/AnimatedSection";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.currentTarget);
    const data: ContactFormData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
    };

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      const result = await response.json();
      
      if (result.success) {
        toast({ 
          title: "Message sent!", 
          description: result.message || "We'll get back to you soon." 
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error(result.message || 'Failed to send');
      }
    } catch (error) {
      // Fallback to mailto
      const mailtoLink = `mailto:info@patrioticng.org?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
      )}`;
      toast({ 
        title: "Opening email client", 
        description: "Redirecting to your email app." 
      });
      window.open(mailtoLink, '_blank');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "info@patrioticng.org", href: "mailto:info@patrioticng.org" },
    { icon: MapPin, label: "Location", value: "Abuja, Nigeria", href: "#" },
    { icon: Facebook, label: "Facebook", value: "@ngpatriot", href: "https://www.facebook.com/share/17k9YxidGC/?mibextid=wwXIfr" },
    { icon: XIcon, label: "X", value: "@pnnconnect", href: "https://x.com/pnnconnect" },
    { icon: Instagram, label: "Instagram", value: "@ngpatriot", href: "https://www.instagram.com/ngpatriot" },
    { icon: Linkedin, label: "LinkedIn", value: "PNN", href: "https://www.linkedin.com/company/patriotic-nigerian-network/" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                Get In Touch
              </span>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-6">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.3 }}
                  className="block"
                >
                  Let's
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.2, delay: 0.7 }}
                  className="text-gradient-green block"
                >
                  Connect
                </motion.span>
              </h1>
              <p className="text-lg text-muted-foreground font-light max-w-md">
                Have questions, want to collaborate, or share your story? We'd love to hear from you.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex justify-center"
            >
              <div className="relative">
                <img src="/" alt="Contact" className="w-full max-w-sm h-auto relative z-10" />
                <div className="absolute -inset-8 bg-accent/10 rounded-3xl blur-2xl -z-0" />
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <AnimatedSection>
                <h2 className="text-3xl font-display mb-8">
                  Reach Out
                  <span className="text-gradient-gold"> Anytime</span>
                </h2>
              </AnimatedSection>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target={item.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group"
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 bg-primary/10`}>
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                        <div className="text-sm font-medium group-hover:text-primary transition-colors">{item.value}</div>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <Input
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  className="h-13 bg-card border-border focus:border-primary rounded-lg"
                />
                <Input
                  type="email"
                  name="email"
                  placeholder="Your email"
                  required
                  className="h-13 bg-card border-border focus:border-primary rounded-lg"
                />
                <Input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  required
                  className="h-13 bg-card border-border focus:border-primary rounded-lg"
                />
                <Textarea
                  name="message"
                  placeholder="Your message"
                  required
                  rows={6}
                  className="bg-card border-border focus:border-primary resize-none rounded-lg"
                />
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-13 btn-primary rounded-lg font-medium group"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;