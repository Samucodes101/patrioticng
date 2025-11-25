import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import ThreeBackground from "./ThreeBackground";
import { Link } from "react-router-dom";

const Hero = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img src="src/assets/advocacy1.png" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/45"></div>
      </div>
      
      <ThreeBackground />
      
      {/* Minimal grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:64px_64px]"></div>

      {/* Content */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 2, ease: "easeOut" }}
        className="relative z-10 container mx-auto px-4 py-32"
      >
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="mb-8"
          >
            <span className="text-accent font-medium tracking-wider text-sm">
              ADVOCACY • TRUTH • PROGRESS
            </span>
          </motion.div>

          <h1 className="text-gray-200 text-[12vw] md:text-[10vw] lg:text-[9rem] font-display leading-none mb-6">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 0.6 }}
              className="block"
            >
              BRIDGING
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 1.1 }}
              className="block text-primary"
            >
              BORDERS
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 1.6 }}
              className="block"
            >
              BUILDING
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1.5, delay: 2.1 }}
              className="block text-accent"
            >
              NIGERIA
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, delay: 2.6 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 font-light"
          >
            Linking Nigerians at home with the Diaspora to promote Shared Prosperity and Good Governance for national development.
          </motion.p>

          {/* [IMAGE PLACEHOLDER: Full-width hero image showing modern Nigerian infrastructure, cityscape, or progress - should be 1920x800px, high quality] */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.5, delay: 3.1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/about">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-white px-12 h-14 text-base font-medium group border-0"
              >
                EXPLORE OUR WORK
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/blog">
              <Button
                size="lg"
                variant="outline"
                className="px-12 h-14 text-base font-medium border-2 border-foreground hover:bg-foreground hover:text-background"
              >
                READ INSIGHTS
              </Button>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Decorative element */}
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-4 border-b-4 border-accent"></div>
      <div className="absolute top-0 right-0 w-32 h-32 border-r-4 border-t-4 border-primary"></div>
    </section>
  );
};

export default Hero;