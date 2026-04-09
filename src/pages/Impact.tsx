import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Play, ArrowRight, Clock, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import AnimatedSection from "@/components/AnimatedSection";

const categories = ["All", "Diaspora", "Governance", "Innovation", "Infrastructure", "Agriculture"];

const videoStories = [
  {
    title: "From London to Lagos: A Diaspora Doctor's Return",
    description: "Dr. Amina Yusuf left a thriving NHS career to build a chain of affordable clinics across Northern Nigeria. Her story captures the power of diaspora brain circulation.",
    duration: "12:34",
    category: "Diaspora",
    thumbnail: "diaspora-doctor",
    featured: true,
  },
  {
    title: "The Abuja–Kaduna Rail: Connecting Lives",
    description: "How Nigeria's modern rail system is transforming commuter lives, enabling new economic corridors, and reshaping urban-rural dynamics.",
    duration: "8:22",
    category: "Infrastructure",
    thumbnail: "rail-system",
  },
  {
    title: "Tech Hubs Rising: Nigeria's Silicon Savannah",
    description: "Inside the co-working spaces and incubators producing Africa's next generation of tech founders and innovators.",
    duration: "15:07",
    category: "Innovation",
    thumbnail: "tech-hubs",
  },
];

const storyCards = [
  {
    title: "Student Loan Program Reaches 100,000 Beneficiaries",
    excerpt: "Nigeria's student loan initiative has now enabled over 100,000 students from low-income families to access tertiary education, marking a pivotal milestone in educational equity.",
    category: "Governance",
    location: "Nationwide",
    impact: "100,000+ Students",
    image: "education-impact",
  },
  {
    title: "Diaspora Mortgage Scheme Unlocks Homeownership",
    excerpt: "A new mortgage framework allows Nigerians abroad to purchase property back home with transparent, regulated processes — bridging trust gaps that held many back for decades.",
    category: "Diaspora",
    location: "Lagos, Abuja",
    impact: "5,000+ Homes",
    image: "mortgage-scheme",
  },
  {
    title: "Agritech Revolution in the Middle Belt",
    excerpt: "Young farmers are combining drone technology with traditional knowledge to boost yields by 300%, transforming subsistence farming into profitable enterprise.",
    category: "Agriculture",
    location: "Benue, Nasarawa",
    impact: "2,000+ Farmers",
    image: "agritech",
  },
  {
    title: "Clean Energy Powers Remote Communities",
    excerpt: "Solar micro-grids are bringing reliable electricity to communities that the national grid hasn't reached, powering schools, clinics, and small businesses.",
    category: "Innovation",
    location: "Niger, Kebbi",
    impact: "50+ Communities",
    image: "clean-energy",
  },
  {
    title: "Youth Civic Engagement Platform Launch",
    excerpt: "A digital platform connecting young Nigerians with governance processes, enabling them to track constituency projects and hold representatives accountable.",
    category: "Governance",
    location: "Nationwide",
    impact: "25,000+ Users",
    image: "civic-engagement",
  },
  {
    title: "Cultural Exchange: Bridging Two Worlds",
    excerpt: "PNN's cultural exchange program has facilitated hundreds of mentorship pairings between diaspora professionals and Nigerian youth seeking career guidance.",
    category: "Diaspora",
    location: "Global",
    impact: "500+ Mentorships",
    image: "cultural-exchange",
  },
];

