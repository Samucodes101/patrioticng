import { useState, useEffect, memo } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  slug: string;
}

const BlogHero = memo(() => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
          Knowledge Hub
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display leading-[0.95] mb-8">
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
            className="block"
          >
            Insights That
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="text-gradient-green block"
          >
            Inform &
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.2, delay: 1.1 }}
            className="text-gradient-gold block"
          >
            Inspire
          </motion.span>
        </h1>
        <p className="text-lg text-muted-foreground font-light max-w-lg">
          Clear, concise, and credible insights into Nigeria's evolving landscape.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="flex justify-center"
      >
        <div className="relative">
          <img src="/blogPnnn.png" alt="Blog" className="w-72 h-auto relative z-10" />
          <div className="absolute -inset-8 bg-primary/10 rounded-3xl blur-2xl -z-0" />
        </div>
      </motion.div>
    </div>
  );
});
BlogHero.displayName = "BlogHero";

const BlogContent = ({ posts, loading }: { posts: BlogPost[]; loading: boolean }) => {
  if (loading) {
    return (
      <div className="text-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto" />
        <p className="mt-4 text-muted-foreground text-sm">Loading posts...</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No posts available yet. Check back soon!</p>
      </div>
    );
  }

  return (
    <>
      {/* Featured Post */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-16"
      >
        <Link to={`/blog/${posts[0].id}`} className="group block">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-300 bg-card">
            <div className="aspect-[16/10] bg-gradient-to-br from-primary/15 to-accent/10 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <p className="text-muted-foreground text-sm">{posts[0].image}</p>
              </div>
            </div>
            <div className="p-8 lg:p-10 flex flex-col justify-center">
              <span className="text-accent font-medium text-xs tracking-wider uppercase">
                {posts[0].category}
              </span>
              <h2 className="text-2xl lg:text-3xl font-display mt-3 mb-4 group-hover:text-primary transition-colors leading-tight">
                {posts[0].title}
              </h2>
              <p className="text-muted-foreground text-sm font-light mb-5 line-clamp-3">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center gap-5 text-xs text-muted-foreground mb-5">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {posts[0].date}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {posts[0].readTime}
                </div>
              </div>
              <div className="flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                Read More <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(1).map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link to={`/blog/${post.id}`} className="group block h-full">
              <div className="border border-border rounded-xl overflow-hidden hover:border-primary/30 transition-all duration-300 h-full bg-card group-hover:shadow-lg group-hover:shadow-primary/5">
                <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/5 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl mb-1">📄</div>
                    <p className="text-muted-foreground text-xs">{post.image}</p>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-accent font-medium text-xs tracking-wider uppercase">
                    {post.category}
                  </span>
                  <h3 className="text-lg font-display font-semibold mt-2 mb-3 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm font-light mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {post.readTime}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-primary text-sm font-medium group-hover:gap-3 transition-all">
                    Read More <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </>
  );
};

const Blog = () => {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const API_URL = "https://patrioticng.org/backend";

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch(`${API_URL}/api/posts`);
      if (response.ok) {
        const data = await response.json();
        if (data.success) {
          setPosts(data.data);
          setLoading(false);
          return;
        }
      }
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
    setPosts([
      { id: 1, title: "Bridging the Gap: From Brain Drain to Brain Circulation", excerpt: "How PNN is transforming the narrative by connecting Nigerians at home with those in the Diaspora.", date: "March 15, 2024", readTime: "8 min read", category: "Community", image: "community", slug: "bridging-the-gap" },
      { id: 2, title: "Infrastructure Development: The Untold Story", excerpt: "A comprehensive look at Nigeria's infrastructure projects transforming transportation and connectivity.", date: "March 12, 2024", readTime: "10 min read", category: "Infrastructure", image: "infrastructure", slug: "infrastructure-development" },
      { id: 3, title: "Agricultural Renaissance in Nigeria", excerpt: "Young farmers are revolutionizing agriculture with technology and innovation across the nation.", date: "March 8, 2024", readTime: "6 min read", category: "Agriculture", image: "agriculture", slug: "agricultural-renaissance" },
      { id: 4, title: "Renewable Energy: Powering the Future", excerpt: "Nigeria's push towards sustainable energy solutions and the impact on communities.", date: "March 5, 2024", readTime: "7 min read", category: "Energy", image: "renewable", slug: "renewable-energy" },
      { id: 5, title: "Education Transformation Initiatives", excerpt: "How innovative education programs are bridging gaps and creating opportunities nationwide.", date: "March 1, 2024", readTime: "9 min read", category: "Education", image: "education", slug: "education-transformation" },
      { id: 6, title: "Healthcare Innovations Saving Lives", excerpt: "Nigerian healthcare startups making quality healthcare accessible to millions.", date: "February 28, 2024", readTime: "8 min read", category: "Healthcare", image: "healthcare", slug: "healthcare-innovations" },
    ]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-6xl">
          <BlogHero />
          <BlogContent posts={posts} loading={loading} />
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Blog;
