import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, Clock, MapPin, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

const categories = ["All", "Documentary Episodes", "Short Stories", "Diaspora", "Education", "Infrastructure"];

const stories = [
  {
    title: "Rebuilding Lagos: A City in Transformation",
    category: "Documentary Episodes",
    thumbnail: "/advocacy1.jpg",
    duration: "24:15",
    location: "Lagos, Nigeria",
    description: "An in-depth look at the infrastructure projects reshaping Africa's largest city.",
    featured: true,
  },
  {
    title: "From London to Lagos: Diaspora Returns",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    duration: "18:30",
    location: "Lagos & London",
    description: "Following professionals who chose to bring their expertise back home.",
    featured: true,
  },
  {
    title: "Student Loans: Opening Doors",
    category: "Education",
    thumbnail: "/advocacy1.jpg",
    duration: "12:45",
    location: "Abuja, Nigeria",
    description: "How the student loan program is changing lives across Nigerian universities.",
    featured: false,
  },
  {
    title: "The Mortgage Revolution",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    duration: "15:20",
    location: "Multiple Cities",
    description: "Diaspora Nigerians accessing homeownership opportunities through new mortgage schemes.",
    featured: false,
  },
  {
    title: "Farmers of the Future",
    category: "Short Stories",
    thumbnail: "/advocacy1.jpg",
    duration: "8:10",
    location: "Benue, Nigeria",
    description: "Young agricultural innovators using technology to transform farming.",
    featured: false,
  },
  {
    title: "Bridge Builders: Connecting Communities",
    category: "Infrastructure",
    thumbnail: "/advocacy1.jpg",
    duration: "20:00",
    location: "Niger Delta",
    description: "Infrastructure projects connecting previously isolated communities to markets and services.",
    featured: false,
  },
];

const ImpactStories = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? stories
    : stories.filter((s) => s.category === activeCategory);

  const featuredStories = stories.filter((s) => s.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Impact Stories
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-6">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="block"
              >
                Stories That
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="text-gradient-green block"
              >
                Reflect Reality
              </motion.span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Explore stories that reflect the real experiences of Nigerians across sectors. Watch. Learn. Share.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Documentary */}
      <section className="py-16 px-6 bg-section-dark">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="mb-12">
            <h2 className="text-3xl font-display font-semibold">
              Featured <span className="text-gradient-gold">Documentaries</span>
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {featuredStories.map((story, index) => (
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
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                        <Play className="w-7 h-7 text-primary-foreground ml-0.5" />
                      </div>
                    </div>
                    <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-1">
                      {story.category}
                    </span>
                    <h3 className="text-xl font-display font-semibold text-white mb-2">
                      {story.title}
                    </h3>
                    <p className="text-white/70 text-sm">{story.description}</p>
                    <div className="flex items-center gap-4 mt-3 text-white/50 text-xs">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{story.duration}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{story.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Stories Grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="mb-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <h2 className="text-3xl font-display font-semibold">
                All <span className="text-gradient-green">Stories</span>
              </h2>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <Button
                    key={cat}
                    variant={activeCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(cat)}
                    className={`rounded-full text-xs ${
                      activeCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "border-border text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((story, index) => (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="card-premium group cursor-pointer overflow-hidden"
              >
                <div className="relative aspect-video rounded-lg overflow-hidden mb-4 -mx-6 -mt-6">
                  <img
                    src={story.thumbnail}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-primary/80 flex items-center justify-center">
                      <Play className="w-5 h-5 text-primary-foreground ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white/90">
                    {story.duration}
                  </div>
                </div>
                <span className="text-primary text-xs font-semibold tracking-wider uppercase">
                  {story.category}
                </span>
                <h3 className="text-lg font-display font-semibold mt-1 mb-2 group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {story.description}
                </p>
                <div className="flex items-center gap-3 text-muted-foreground/60 text-xs">
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{story.location}</span>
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

export default ImpactStories;
