import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Clock, MapPin, Calendar, User, BookOpen, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import AnimatedSection from "@/components/AnimatedSection";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const VideoCard = ({ item, large = false }) => {
  // Build YouTube URL if youtubeId exists
  const youtubeUrl = item.youtubeId 
    ? `https://www.youtube.com/watch?v=${item.youtubeId}`
    : null;

  const handlePlayClick = (e) => {
    e.stopPropagation();
    if (youtubeUrl) {
      window.open(youtubeUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="group cursor-pointer flex flex-col">
      <div 
        className={`relative rounded-2xl overflow-hidden mb-4 ${large ? "aspect-video" : "aspect-[16/10]"}`}
        onClick={handlePlayClick}
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-primary/80 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 group-hover:bg-primary transition-all duration-300">
            <Play className="w-6 h-6 text-white ml-0.5" />
          </div>
        </div>
        {item.duration && (
          <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 rounded-md text-xs text-white/90">
            {item.duration}
          </div>
        )}
        <div className="absolute top-3 left-3">
          <span className="text-[10px] font-semibold uppercase bg-primary/80 text-white px-2 py-1 rounded-md">
            {item.category}
          </span>
        </div>
      </div>
      <h3 className={`font-display font-semibold mb-2 group-hover:text-primary transition-colors ${large ? "text-xl md:text-2xl" : "text-base md:text-lg"}`}>
        {item.title}
      </h3>
      {item.description && <p className="text-muted-foreground text-sm mb-3">{item.description}</p>}
      {item.location && (
        <div className="flex items-center gap-4 text-muted-foreground/60 text-xs">
          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{item.duration}</span>
          <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{item.location}</span>
        </div>
      )}
    </div>
  );
};

const ArticleCard = ({ item }) => {
  const truncatedExcerpt = item.excerpt && item.excerpt.length > 120 
    ? item.excerpt.substring(0, 120) + "..." 
    : item.excerpt;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group cursor-pointer card-premium flex flex-col overflow-hidden"
    >
      <div className="relative rounded-xl overflow-hidden aspect-[16/10] -mx-6 -mt-6">
        <img 
          src={item.thumbnail} 
          alt={item.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
        />
        <div className="absolute top-3 left-3">
          <span className="text-[10px] font-semibold uppercase bg-accent/80 text-white px-2 py-1 rounded-md">
            {item.category}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 text-xs text-muted-foreground/70 mb-3 pt-4">
        {item.readTime && (
          <span className="flex items-center gap-1">
            <BookOpen className="w-3 h-3" />
            {item.readTime}
          </span>
        )}
        {item.date && (
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {item.date}
          </span>
        )}
      </div>
      <h3 className="font-display font-semibold mb-2 group-hover:text-accent transition-colors text-lg">
        {item.title}
      </h3>
      {truncatedExcerpt && (
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {truncatedExcerpt}
        </p>
      )}
      {item.author && (
        <div className="flex items-center justify-between mt-auto">
          <span className="flex items-center gap-1 text-xs text-muted-foreground/60">
            <User className="w-3 h-3" />
            {item.author}
          </span>
          <Link 
            to={`/story/${item.id}`}
            className="flex items-center gap-1 text-xs text-accent font-medium hover:gap-2 transition-all"
          >
            Read More <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </motion.div>
  );
};

const ImpactStories = () => {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("All");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const tabs = ["All", "Videos", "Articles", "Documentary Episodes", "Diaspora", "Education", "Infrastructure"];

  useEffect(() => {
    loadStories();
  }, [activeTab]);

  const loadStories = async () => {
    setLoading(true);
    try {
      let url = `${API_URL}/stories?limit=50`;
      if (activeTab === "Videos") url += "&type=video";
      else if (activeTab === "Articles") url += "&type=article";
      else if (activeTab !== "All") url += `&category=${encodeURIComponent(activeTab)}`;
      
      const res = await fetch(url);
      const data = await res.json();
      if (data.success) setStories(data.data || []);
      else console.error("Failed to load stories", data.message);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/newsletter/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) setSubscribed(true);
    } catch (err) {
      console.error(err);
    }
  };

  const featuredVideo = stories.find(s => s.type === "video" && s.featured);
  const featuredArticle = stories.find(s => s.type === "article" && s.featured);
  const latestArticles = stories.filter(s => s.type === "article").slice(0, 3);
  const filtered = stories.filter(item => {
    if (activeTab === "All") return true;
    if (activeTab === "Videos") return item.type === "video";
    if (activeTab === "Articles") return item.type === "article";
    return item.category === activeTab;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">Impact Stories</span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-6">
              <span className="block">Stories That</span>
              <span className="text-gradient-green block">Reflect Reality</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
              Explore stories that reflect the real experiences of Nigerians across sectors.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      {(featuredVideo || featuredArticle) && (
        <section className="py-16 px-6 bg-section-dark">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection className="mb-10">
              <h2 className="text-3xl font-display font-semibold">Featured <span className="text-gradient-gold">This Week</span></h2>
            </AnimatedSection>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredVideo && <VideoCard item={featuredVideo} large />}
              {featuredArticle && <ArticleCard item={featuredArticle} />}
            </div>
          </div>
        </section>
      )}

      {/* Tabs and grid */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 ${
                  activeTab === tab ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-20">Loading stories...</div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div key={activeTab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((item, idx) => (
                  item.type === "video" ? <VideoCard key={item.id} item={item} /> : <ArticleCard key={item.id} item={item} />
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* Latest Articles Section */}
      {latestArticles.length > 0 && (
        <section className="py-20 px-6 bg-section-dark">
          <div className="container mx-auto max-w-6xl">
            <AnimatedSection className="mb-10">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-2 block">Editorial</span>
                  <h2 className="text-3xl font-display font-semibold">Latest <span className="text-gradient-gold">Insights</span></h2>
                </div>
                <button onClick={() => setActiveTab("Articles")} className="hidden md:flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                  View all articles <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </AnimatedSection>
            <div className="grid md:grid-cols-3 gap-6">
              {latestArticles.map((item) => <ArticleCard key={item.id} item={item} />)}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-2xl text-center">
          <AnimatedSection>
            <span className="text-accent text-sm font-semibold tracking-wider uppercase mb-4 block">Newsletter</span>
            <h2 className="text-4xl md:text-5xl font-display mb-4">Stay <span className="text-gradient-gold">Updated</span></h2>
            <p className="text-muted-foreground text-lg mb-10">Get stories, reports and insights delivered weekly.</p>
            {subscribed ? (
              <div><p className="text-accent font-semibold text-lg">You're in. Welcome!</p></div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required className="flex-1 h-12 px-4 rounded-xl bg-muted border border-border" />
                <Button type="submit" className="btn-primary h-12 px-6 rounded-xl">Subscribe</Button>
              </form>
            )}
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ImpactStories;