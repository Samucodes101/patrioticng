import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Statistics from "@/components/Statistics";
import FocusAreas from "@/components/FocusAreas";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Statistics />
      <FocusAreas />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
