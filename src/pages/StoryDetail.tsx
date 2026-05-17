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
        <div className="flex items-center justify-center h-screen">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-muted-foreground tracking-widest uppercase">Loading story…</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (error || !story) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex flex-col items-center justify-center h-screen gap-4">
          <p className="text-red-500 mb-2">{error || "Story not found"}</p>
          <Button onClick={() => navigate("/impact-stories")}>Back to Stories</Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="pt-28 pb-24">

        {/* ── Hero image — full-bleed with overlay ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-full aspect-[21/9] overflow-hidden"
        >
          <img
            src={story.thumbnail}
            alt={story.title}
            className="w-full h-full object-cover scale-105"
            style={{ filter: "brightness(0.78)" }}
          />
          {/* Gradient vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </motion.div>

        {/* ── Content column ── */}
        <div className="container mx-auto max-w-5xl px-6">

          {/* Back button */}
          <motion.button
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => navigate("/impact-stories")}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mt-10 mb-10 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Back to Stories
          </motion.button>

          {/* Category tag */}
          {story.type && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
            >
              <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1 rounded-full border border-primary/40 text-primary bg-primary/5 mb-6">
                {story.type === "video" ? "Video Story" : "Written Story"}
              </span>
            </motion.div>
          )}

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold leading-tight tracking-tight mb-6"
            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
          >
            {story.title}
          </motion.h1>

          {/* Divider line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="origin-left h-[2px] w-16 bg-primary rounded-full mb-6"
          />

          {/* Meta row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-10 pb-10 border-b border-border"
          >
            {story.type === "video" ? (
              <>
                {story.duration && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5 text-primary" /> {story.duration}
                  </span>
                )}
                {story.location && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" /> {story.location}
                  </span>
                )}
              </>
            ) : (
              <>
                {story.readTime && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <BookOpen className="w-3.5 h-3.5 text-primary" /> {story.readTime}
                  </span>
                )}
                {story.author && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <User className="w-3.5 h-3.5 text-primary" /> {story.author}
                  </span>
                )}
                {story.date && (
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5 text-primary" /> {story.date}
                  </span>
                )}
              </>
            )}
          </motion.div>

          {/* Body content */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            {story.type === "video" ? (
              <div className="space-y-8">
                {story.youtubeId && (
                  <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl ring-1 ring-border">
                    <iframe
                      src={`https://www.youtube.com/embed/${story.youtubeId}`}
                      title={story.title}
                      className="w-full h-full"
                      allowFullScreen
                    />
                  </div>
                )}
                <div className="space-y-5">
                  {(story.description || "").split(/\n+/).filter(Boolean).map((para: string, i: number) => (
                    <p
                      key={i}
                      className="text-base md:text-lg leading-[1.9] text-foreground/80"
                      style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* First paragraph as pull-quote, rest as body */}
                {(() => {
                  const paras = (story.excerpt || "").split(/\n+/).filter(Boolean);
                  const [first, ...rest] = paras;
                  return (
                    <>
                      {first && (
                        <blockquote className="relative pl-6 border-l-4 border-primary py-1">
                          <p
                            className="text-lg md:text-xl leading-relaxed font-medium text-foreground/70 italic"
                            style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                          >
                            {first}
                          </p>
                        </blockquote>
                      )}
                      {rest.length > 0 && (
                        <div className="space-y-5 mt-6">
                          {rest.map((para: string, i: number) => (
                            <p
                              key={i}
                              className="text-base md:text-lg leading-[1.9] text-foreground/80"
                              style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}
                            >
                              {para}
                            </p>
                          ))}
                        </div>
                      )}
                    </>
                  );
                })()}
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