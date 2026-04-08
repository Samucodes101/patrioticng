import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import AnimatedSection from "./AnimatedSection";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Thank you for subscribing!",
      description: "You'll receive our latest updates on Nigeria's progress.",
    });
    setEmail("");
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-accent/10" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection className="max-w-2xl mx-auto text-center">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
            Stay Connected
          </span>
          <h2 className="text-3xl md:text-5xl font-display mb-4">
            Join the
            <span className="text-gradient-green"> Conversation</span>
          </h2>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Get curated stories of development, success, and positive change happening across Nigeria.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-12 bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground backdrop-blur-sm rounded-lg"
            />
            <Button
              type="submit"
              className="h-12 px-6 btn-primary rounded-lg group"
            >
              Subscribe
              <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </form>

          <p className="text-xs text-muted-foreground mt-4">
            We respect your privacy. Unsubscribe at any time.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Newsletter;
