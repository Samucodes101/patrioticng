import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Clock } from "lucide-react";

const Blog = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  // Placeholder blog posts
  const posts = [
    {
      id: 1,
      title: "NIGERIA'S TECH ECOSYSTEM: A SILENT REVOLUTION",
      excerpt: "How Nigeria became Africa's leading tech hub, attracting billions in investment and creating thousands of jobs.",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "TECHNOLOGY",
      image: "tech-hub" // [IMAGE PLACEHOLDER: Lagos tech hub/startup scene - 800x500px]
    },
    {
      id: 2,
      title: "INFRASTRUCTURE DEVELOPMENT: THE UNTOLD STORY",
      excerpt: "A comprehensive look at Nigeria's infrastructure projects transforming transportation and connectivity.",
      date: "March 12, 2024",
      readTime: "10 min read",
      category: "INFRASTRUCTURE",
      image: "infrastructure" // [IMAGE PLACEHOLDER: Modern Nigerian infrastructure/roads - 800x500px]
    },
    {
      id: 3,
      title: "AGRICULTURAL RENAISSANCE IN NIGERIA",
      excerpt: "Young farmers are revolutionizing agriculture with technology and innovation across the nation.",
      date: "March 8, 2024",
      readTime: "6 min read",
      category: "AGRICULTURE",
      image: "agriculture" // [IMAGE PLACEHOLDER: Modern farming in Nigeria - 800x500px]
    },
    {
      id: 4,
      title: "RENEWABLE ENERGY: POWERING THE FUTURE",
      excerpt: "Nigeria's push towards sustainable energy solutions and the impact on communities.",
      date: "March 5, 2024",
      readTime: "7 min read",
      category: "ENERGY",
      image: "renewable" // [IMAGE PLACEHOLDER: Solar panels/renewable energy - 800x500px]
    },
    {
      id: 5,
      title: "EDUCATION TRANSFORMATION INITIATIVES",
      excerpt: "How innovative education programs are bridging gaps and creating opportunities nationwide.",
      date: "March 1, 2024",
      readTime: "9 min read",
      category: "EDUCATION",
      image: "education" // [IMAGE PLACEHOLDER: Students/modern classroom - 800x500px]
    },
    {
      id: 6,
      title: "HEALTHCARE INNOVATIONS SAVING LIVES",
      excerpt: "Nigerian healthcare startups and initiatives making quality healthcare accessible to millions.",
      date: "February 28, 2024",
      readTime: "8 min read",
      category: "HEALTHCARE",
      image: "healthcare" // [IMAGE PLACEHOLDER: Healthcare/medical technology - 800x500px]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <section className="pt-32 pb-20 px-4">
        <img src="src/assets." alt="" />
        <div className="container mx-auto max-w-7xl">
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
                className="text-primary inline-block"
              >
                &{" "}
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
                <div className="aspect-[16/10] bg-muted">
                  {/* [IMAGE PLACEHOLDER: Featured article image - large format 1000x625px] */}
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    Featured Image: {posts[0].image}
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
                  <div className="border-2 border-border hover:border-primary transition-all duration-300 overflow-hidden">
                    <div className="aspect-[16/10] bg-muted">
                      {/* [IMAGE PLACEHOLDER: Blog post thumbnail - 600x375px] */}
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground text-sm">
                        {post.image}
                      </div>
                    </div>
                    <div className="p-6">
                      <span className="text-accent font-medium text-xs tracking-wider">
                        {post.category}
                      </span>
                      <h3 className="text-2xl font-display mt-3 mb-4 group-hover:text-primary transition-colors">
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
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
