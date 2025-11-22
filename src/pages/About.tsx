import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Target, Users, TrendingUp, Award } from "lucide-react";

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const values = [
    {
      icon: Target,
      title: "OUR MISSION",
      description: "To reframe Nigeria's narrative by showcasing verifiable progress, development, and success stories that inspire national pride and global confidence."
    },
    {
      icon: TrendingUp,
      title: "OUR VISION",
      description: "A Nigeria where citizens are informed advocates of progress, celebrating achievements while constructively addressing challenges."
    },
    {
      icon: Users,
      title: "OUR APPROACH",
      description: "Research-driven content, data-backed narratives, and community engagement to highlight real development across all sectors."
    },
    {
      icon: Award,
      title: "OUR IMPACT",
      description: "Building a movement of informed patriots who contribute to national development through positive action and balanced perspective."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[15vw] md:text-[12vw] lg:text-[10rem] font-display leading-none mb-8">
              WHO WE
              <br />
              <span className="text-primary">ARE</span>
            </h1>
            <div className="max-w-3xl">
              <p className="text-xl md:text-2xl text-foreground font-light leading-relaxed mb-6">
                Patriotic Nigeria Network is an advocacy organization dedicated to changing the narrative about Nigeria by highlighting the nation's progress, achievements, and development.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                We believe in balanced storytelling—acknowledging challenges while celebrating the remarkable progress happening across our nation. Through research, data, and compelling narratives, we inspire pride and drive positive action.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* [IMAGE PLACEHOLDER: Team photo or office workspace - 1200x600px] */}

      {/* Values Grid */}
      <section className="py-20 px-4 bg-muted">
        <div className="container mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-12">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group"
                >
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 bg-accent flex items-center justify-center flex-shrink-0">
                      <Icon className="w-8 h-8 text-background" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-display mb-4">{value.title}</h3>
                      <p className="text-muted-foreground font-light leading-relaxed">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "RESEARCH PAPERS" },
              { number: "100K+", label: "COMMUNITY MEMBERS" },
              { number: "200+", label: "SUCCESS STORIES" },
              { number: "5", label: "YEARS OF IMPACT" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl md:text-7xl font-display text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground tracking-wider">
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
