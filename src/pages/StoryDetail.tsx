import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, BookOpen, Clock, MapPin } from "lucide-react";
import { motion } from "framer-motion";

const API_URL = import.meta.env.VITE_API_URL || "https://patrioticng.org/backend";

const StoryDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [story, setStory] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStory = async () => {
      try {
        const res = await fetch(`${API_URL}/stories/${id}`);
        const data = await res.json();
        if (data.success && data.data) {
          setStory(data.data);
        } else {
          setError("Story not found");
        }
      } catch (err) {
        setError("Failed to load story");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchStory();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center h-screen">Loading...</div>
        <Footer />
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex flex-col items-center justify-center h-screen">
          <p className="text-red-500 mb-4">{error || "Story not found"}</p>
          <Button onClick={() => navigate("/impact-stories")}>Back to Stories</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <article className="pt-32 pb-20 px-6">
        <div className="container mx-auto max-w-4xl">
          {/* Back button */}
          <button 
            onClick={() => navigate("/impact-stories")}
            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Stories
          </button>

          {/* Hero image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl overflow-hidden mb-8 aspect-video"
          >
            <img src={story.thumbnail} alt={story.title} className="w-full h-full object-cover" />
          </motion.div>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-display leading-tight mb-6"
          >
            {story.title}
          </motion.h1>

          {/* Meta info */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-6 mb-8 pb-8 border-b border-border"
          >
            {story.type === "video" ? (
              <>
                {story.duration && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" /> {story.duration}
                  </span>
                )}
                {story.location && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4" /> {story.location}
                  </span>
                )}
              </>
            ) : (
              <>
                {story.readTime && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <BookOpen className="w-4 h-4" /> {story.readTime}
                  </span>
                )}
                {story.author && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="w-4 h-4" /> {story.author}
                  </span>
                )}
                {story.date && (
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" /> {story.date}
                  </span>
                )}
              </>
            )}
          </motion.div>

          {/* Content */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg dark:prose-invert max-w-none"
          >
            {story.type === "video" ? (
              <>
                {story.youtubeId && (
                  <div className="aspect-video mb-8">
                    <iframe
                      src={`https://www.youtube.com/embed/${story.youtubeId}`}
                      title={story.title}
                      className="w-full h-full rounded-xl"
                      allowFullScreen
                    />
                  </div>
                )}
                <p className="text-lg leading-relaxed">{story.description}</p>
              </>
            ) : (
              <div className="space-y-6">
                <p className="text-xl leading-relaxed font-medium text-primary/80">
                  {story.excerpt}
                </p>
          
              </div>
            )}
          </motion.div>
        </div>
      </article>

      <Footer />
    </div>
  );
};

export default StoryDetail;