const Impact = () => {
  const [heroRef, heroInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div
            ref={heroRef}
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              Impact Stories
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-8">
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.3 }}
                className="block"
              >
                Stories That
              </motion.span>
              <motion.span
                initial={{ opacity: 0, y: 30 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.2, delay: 0.7 }}
                className="text-gradient-green block"
              >
                Move Nations
              </motion.span>
            </h1>
            <p className="text-lg text-muted-foreground font-light leading-relaxed max-w-xl">
              Real stories of Nigerians creating change — at home and across the diaspora. 
              Documentary-driven narratives that go beyond headlines to capture genuine impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-6 pb-8">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat, index) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className={`px-5 py-2 rounded-full text-sm font-medium border transition-all duration-300 ${
                  index === 0
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-transparent text-muted-foreground border-border hover:border-primary/30 hover:text-foreground"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Documentary */}
      <section className="px-6 pb-20">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-display mb-2">
                Featured <span className="text-gradient-gold">Documentary</span>
              </h2>
              <p className="text-muted-foreground">In-depth video narratives capturing Nigeria's transformation</p>
            </div>
          </AnimatedSection>

          {/* Main Featured Video */}
          {videoStories.filter(v => v.featured).map((video, index) => (
            <motion.div
              key={video.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div className="grid lg:grid-cols-5 gap-0 border border-border rounded-2xl overflow-hidden bg-card group cursor-pointer hover:border-primary/30 transition-all duration-300">
                <div className="lg:col-span-3 aspect-video bg-gradient-to-br from-primary/15 via-card to-accent/10 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  <div className="relative z-10 text-center">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/30"
                    >
                      <Play className="w-8 h-8 text-primary-foreground ml-1" />
                    </motion.div>
                    <p className="text-muted-foreground text-sm">[Documentary placeholder – {video.thumbnail}]</p>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black/70 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {video.duration}
                  </div>
                </div>
                <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col justify-center">
                  <span className="text-accent text-xs font-semibold tracking-wider uppercase mb-3">{video.category}</span>
                  <h3 className="text-2xl lg:text-3xl font-display leading-tight mb-4 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {video.description}
                  </p>
                  <Button className="btn-primary w-fit px-6 rounded-xl font-medium group/btn">
                    <Play className="w-4 h-4 mr-2" />
                    Watch Documentary
                    <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Video Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {videoStories.filter(v => !v.featured).map((video, index) => (
              <motion.div
                key={video.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-all duration-300">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center relative">
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors" />
                    <div className="relative z-10 text-center">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-14 h-14 rounded-full bg-primary/80 flex items-center justify-center mx-auto mb-2"
                      >
                        <Play className="w-6 h-6 text-primary-foreground ml-0.5" />
                      </motion.div>
                      <p className="text-muted-foreground text-xs">[Video – {video.thumbnail}]</p>
                    </div>
                    <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {video.duration}
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-accent text-xs font-semibold tracking-wider uppercase">{video.category}</span>
                    <h3 className="text-lg font-display font-semibold mt-2 mb-2 group-hover:text-primary transition-colors leading-tight">
                      {video.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{video.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Cards */}
      <section className="px-6 py-24 bg-card/30">
        <div className="container mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
                On the Ground
              </span>
              <h2 className="text-4xl md:text-5xl font-display mb-4">
                Impact in
                <span className="text-gradient-green"> Action</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Verified stories of progress — from policy reforms reaching real people to grassroots innovations transforming communities.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storyCards.map((story, index) => (
              <motion.div
                key={story.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group"
              >
                <div className="h-full border border-border rounded-xl overflow-hidden bg-card hover:border-primary/30 transition-all duration-400 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
                  {/* Image placeholder */}
                  <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center relative">
                    <p className="text-muted-foreground text-xs">[Image – {story.image}]</p>
                    <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                      {story.category}
                    </span>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-display font-semibold mb-3 group-hover:text-primary transition-colors leading-tight">
                      {story.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 line-clamp-3">
                      {story.excerpt}
                    </p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {story.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        {story.impact}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                      Read Full Story <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
        <div className="container mx-auto max-w-3xl relative z-10 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-display mb-6">
              Have a Story
              <span className="text-gradient-gold block">Worth Telling?</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              We're always looking for stories of impact, resilience, and innovation from Nigerians at home and in the diaspora.
            </p>
            <Link to="/contact">
              <Button className="btn-primary px-10 h-14 text-base rounded-xl font-medium group">
                Share Your Story
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Impact;
