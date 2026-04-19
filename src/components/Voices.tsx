import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const Voices = () => {
  // const testimonials = [
  //   {
  //     quote: "PNN gave me a platform to share the innovations happening in my community that no one was reporting on.",
  //     name: "Aisha Bello",
  //     role: "Community Leader, Kano",
  //   },
  //   {
  //     quote: "As a diaspora Nigerian, I finally feel connected to the real progress happening at home.",
  //     name: "Chukwuemeka Obi",
  //     role: "Tech Professional, London",
  //   },
  //   {
  //     quote: "The documentary on our student loan program changed the conversation about education funding.",
  //     name: "Dr. Funke Adeyemi",
  //     role: "Education Advocate, Lagos",
  //   },
  // ];

  const icons = [
    {
      name: "Wole Soyinka",
      title: "Nobel Laureate in Literature",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Wole_Soyinka_2014.jpg/800px-Wole_Soyinka_2014.jpg",
      quote: "The man dies in all who keep silent in the face of tyranny.",
    },
    {
      name: "Chimamanda Ngozi Adichie",
      title: "Author & Cultural Icon",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Chimamanda_Ngozi_Adichie_2015.jpg/800px-Chimamanda_Ngozi_Adichie_2015.jpg",
      quote: "The single story creates stereotypes, and the problem with stereotypes is not that they are untrue, but that they are incomplete.",
    },
    {
      name: "Fela Kuti",
      title: "Afrobeat Legend & Activist",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Fela_Kuti_1977.jpg/800px-Fela_Kuti_1977.jpg",
      quote: "Music is the weapon of the future.",
    },
    {
      name: "Ngozi Okonjo-Iweala",
      title: "WTO Director-General",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Ngozi_Okonjo-Iweala_at_WEF_2013.jpg/800px-Ngozi_Okonjo-Iweala_at_WEF_2013.jpg",
      quote: "Africa's time is now. We must seize it with both hands.",
    },
    {
      name: "Philip Emeagwali",
      title: "Computing Pioneer",
      image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Philip_Emeagwali.jpg/800px-Philip_Emeagwali.jpg",
      quote: "I was trying to solve a real-world problem — not win a prize. The prize found me.",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const next = useCallback(() => {
    setDirection("right");
    setCurrent((prev) => (prev + 1) % icons.length);
  }, [icons.length]);

  const prev = useCallback(() => {
    setDirection("left");
    setCurrent((prev) => (prev - 1 + icons.length) % icons.length);
  }, [icons.length]);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  const variants = {
    enter: (dir: "left" | "right") => ({
      x: dir === "right" ? 80 : -80,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: "left" | "right") => ({
      x: dir === "right" ? -80 : 80,
      opacity: 0,
    }),
  };

  const icon = icons[current];

  return (
    <section className="py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/30 via-background to-card/30" />

      <div className="container mx-auto px-6 relative z-10">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-4 block">
              {/* Testimonials */}
            </span>
            <h2 className="text-4xl md:text-6xl font-display mb-4">
              Voices of
              <span className="text-gradient-green block">Nigerians</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Across communities, industries, and continents, Nigerians are building, adapting, and thriving.
            </p>
          </div>
        </AnimatedSection>

        {/* Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="relative overflow-hidden rounded-2xl">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex flex-col md:flex-row items-center gap-8 md:gap-12 card-premium p-8 md:p-12"
              >
                {/* Image */}
                <div className="flex-shrink-0">
                  <div className="relative w-40 h-40 md:w-56 md:h-56 rounded-full overflow-hidden ring-4 ring-primary/30 shadow-lg shadow-primary/10">
                    <img
                      src={icon.image}
                      alt={icon.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to a gradient avatar if image fails
                        const target = e.currentTarget;
                        target.style.display = "none";
                        const parent = target.parentElement;
                        if (parent) {
                          parent.style.background =
                            "linear-gradient(135deg, var(--primary) 0%, #22c55e44 100%)";
                          parent.innerHTML = `<span class="flex items-center justify-center w-full h-full text-5xl font-bold text-white">${icon.name[0]}</span>`;
                        }
                      }}
                    />
                    {/* Overlay shimmer ring */}
                    <div className="absolute inset-0 rounded-full ring-2 ring-inset ring-white/10" />
                  </div>
                </div>

                {/* Quote & Info */}
                <div className="flex-1 text-center md:text-left">
                  {/* Big decorative quote mark */}
                  <div className="text-7xl leading-none text-primary/20 font-serif select-none mb-2">"</div>
                  <p className="text-lg md:text-xl text-foreground/90 leading-relaxed italic mb-6 -mt-4">
                    {icon.quote}
                  </p>
                  <div className="border-t border-border/50 pt-4">
                    <div className="font-display font-bold text-base text-foreground">{icon.name}</div>
                    <div className="text-sm text-primary mt-1">{icon.title}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={prev}
              className="p-2 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-primary"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {icons.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setDirection(i > current ? "right" : "left");
                    setCurrent(i);
                  }}
                  className={`transition-all rounded-full ${
                    i === current
                      ? "w-6 h-2 bg-primary"
                      : "w-2 h-2 bg-border hover:bg-primary/40"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-2 rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-primary"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Voices;