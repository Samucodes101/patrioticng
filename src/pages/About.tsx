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
      description: "To build and create a network of Nigerians who are committed to creating a dynamic digital and physical ecosystem that links the expertise, capital, and influence of the Diaspora with the resilience, innovation and potential of Nigerians at home, promoting the ideals of shared prosperity, equity and a progressive society."
    },
    {
      icon: TrendingUp,
      title: "OUR VISION",
      description: "To build and steer Nigeria in the direction of a firm foundation of equity, transparent governance, and global competitiveness, powered by the united strength of its citizens worldwide."
    },
    {
      icon: Users,
      title: "SHARED PROSPERITY",
      description: "Leading the conversation that promotes a Nigeria that works for all, whether at home or in diaspora, creating avenues for ethical investment, job creation, and economic empowerment."
    },
    {
      icon: Award,
      title: "GOOD GOVERNANCE",
      description: "Advocating for accountability, civic engagement, and policy reform through a united voice."
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        {/* Background image on the right */}
        <div className="absolute right-60 top-20 w-1/2 h-full z-0">
          <img src="src/assets/aboutPnnn.png" alt="" className="absolute right-0 top-0 h-full w-auto object-cover opacity-20" />
        </div>
        
        <div className="container mx-auto max-w-7xl relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            
            <h1 className="text-[15vw] md:text-[12vw] lg:text-[10rem] font-display leading-none mb-8">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="inline-block mr-4"
              >
                WHO
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.5, delay: 0.7 }}
                className="inline-block"
              >
                WE
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.5, delay: 1.1 }}
                className="text-primary inline-block"
              >
                ARE
              </motion.span>
            </h1>
            <div className="max-w-3xl">
              <p className="text-xl md:text-2xl text-foreground font-light leading-relaxed mb-6">
                Patriotic Nigerians Network (PNN) is a non-profit organization dedicated to a single, transformative truth: Nigeria's greatest asset is not only in its soil, but its people.
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed mb-6">
                For too long, a gap has existed between the millions of resilient Nigerians building the nation at home and the millions of successful Nigerians excelling in the Diaspora. PNN was born to close that gap. We are the bridge that converts "Brain Drain" into "Brain Circulation."
              </p>
              <p className="text-lg text-muted-foreground font-light leading-relaxed">
                We are a community of patriots united across borders to promote Shared Prosperity and Good Governance through bridging the gap between Nigerians at home and Nigerians in the Diaspora for National development.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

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
          <div className="grid grid-cols-3 gap-8">
            {[
              { number: "1", label: "UNIFIED MISSION" },
              { number: "∞", label: "IMPACT POTENTIAL" },
              { number: "100%", label: "COMMITMENT TO NIGERIA" }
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