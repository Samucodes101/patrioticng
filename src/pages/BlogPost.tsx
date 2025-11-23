import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useParams, Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft } from "lucide-react";

const BlogPost = () => {
  const { id } = useParams();

  // Blog posts data (same as in Blog.tsx)
  const posts = [
    {
      id: 1,
      title: "NIGERIA'S TECH ECOSYSTEM: A SILENT REVOLUTION",
      excerpt: "How Nigeria became Africa's leading tech hub, attracting billions in investment and creating thousands of jobs.",
      date: "March 15, 2024",
      readTime: "8 min read",
      category: "TECHNOLOGY",
      content: `
        <p>Nigeria's technology sector has undergone a remarkable transformation over the past decade, emerging as a powerhouse of innovation and entrepreneurship in Africa. This silent revolution has positioned the country as a leading tech hub, attracting billions of dollars in investment and creating thousands of high-quality jobs for young Nigerians.</p>

        <h2>The Rise of Tech Hubs</h2>
        <p>Lagos, Nigeria's commercial capital, has become synonymous with tech innovation. Areas like Yaba have earned the nickname "Yabacon Valley," a play on Silicon Valley, due to the concentration of tech startups and innovation centers. These hubs have become breeding grounds for the next generation of tech entrepreneurs.</p>

        <h2>Investment Boom</h2>
        <p>Nigerian tech startups raised over $2 billion in venture capital funding in 2023 alone, with fintech leading the charge. Companies like Flutterwave, Paystack, and Interswitch have become unicorns, proving that Nigerian innovation can compete on the global stage.</p>

        <h2>Job Creation</h2>
        <p>The tech sector has created over 200,000 direct jobs and countless indirect employment opportunities. Software developers, product designers, and digital marketers are now among the most sought-after professionals in the country.</p>

        <h2>Looking Ahead</h2>
        <p>As infrastructure improves and more young Nigerians gain access to technology education, the future looks bright for Nigeria's tech ecosystem. The country is well-positioned to become Africa's leading digital economy.</p>
      `
    },
    {
      id: 2,
      title: "INFRASTRUCTURE DEVELOPMENT: THE UNTOLD STORY",
      excerpt: "A comprehensive look at Nigeria's infrastructure projects transforming transportation and connectivity.",
      date: "March 12, 2024",
      readTime: "10 min read",
      category: "INFRASTRUCTURE",
      content: `
        <p>Nigeria's infrastructure landscape is undergoing a significant transformation through ambitious projects aimed at improving transportation networks, power generation, and digital connectivity across the nation.</p>

        <h2>Transportation Revolution</h2>
        <p>Major road projects are connecting previously isolated regions, while the Lagos-Ibadan railway and other rail initiatives are modernizing public transportation. These investments are reducing travel times and transportation costs for businesses and individuals alike.</p>

        <h2>Power Sector Reforms</h2>
        <p>Investments in power generation and distribution are gradually addressing Nigeria's electricity challenges. New power plants and transmission infrastructure are coming online, supporting industrial growth and improving quality of life.</p>

        <h2>Digital Infrastructure</h2>
        <p>The expansion of broadband internet access is connecting millions of Nigerians to the digital economy. This connectivity is enabling e-commerce, remote work, and access to online education and healthcare services.</p>

        <h2>Impact on Economic Growth</h2>
        <p>These infrastructure improvements are creating a foundation for sustainable economic growth, attracting investment, and improving Nigeria's competitiveness in global markets.</p>
      `
    },
    {
      id: 3,
      title: "AGRICULTURAL RENAISSANCE IN NIGERIA",
      excerpt: "Young farmers are revolutionizing agriculture with technology and innovation across the nation.",
      date: "March 8, 2024",
      readTime: "6 min read",
      category: "AGRICULTURE",
      content: `
        <p>Nigeria's agricultural sector is experiencing a renaissance as young, tech-savvy farmers bring innovation and modern practices to an industry that has long been the backbone of the nation's economy.</p>

        <h2>Technology in Farming</h2>
        <p>From precision agriculture using drones and sensors to digital platforms connecting farmers with markets, technology is transforming how Nigerians grow and sell their produce. These innovations are increasing yields and reducing post-harvest losses.</p>

        <h2>Youth Engagement</h2>
        <p>A new generation of educated young Nigerians is seeing agriculture not as a last resort, but as a lucrative and respectable career path. Agripreneurs are building successful businesses across the value chain.</p>

        <h2>Value Addition</h2>
        <p>Nigerian farmers are moving beyond raw agricultural production to processing and packaging, creating more value and jobs within the country. This shift is reducing import dependence and generating foreign exchange.</p>

        <h2>Future Prospects</h2>
        <p>With continued investment in agricultural technology and infrastructure, Nigeria has the potential to feed itself and become a major food exporter in Africa and beyond.</p>
      `
    },
    {
      id: 4,
      title: "RENEWABLE ENERGY: POWERING THE FUTURE",
      excerpt: "Nigeria's push towards sustainable energy solutions and the impact on communities.",
      date: "March 5, 2024",
      readTime: "7 min read",
      category: "ENERGY",
      content: `
        <p>Nigeria is increasingly turning to renewable energy sources to address its power challenges and contribute to global climate goals. Solar, wind, and hydroelectric projects are bringing clean energy to communities across the nation.</p>

        <h2>Solar Revolution</h2>
        <p>With abundant sunshine year-round, Nigeria is ideal for solar energy. Mini-grids and solar home systems are providing electricity to rural communities that were previously off-grid, transforming lives and enabling economic activity.</p>

        <h2>Community Impact</h2>
        <p>Renewable energy projects are creating local jobs, reducing energy costs, and improving healthcare and education delivery in underserved areas. Schools can now operate computers, and clinics can refrigerate vaccines.</p>

        <h2>Investment Opportunities</h2>
        <p>The renewable energy sector is attracting significant domestic and foreign investment, with both large-scale projects and distributed energy solutions showing strong growth potential.</p>

        <h2>Environmental Benefits</h2>
        <p>By embracing renewable energy, Nigeria is reducing its carbon footprint while building a more resilient and sustainable energy infrastructure for future generations.</p>
      `
    },
    {
      id: 5,
      title: "EDUCATION TRANSFORMATION INITIATIVES",
      excerpt: "How innovative education programs are bridging gaps and creating opportunities nationwide.",
      date: "March 1, 2024",
      readTime: "9 min read",
      category: "EDUCATION",
      content: `
        <p>Nigeria's education sector is undergoing transformation through innovative programs aimed at improving access, quality, and relevance of education for all Nigerians.</p>

        <h2>Technology in Education</h2>
        <p>E-learning platforms and digital classrooms are expanding access to quality education, especially in rural areas. Students can now access world-class educational content regardless of their location.</p>

        <h2>Skills Training</h2>
        <p>New vocational and technical training programs are equipping young Nigerians with practical skills needed in the modern economy, from software development to renewable energy installation.</p>

        <h2>Private Sector Partnership</h2>
        <p>Collaborations between government, private companies, and NGOs are bringing resources and expertise to improve educational infrastructure and teacher training.</p>

        <h2>Outcomes</h2>
        <p>These initiatives are producing graduates better prepared for the workforce, reducing unemployment, and building a more skilled and competitive Nigerian workforce.</p>
      `
    },
    {
      id: 6,
      title: "HEALTHCARE INNOVATIONS SAVING LIVES",
      excerpt: "Nigerian healthcare startups and initiatives making quality healthcare accessible to millions.",
      date: "February 28, 2024",
      readTime: "8 min read",
      category: "HEALTHCARE",
      content: `
        <p>Nigeria's healthcare sector is being transformed by innovative solutions that are making quality healthcare more accessible and affordable for millions of Nigerians.</p>

        <h2>Telemedicine Revolution</h2>
        <p>Digital health platforms are connecting patients in remote areas with qualified doctors, reducing the need for long-distance travel and making specialist consultations accessible to more people.</p>

        <h2>Health Tech Startups</h2>
        <p>Nigerian health tech companies are developing solutions for appointment booking, medication delivery, health records management, and health insurance, streamlining healthcare delivery.</p>

        <h2>Community Health Workers</h2>
        <p>Programs training and equipping community health workers with mobile technology are extending primary healthcare services to underserved communities, improving maternal and child health outcomes.</p>

        <h2>Investment in Healthcare</h2>
        <p>Increased investment in healthcare infrastructure, training, and technology is building a more robust healthcare system capable of meeting the needs of Nigeria's growing population.</p>
      `
    }
  ];

  const post = posts.find(p => p.id === parseInt(id || "1"));

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 pt-32 pb-20">
          <h1 className="text-4xl font-display">Post not found</h1>
          <Link to="/blog" className="text-primary hover:underline mt-4 inline-block">
            ← Back to Blog
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <article className="pt-32 pb-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>

            <span className="text-accent font-medium text-sm tracking-wider">
              {post.category}
            </span>

            <h1 className="text-5xl md:text-7xl font-display leading-tight mt-4 mb-8">
              {post.title}
            </h1>

            <div className="flex items-center gap-6 text-muted-foreground mb-12">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {post.readTime}
              </div>
            </div>

            <div className="aspect-[21/9] bg-muted mb-12 flex items-center justify-center text-muted-foreground">
              {/* [IMAGE PLACEHOLDER: Featured article image - 1200x514px] */}
              Featured Image
            </div>

            <div 
              className="prose prose-lg max-w-none prose-headings:font-display prose-headings:font-bold prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:mb-6"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-16 pt-8 border-t-2 border-border">
              <Link 
                to="/blog" 
                className="inline-flex items-center gap-2 text-primary hover:gap-4 transition-all font-medium"
              >
                <ArrowLeft className="w-5 h-5" />
                Back to all posts
              </Link>
            </div>
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default BlogPost;
