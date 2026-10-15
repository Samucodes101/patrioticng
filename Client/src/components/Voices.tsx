import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const people = [
  {
    name: "Wole Soyinka",
    title: "Nobel Laureate in Literature",
    badge: "Literature",
    image: "/icon1.jpeg",
    quote: "The man dies in all who keep silent in the face of tyranny. Nigeria's story is not yet told — it is being written by each generation that refuses to be silenced."
  },
  {
    name: "Ngozi Okonjo-Iweala",
    title: "Director-General, World Trade Organization",
    badge: "Global Leadership",
    image: "/icon2.webp",
    quote: "Africa is open for business, and Nigeria leads that charge. When we invest in our people and our institutions, there is no ceiling to what this continent can achieve."
  },
  {
    name: "Chimamanda Ngozi Adichie",
    title: "Author & Cultural Voice",
    badge: "Literature & Culture",
    image: "/icon3.jpg",
    quote: "The single story creates stereotypes. Our stories matter — and Nigeria has a thousand stories, each one worthy of being told with pride and nuance."
  },
  {
    name: "Philip Emeagwali",
    title: "Computer Scientist & Pioneer",
    badge: "Science & Tech",
    image: "/icon4.jpg",
    quote: "The Internet exists today partly because of contributions made by a Nigerian. Our engineers and scientists carry the capacity to reshape the digital world."
  },
  {
    name: "Aliko Dangote",
    title: "Africa's Foremost Industrialist",
    badge: "Industry",
    image: "/iconn5.jpg",
    quote: "Africa has the resources and the people. What we need is the will to industrialize — to stop exporting raw materials and start exporting finished products."
  },
  {
    name: "Fela Kuti",
    title: "Afrobeat Pioneer & Activist",
    badge: "Music & Justice",
    image: "/iconn6.jpg",
    quote: "Music is the weapon of the future. I used my music to fight — because art is not decoration, it is the most powerful mirror a society can hold up to itself."
  }
];

const Voices = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [animKey, setAnimKey] = useState(0);

  const go = useCallback(
    (dir: "left" | "right") => {
      setDirection(dir);
      setCurrent((prev) =>
        dir === "right"
          ? (prev + 1) % people.length
          : (prev - 1 + people.length) % people.length
      );
      setAnimKey((k) => k + 1);
    },
    []
  );

  const goTo = (idx: number) => {
    setDirection(idx > current ? "right" : "left");
    setCurrent(idx);
    setAnimKey((k) => k + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => go("right"), 5500);
    return () => clearInterval(interval);
  }, [go]);

  const person = people[current];

  return (
    <section className="py-24 px-6">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-10">
        <span className="text-xs font-semibold tracking-widest uppercase text-muted-foreground block mb-2">
          Notable Nigerians
        </span>
        <h2 className="text-4xl md:text-5xl font-display font-medium mb-3">
          Voices of Nigerians
        </h2>
        <p className="text-muted-foreground text-base max-w-xl">
          Across communities, industries, and continents — building, adapting,
          and thriving.
        </p>
      </div>

      {/* Card */}
      <div className="max-w-6xl mx-auto">
        <div
          className="flex rounded-xl overflow-hidden"
          style={{ background: "#111", minHeight: 340 }}
        >
          {/* Photo */}
          <div
            className="relative flex-shrink-0 overflow-hidden"
            style={{ width: 300 }}
          >
            <img
              key={person.image}
              src={person.image}
              alt={person.name}
              className="w-full h-full object-cover object-top"
              style={{ filter: "grayscale(100%) contrast(1.1)" }}
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            {/* Fade edge */}
            <div
              className="absolute inset-y-0 right-0 w-10"
              style={{
                background: "linear-gradient(to right, transparent, #111)",
              }}
            />
          </div>

          {/* Right: quote + nav */}
          <div className="flex-1 flex flex-col justify-between px-8 py-7">
            {/* Animated quote content */}
            <div
              key={animKey}
              style={{
                animation: `${
                  direction === "right" ? "slideInRight" : "slideInLeft"
                } 0.4s ease`,
              }}
            >
              <span
                style={{
                  fontSize: 52,
                  lineHeight: 1,
                  color: "#444",
                  fontFamily: "Georgia, serif",
                  display: "block",
                  marginBottom: -8,
                }}
              >
                "
              </span>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{
                  color: "#ddd",
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                }}
              >
                {person.quote}
              </p>
              <p
                style={{
                  color: "#aaa",
                  fontFamily: "Georgia, serif",
                  fontStyle: "italic",
                  fontSize: 13,
                }}
              >
                — {person.name} —
              </p>
              <p
                style={{
                  color: "#555",
                  fontSize: 11,
                  letterSpacing: "0.05em",
                  marginTop: 4,
                }}
              >
                {person.title}
              </p>
            </div>

            {/* Footer nav */}
            <div
              className="flex items-center justify-between mt-6 pt-4"
              style={{ borderTop: "0.5px solid #222" }}
            >
              <span
                style={{
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#444",
                }}
              >
                {person.badge}
              </span>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => go("left")}
                  aria-label="Previous"
                  className="flex items-center justify-center rounded-full transition-colors"
                  style={{
                    width: 28,
                    height: 28,
                    border: "0.5px solid #333",
                    background: "transparent",
                    color: "#666",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "#ccc";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#666";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "#666";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#333";
                  }}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>

                <div className="flex gap-1.5 items-center">
                  {people.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Slide ${i + 1}`}
                      style={{
                        height: 5,
                        width: i === current ? 18 : 5,
                        borderRadius: 999,
                        border: "none",
                        background: i === current ? "#888" : "#333",
                        cursor: "pointer",
                        padding: 0,
                        transition: "width 0.2s, background 0.2s",
                      }}
                    />
                  ))}
                </div>

                <button
                  onClick={() => go("right")}
                  aria-label="Next"
                  className="flex items-center justify-center rounded-full transition-colors"
                  style={{
                    width: 28,
                    height: 28,
                    border: "0.5px solid #333",
                    background: "transparent",
                    color: "#666",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "#ccc";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#666";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.color = "#666";
                    (e.currentTarget as HTMLButtonElement).style.borderColor =
                      "#333";
                  }}
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide animations */}
      <style>{`
        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-16px); }
          to   { opacity: 1; transform: translateX(0); }
        }
      `}</style>
    </section>
  );
};

export default Voices;