import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import NotFound from "./pages/NotFound";
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollToTop from "./components/ScrollToTop";
import ImpactStories from "./pages/ImpactStories";
import DiasporaGateway from "./pages/DiasporaGateway";
import DiasporaGatewayApply from "./pages/DiasporaGatewayApply";
import AdminImpactStories from "./pages/AdminImpactStories";
import StoryDetail from "./pages/StoryDetail";


const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<BlogPost />} />
          <Route path="/impact-stories" element={<ImpactStories />} />
          <Route path="/diaspora-gateway" element={<DiasporaGateway />} />
          <Route path="/diaspora-gateway/apply" element={<DiasporaGatewayApply />} />
          <Route path="/admin/impact-stories" element={<AdminImpactStories />} />
          <Route path="/story/:id" element={<StoryDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <WhatsAppButton />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
