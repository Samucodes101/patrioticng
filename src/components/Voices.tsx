import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const Voices = () => {
  const testimonials = [
    {
      quote: "PNN gave me a platform to share the innovations happening in my community that no one was reporting on.",
      name: "Aisha Bello",
      role: "Community Leader, Kano",
    },
    {
      quote: "As a diaspora Nigerian, I finally feel connected to the real progress happening at home.",
      name: "Chukwuemeka Obi",
      role: "Tech Professional, London",
    },
    {
      quote: "The documentary on our student loan program changed the conversation about education funding.",
      name: "Dr. Funke Adeyemi",
      role: "Education Advocate, Lagos",
    },
  ];

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-background to-card/30" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              {/* Testimonials */}
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-4">
              Voices of
              <span className="text-gradient-green block">Nigerians</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Across communities, industries, and continents, Nigerians are building, adapting, and thriving.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="card-premium relative"
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm italic">
                "{t.quote}"
              </p>
              <div className="border-t border-border/50 pt-4">
                <div className="font-display font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Voices;
