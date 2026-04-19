import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Play,
  Clock,
  MapPin,
  ArrowRight,
  Calendar,
  User,
  BookOpen,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const content = [
  {
    type: "video",
    title: "Rebuilding Lagos: A City in Transformation",
    category: "Documentary Episodes",
    thumbnail: "/advocacy1.jpg",
    duration: "24:15",
    location: "Lagos, Nigeria",
    description:
      "An in-depth look at the infrastructure projects reshaping Africa's largest city.",
    featured: true,
  },
  {
    type: "article",
    title: "Why Diaspora Investment is the Next Frontier",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    readTime: "6 min read",
    author: "Ngozi Adeyemi",
    date: "Apr 12, 2025",
    excerpt:
      "As remittances hit record highs, a new class of diaspora-led ventures is reshaping Nigeria's economic landscape.",
    featured: true,
  },
  {
    type: "video",
    title: "From London to Lagos: Diaspora Returns",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    duration: "18:30",
    location: "Lagos & London",
    description:
      "Following professionals who chose to bring their expertise back home.",
    featured: false,
  },
  {
    type: "article",
    title: "Student Loans: Opening Doors to a Generation",
    category: "Education",
    thumbnail: "/advocacy1.jpg",
    readTime: "4 min read",
    author: "Emeka Okafor",
    date: "Mar 28, 2025",
    excerpt:
      "How Nigeria's student loan program is changing life trajectories across universities.",
    featured: false,
  },
  {
    type: "video",
    title: "The Mortgage Revolution",
    category: "Diaspora",
    thumbnail: "/advocacy1.jpg",
    duration: "15:20",
    location: "Multiple Cities",
    description:
      "Diaspora Nigerians accessing homeownership through new mortgage schemes.",
    featured: false,
  },
  {
    type: "article",
    title: "How Infrastructure Changes Economies",
    category: "Infrastructure",
    thumbnail: "/advocacy1.jpg",
    readTime: "7 min read",
    author: "Chidi Nwosu",
    date: "Feb 14, 2025",
    excerpt:
      "Road, rail and bridge projects across Nigeria are unlocking market access and driving GDP growth.",
    featured: false,
  },
  {
    type: "video",
    title: "Farmers of the Future",
    category: "Short Stories",
    thumbnail: "/advocacy1.jpg",
    duration: "8:10",
    location: "Benue, Nigeria",
    description:
      "Young agricultural innovators using technology to transform farming.",
    featured: false,
  },
  {
    type: "article",
    title: "Civic Tech and the Democracy Dividend",
    category: "Education",
    thumbnail: "/advocacy1.jpg",
    readTime: "5 min read",
    author: "Adaeze Ihejirika",
    date: "Jan 30, 2025",
    excerpt:
      "A new wave of civic technology platforms is making government more accountable to Nigerians.",
    featured: false,
  },
  {
    type: "video",
    title: "Bridge Builders: Connecting Communities",
    category: "Infrastructure",
    thumbnail: "/advocacy1.jpg",
    duration: "20:00",
    location: "Niger Delta",
    description:
      "Infrastructure projects connecting isolated communities to markets and services.",
    featured: false,
  },
];

const latestArticles = content.filter((c) => c.type === "article").slice(0, 3);

const tabs = [
  "All",
  "Videos",
  "Articles",
  "Documentary Episodes",
  "Diaspora",
  "Education",
  "Infrastructure",
];

// ─────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────

