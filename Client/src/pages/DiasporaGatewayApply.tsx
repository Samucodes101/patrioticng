import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import DiasporaForm from "@/components/DiasporaForm";

const DiasporaGatewayApply = () => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main className="pt-32 pb-20">
      <DiasporaForm />
    </main>
    <Footer />
  </div>
);

export default DiasporaGatewayApply;
