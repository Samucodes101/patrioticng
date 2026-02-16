import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

const API_URL = "https://patrioticng.org/backend";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    console.log('🔄 Submitting form data:', { name, email, subject, message });

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      console.log('📡 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ HTTP error:', response.status, errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();
      console.log('✅ Response data:', data);

      if (data.success) {
        toast({
          title: "Success!",
          description: data.message || "Message sent successfully!",
          variant: "default",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        throw new Error(data.message || 'Failed to send message');
      }

    } catch (error) {
      console.error('❌ Contact form error:', error);
      
      // Fallback to mailto
      const mailtoLink = `mailto:info@patrioticng.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      )}`;
      
      toast({
        title: "Using email fallback",
        description: "Opening your email client to send the message.",
        variant: "default",
      });
      
      // Open email client as fallback
      window.open(mailtoLink, '_blank');
    } finally {
      setIsSubmitting(false);
    }
  };

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/ngpatriot", label: "Facebook", color: "#1877F2" },
    { icon: Twitter, href: "https://twitter.com/pnnconnect", label: "Twitter/X", color: "#000000" },
    { icon: Instagram, href: "https://instagram.com/ngpatriot", label: "Instagram", color: "#E4405F" },
    { icon: Linkedin, href: "https://linkedin.com/company/patriotic-nigeria-network", label: "LinkedIn", color: "#0A66C2" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
<div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
            <motion.div
              ref={ref}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-[15vw] md:text-[12vw] lg:text-[8rem] font-display leading-none">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.5, delay: 0.3 }}
                  className="inline-block mr-4"
                >
                  GET
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.5, delay: 0.7 }}
                  className="inline-block"
                >
                  IN
                </motion.span>
                <br />
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 1.5, delay: 1.1 }}
                  className="text-primary inline-block"
                >
                  TOUCH
                </motion.span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <img src="/contactPnnn.png" alt="Contact us" className="w-full h-auto" />
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mt-36">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-display mb-8">LET'S TALK</h2>
              <p className="text-lg text-muted-foreground font-light mb-12">
                Have questions or want to collaborate? We'd love to hear from you.
              </p>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Email</h3>
                    <a href="mailto:info@patrioticng.org" className="text-muted-foreground hover:text-primary transition-colors">
                      info@patrioticng.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1877F2] flex items-center justify-center flex-shrink-0">
                    <Facebook className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Facebook</h3>
                    <a href="https://www.facebook.com/share/17k9YxidGC/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#1877F2] transition-colors">
                      @ngpatriot
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-black flex items-center justify-center flex-shrink-0">
                    <Twitter className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">X (Twitter)</h3>
                    <a href="https://twitter.com/pnnconnect" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-black transition-colors">
                      @pnnconnect
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#E4405F] flex items-center justify-center flex-shrink-0">
                    <Instagram className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">Instagram</h3>
                    <a href="https://www.instagram.com/ngpatriot?igsh=MTNxZDRwY3djMzEwOQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#E4405F] transition-colors">
                      @ngpatriot
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#0A66C2] flex items-center justify-center flex-shrink-0">
                    <Linkedin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-1">LinkedIn</h3>
                    <a href="https://linkedin.com/company/patriotic-nigeria-network" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-[#0A66C2] transition-colors">
                      Patriotic Nigeria Network
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-2xl font-display mb-6">FOLLOW US</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 border-2 border-foreground hover:bg-foreground hover:text-background transition-all duration-300 flex items-center justify-center group"
                        aria-label={social.label}
                      >
                        <Icon className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="YOUR NAME"
                    required
                    className="h-14 border-2 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="YOUR EMAIL"
                    required
                    className="h-14 border-2 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <Input
                    type="text"
                    name="subject"
                    placeholder="SUBJECT"
                    required
                    className="h-14 border-2 border-border focus:border-primary"
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="YOUR MESSAGE"
                    required
                    rows={8}
                    className="border-2 border-border focus:border-primary resize-none"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full h-14 bg-primary hover:bg-primary/90 text-white text-base font-medium"
                >
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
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