const VideoCard = ({ item, index = 0, large = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.55, delay: index * 0.09 }}
    className="group cursor-pointer flex flex-col"
  >
    <div
      className={`relative rounded-2xl overflow-hidden mb-4 ${
        large ? "aspect-video" : "aspect-[16/10]"
      }`}
    >
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300 shadow-lg">
          <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
        </div>
      </div>
      {/* Duration badge */}
      <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded-md text-xs text-white/90 backdrop-blur-sm">
        {item.duration}
      </div>
      {/* Category badge */}
      <div className="absolute top-3 left-3">
        <span className="text-[10px] font-semibold tracking-wider uppercase bg-primary/80 text-primary-foreground px-2 py-1 rounded-md backdrop-blur-sm">
          {item.category}
        </span>
      </div>
    </div>
    <div className="flex-1 flex flex-col">
      <h3
        className={`font-display font-semibold mb-2 group-hover:text-primary transition-colors leading-snug ${
          large ? "text-xl md:text-2xl" : "text-base md:text-lg"
        }`}
      >
        {item.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-3 flex-1">
        {item.description}
      </p>
      <div className="flex items-center gap-4 text-muted-foreground/60 text-xs">
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {item.duration}
        </span>
        <span className="flex items-center gap-1">
          <MapPin className="w-3 h-3" />
          {item.location}
        </span>
      </div>
    </div>
  </motion.div>
);

const ArticleCard = ({ item, index = 0, large = false }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.55, delay: index * 0.09 }}
    className="group cursor-pointer card-premium flex flex-col overflow-hidden"
  >
    {/* Cover image */}
    <div
      className={`relative rounded-xl overflow-hidden mb-4 ${
        large ? "aspect-[16/9]" : "aspect-[16/10]"
      } -mx-6 -mt-6`}
    >
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute top-3 left-3">
        <span className="text-[10px] font-semibold tracking-wider uppercase bg-accent/80 text-accent-foreground px-2 py-1 rounded-md backdrop-blur-sm">
          {item.category}
        </span>
      </div>
    </div>

    <div className="flex-1 flex flex-col pt-1">
      {/* Meta row */}
      <div className="flex items-center gap-3 text-xs text-muted-foreground/70 mb-3">
        <span className="flex items-center gap-1">
          <BookOpen className="w-3 h-3" />
          {item.readTime}
        </span>
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {item.date}
        </span>
      </div>

      <h3
        className={`font-display font-semibold mb-2 group-hover:text-accent transition-colors leading-snug ${
          large ? "text-xl md:text-2xl" : "text-base md:text-lg"
        }`}
      >
        {item.title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
        {item.excerpt}
      </p>

      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 text-xs text-muted-foreground/60">
          <User className="w-3 h-3" />
          {item.author}
        </span>
        <span className="flex items-center gap-1 text-xs text-accent font-medium group-hover:gap-2 transition-all duration-200">
          Read <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </div>
  </motion.div>
);

