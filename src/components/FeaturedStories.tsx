import { motion } from "framer-motion";
import { Play } from "lucide-react";
import AnimatedSection from "./AnimatedSection";
import { Link } from "react-router-dom";

const FeaturedStories = () => {
  const stories = [
    {
      title: "Rebuilding Communities",
      category: "Infrastructure",
      thumbnail: "/advocacy1.jpg",
      duration: "12:34",
    },
    {
      title: "Voices from the Diaspora",
      category: "Diaspora Engagement",
      thumbnail: "/advocacy1.jpg",
      duration: "8:22",
    },
    {
      title: "Education for All",
      category: "Student Loan Program",
      thumbnail: "/advocacy1.jpg",
      duration: "15:10",
    },
  ];

  return (
    <section className="py-28 bg-section-dark relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Featured Stories
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-4">
              Real People. Real Impact.
              <span className="text-gradient-gold block">Real Nigeria.</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-xl overflow-hidden aspect-video mb-4">
                <img
                  src={story.thumbnail}
                  alt={story.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                    <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded text-xs text-white/90 font-medium">
                  {story.duration}
                </div>
              </div>
              <span className="text-primary text-xs font-semibold tracking-wider uppercase">
                {story.category}
              </span>
              <h3 className="text-lg font-display font-semibold mt-1 group-hover:text-primary transition-colors">
                {story.title}
              </h3>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            to="/impact-stories"
            className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all duration-300 text-sm"
          >
            Watch. Learn. Share. →
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedStories;
