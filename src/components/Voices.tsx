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
    badge: "Literature",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Wole_Soyinka_2014.jpg/440px-Wole_Soyinka_2014.jpg",
    quote: "The man dies in all who keep silent in the face of tyranny. Nigeria's story is not yet told — it is being written by each generation that refuses to be silenced."
  },
  {
    name: "Ngozi Okonjo-Iweala",
    title: "Director-General, World Trade Organization",
    badge: "Global Leadership",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Ngozi_Okonjo-Iweala_%282021%29.jpg/440px-Ngozi_Okonjo-Iweala_%282021%29.jpg",
    quote: "Africa is open for business, and Nigeria leads that charge. When we invest in our people and our institutions, there is no ceiling to what this continent can achieve."
  },
  {
    name: "Chimamanda Ngozi Adichie",
    title: "Author & Cultural Voice",
    badge: "Literature & Culture",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Chimamanda_Ngozi_Adichie_2015.jpg/440px-Chimamanda_Ngozi_Adichie_2015.jpg",
    quote: "The single story creates stereotypes. Our stories matter — and Nigeria has a thousand stories, each one worthy of being told with pride and nuance."
  },
  {
    name: "Philip Emeagwali",
    title: "Computer Scientist & Pioneer",
    badge: "Science & Tech",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Philip_Emeagwali_2006.jpg/440px-Philip_Emeagwali_2006.jpg",
    quote: "The Internet exists today partly because of contributions made by a Nigerian. Our engineers and scientists carry the capacity to reshape the digital world."
  },
  {
    name: "Aliko Dangote",
    title: "Africa's Foremost Industrialist",
    badge: "Industry",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Aliko_Dangote_%28cropped%29.jpg/440px-Aliko_Dangote_%28cropped%29.jpg",
    quote: "Africa has the resources and the people. What we need is the will to industrialize — to stop exporting raw materials and start exporting finished products."
  },
  {
    name: "Fela Kuti",
    title: "Afrobeat Pioneer & Activist",
    badge: "Music & Justice",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Fela_Kuti_1977.jpg/440px-Fela_Kuti_1977.jpg",
    quote: "Music is the weapon of the future. I used my music to fight — because art is not decoration, it is the most powerful mirror a society can hold up to itself."
  }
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
      <span className="text-primary text-xs font-semibold tracking-widest uppercase mb-4 block">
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

  <div className="max-w-3xl mx-auto">
    <div className="relative overflow-hidden rounded-2xl">
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={current}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.45, ease: "easeInOut" }}
          className="relative flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-12 card-premium p-8 md:p-12 overflow-hidden"
        >
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          {/* Avatar */}
          <div className="flex-shrink-0 relative">
            <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden ring-2 ring-primary/30 ring-offset-4 ring-offset-background">
              <img
                src={icons[current].image}
                alt={icons[current].name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = "none";
                  const parent = target.parentElement;
                  if (parent) {
                    parent.style.background = "linear-gradient(135deg, var(--primary) 0%, #22c55e44 100%)";
                    parent.innerHTML = `<span class="flex items-center justify-center w-full h-full text-4xl font-bold text-white">${icons[current].name[0]}</span>`;
                  }
                }}
              />
            </div>
            {/* Domain badge */}
            <span className="absolute -bottom-1 -right-2 bg-primary text-black text-[10px] font-bold tracking-wide uppercase px-2.5 py-1 rounded-full whitespace-nowrap shadow-md">
              {icons[current].badge}
            </span>
          </div>

          {/* Quote & Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="text-7xl leading-none text-primary/20 font-serif select-none mb-2">"</div>
            <p className="text-base md:text-lg text-foreground/90 leading-relaxed italic mb-6 -mt-4">
              {icons[current].quote}
            </p>
            <div className="border-t border-border/40 pt-4">
              <div className="font-display font-bold text-sm text-foreground">{icons[current].name}</div>
              <div className="text-xs text-primary mt-1">{icons[current].title}</div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>

    {/* Navigation */}
    <div className="flex items-center justify-center gap-6 mt-8">
      <button
        onClick={prev}
        className="w-9 h-9 flex items-center justify-center rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-primary"
        aria-label="Previous"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      <div className="flex gap-2 items-center">
        {icons.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1);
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
        className="w-9 h-9 flex items-center justify-center rounded-full border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all text-muted-foreground hover:text-primary"
        aria-label="Next"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  </div>
</div>
    </section>
  );
};

export default Voices;