// ─────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────
const ImpactStories = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeTab, setActiveTab] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredVideo = content.find((c) => c.type === "video" && c.featured);
  const featuredArticle = content.find(
    (c) => c.type === "article" && c.featured
  );

  const filtered = content.filter((item) => {
    if (activeTab === "All") return true;
    if (activeTab === "Videos") return item.type === "video";
    if (activeTab === "Articles") return item.type === "article";
    return item.category === activeTab;
  });

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* ── HERO ── */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Subtle animated grid background */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <svg
            className="absolute inset-0 w-full h-full opacity-[0.03]"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern
                id="grid"
                width="48"
                height="48"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 48 0 L 0 0 0 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
          <div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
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

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 1.1 }}
              className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-3"
            >
              Explore stories that reflect the real experiences of Nigerians
              across sectors. Watch. Learn. Share.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 1, delay: 1.4 }}
              className="text-sm text-muted-foreground/60 italic mb-8"
            >
              Real stories. Real progress. Real voices.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.6 }}
              className="flex flex-col sm:flex-row gap-3"
            >
              <Button
                className="btn-primary px-8 h-12 rounded-xl font-medium group"
                onClick={() => setActiveTab("Videos")}
              >
                <Play className="w-4 h-4 mr-2" />
                Watch Stories
              </Button>
              <Button
                variant="outline"
                className="btn-outline-gold px-8 h-12 rounded-xl font-medium group"
                onClick={() => setActiveTab("Articles")}
              >
                <BookOpen className="w-4 h-4 mr-2" />
                Read Articles
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED CONTENT — 2-column split ── */}
      <section className="py-16 px-6 bg-section-dark">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="mb-10">
            <h2 className="text-3xl font-display font-semibold">
              Featured{" "}
              <span className="text-gradient-gold">This Week</span>
            </h2>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* LEFT: Featured Video */}
            {featuredVideo && (
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65 }}
                className="group cursor-pointer"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-video mb-5">
                  <img
                    src={featuredVideo.thumbnail}
                    alt={featuredVideo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex flex-col justify-end p-6">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                      <div className="w-16 h-16 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
                        <Play className="w-7 h-7 text-primary-foreground ml-0.5" />
                      </div>
                    </div>
                    <span className="text-primary text-xs font-semibold tracking-wider uppercase mb-1">
                      {featuredVideo.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-display font-semibold text-white mb-2">
                      {featuredVideo.title}
                    </h3>
                    <p className="text-white/70 text-sm mb-3">
                      {featuredVideo.description}
                    </p>
                    <div className="flex items-center gap-4 text-white/50 text-xs">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {featuredVideo.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {featuredVideo.location}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* RIGHT: Featured Article */}
            {featuredArticle && (
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.1 }}
                className="group cursor-pointer card-premium flex flex-col overflow-hidden"
              >
                <div className="relative rounded-xl overflow-hidden aspect-[16/9] -mx-6 -mt-6 mb-5">
                  <img
                    src={featuredArticle.thumbnail}
                    alt={featuredArticle.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="text-[10px] font-semibold tracking-wider uppercase bg-accent/80 text-accent-foreground px-2 py-1 rounded-md backdrop-blur-sm">
                      {featuredArticle.category}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs text-muted-foreground/70 mb-3">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3 h-3" />
                    {featuredArticle.readTime}
                  </span>
                  <span className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {featuredArticle.author}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {featuredArticle.date}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-display font-semibold mb-3 group-hover:text-accent transition-colors leading-snug">
                  {featuredArticle.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
                  {featuredArticle.excerpt}
                </p>

                <Button className="btn-primary px-6 h-11 rounded-xl font-medium group w-fit">
                  Read Article
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── CONTENT SWITCHER TABS + MIXED GRID ── */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="mb-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
              <h2 className="text-3xl font-display font-semibold">
                All{" "}
                <span className="text-gradient-green">Stories</span>
              </h2>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                    activeTab === tab
                      ? "bg-primary text-primary-foreground border-primary"
                      : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/30"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Mixed content grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((item, index) =>
                item.type === "video" ? (
                  <div key={item.title} className="flex flex-col">
                    <VideoCard item={item} index={index} />
                  </div>
                ) : (
                  <div key={item.title} className="flex flex-col">
                    <ArticleCard item={item} index={index} />
                  </div>
                )
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── LATEST ARTICLES SECTION ── */}
      <section className="py-20 px-6 bg-section-dark">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection className="mb-10">
            <div className="flex items-end justify-between">
              <div>
                <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-2 block">
                  Editorial
                </span>
                <h2 className="text-3xl font-display font-semibold">
                  Latest{" "}
                  <span className="text-gradient-gold">Insights</span>
                </h2>
              </div>
              <button
                onClick={() => setActiveTab("Articles")}
                className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                View all articles <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {latestArticles.map((item, index) => (
              <ArticleCard key={item.title} item={item} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-background to-primary/5 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto max-w-2xl relative z-10">
          <AnimatedSection className="text-center">
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">
              Newsletter
            </span>
            <h2 className="text-4xl md:text-5xl font-display mb-4">
              Stay{" "}
              <span className="text-gradient-gold">Updated</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
              Get stories, reports and insights delivered weekly — straight to
              your inbox.
            </p>

            {subscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-6"
              >
                <p className="text-accent font-semibold text-lg mb-1">
                  You're in. Welcome!
                </p>
                <p className="text-muted-foreground text-sm">
                  Your first story lands in your inbox soon.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 h-12 px-4 rounded-xl bg-muted border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-accent/40 transition"
                />
                <Button
                  type="submit"
                  className="btn-primary h-12 px-6 rounded-xl font-medium flex-shrink-0"
                >
                  Subscribe
                </Button>
              </form>
            )}

            <p className="text-muted-foreground/40 text-xs mt-4">
              No spam. Unsubscribe any time.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ImpactStories;