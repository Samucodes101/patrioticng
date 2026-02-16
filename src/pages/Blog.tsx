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

// Memoized Hero Component - will not re-render when posts change
const BlogHero = memo(() => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="grid lg:grid-cols-2 gap-x-52 items-center mb-12">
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
          className="block"
        >
          INSIGHTS
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 0.7 }}
          className="text-primary inline-block mr-4"
        >
          &
        </motion.span>
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1.5, delay: 1.1 }}
          className="inline-block"
        >
          STORIES
        </motion.span>
      </h1>
      <p className="text-xl text-muted-foreground font-light max-w-2xl mb-16">
        Research-driven analysis and compelling stories about Nigeria's development journey.
      </p>
    </motion.div>
                <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
<img 
  src="/blogPnnn.png" 
  alt="Contact us" 
  className="w-96 h-auto lg:mb-24 lg:ml-28" 
/>
            </motion.div>
            </div>
  );
});

BlogHero.displayName = 'BlogHero';

// Separate component for blog content
const BlogContent = ({ posts, loading }: { posts: BlogPost[], loading: boolean }) => {
  if (loading) {
    return (
      <div className="text-center py-20 mt-56">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        <p className="mt-4 text-muted-foreground">Loading posts...</p>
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
        className="mb-20"
      >
        <Link to={`/blog/${posts[0].id}`} className="group block">
          <div className="grid lg:grid-cols-2 gap-8 items-center border-2 border-foreground overflow-hidden hover:border-primary transition-colors duration-300">
            <div className="aspect-[16/10] bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl mb-2">📱</div>
                <p className="text-muted-foreground">{posts[0].image}</p>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <span className="text-accent font-medium text-sm tracking-wider">
                {posts[0].category}
              </span>
              <h2 className="text-4xl lg:text-5xl font-display mt-4 mb-6 group-hover:text-primary transition-colors">
                {posts[0].title}
              </h2>
              <p className="text-muted-foreground font-light mb-6">
                {posts[0].excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {posts[0].date}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {posts[0].readTime}
                </div>
              </div>
              <div className="flex items-center gap-2 text-primary font-medium group-hover:gap-4 transition-all">
                READ MORE
                <ArrowRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(1).map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <Link to={`/blog/${post.id}`} className="group block">
              <div className="border-2 border-border hover:border-primary transition-all duration-300 overflow-hidden h-full">
                <div className="aspect-[16/10] bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl mb-1">📄</div>
                    <p className="text-muted-foreground text-sm">{post.image}</p>
                  </div>
                </div>
                <div className="p-6">
                  <span className="text-accent font-medium text-xs tracking-wider">
                    {post.category}
                  </span>
                  <h3 className="text-2xl font-display mt-3 mb-4 group-hover:text-primary transition-colors line-clamp-2">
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
                    READ MORE
                    <ArrowRight className="w-4 h-4" />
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
        }
      }
    } catch (error) {
      console.error('Error fetching posts:', error);
      // Fallback to demo posts
      setPosts([
        {
          id: 1,
          title: "BRIDGING THE GAP: FROM BRAIN DRAIN TO BRAIN CIRCULATION",
          excerpt: "How Patriotic Nigerian Network is transforming the narrative by connecting Nigerians at home with those in the Diaspora to build shared prosperity and drive national development.",
          date: "March 15, 2024",
          readTime: "8 min read",
          category: "COMMUNITY",
          image: "tech-hub",
          slug: "bridging-the-gap-brain-circulation"
        },
        {
          id: 2,
          title: "INFRASTRUCTURE DEVELOPMENT: THE UNTOLD STORY",
          excerpt: "A comprehensive look at Nigeria's infrastructure projects transforming transportation and connectivity.",
          date: "March 12, 2024",
          readTime: "10 min read",
          category: "INFRASTRUCTURE",
          image: "infrastructure",
          slug: "infrastructure-development"
        },
        {
          id: 3,
          title: "AGRICULTURAL RENAISSANCE IN NIGERIA",
          excerpt: "Young farmers are revolutionizing agriculture with technology and innovation across the nation.",
          date: "March 8, 2024",
          readTime: "6 min read",
          category: "AGRICULTURE",
          image: "agriculture",
          slug: "agricultural-renaissance"
        },
        {
          id: 4,
          title: "RENEWABLE ENERGY: POWERING THE FUTURE",
          excerpt: "Nigeria's push towards sustainable energy solutions and the impact on communities.",
          date: "March 5, 2024",
          readTime: "7 min read",
          category: "ENERGY",
          image: "renewable",
          slug: "renewable-energy"
        },
        {
          id: 5,
          title: "EDUCATION TRANSFORMATION INITIATIVES",
          excerpt: "How innovative education programs are bridging gaps and creating opportunities nationwide.",
          date: "March 1, 2024",
          readTime: "9 min read",
          category: "EDUCATION",
          image: "education",
          slug: "education-transformation"
        },
        {
          id: 6,
          title: "HEALTHCARE INNOVATIONS SAVING LIVES",
          excerpt: "Nigerian healthcare startups and initiatives making quality healthcare accessible to millions.",
          date: "February 28, 2024",
          readTime: "8 min read",
          category: "HEALTHCARE",
          image: "healthcare",
          slug: "healthcare-innovations"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto ">
          {/* Hero section - memoized to prevent re-renders */}
          <BlogHero />

          {/* Blog content - will update when posts change */}
          <BlogContent posts={posts} loading={loading} />
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;