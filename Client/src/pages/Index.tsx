import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedStories from "@/components/FeaturedStories";
import Statistics from "@/components/Statistics";
import FocusAreas from "@/components/FocusAreas";
import NigeriaInFocus from "@/components/NigeriaInFocus";
import Voices from "@/components/Voices";
import Approach from "@/components/Approach";
import JoinCTA from "@/components/JoinCTA";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <About />
      <FeaturedStories />
      <NigeriaInFocus />
      <Voices />
      <Statistics />
      <FocusAreas />
      <Approach />
      <JoinCTA />
      <Newsletter />
      <Footer />
    </div>
  );
};

export default Index;
