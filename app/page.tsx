import Header from "../components/Header";
import Hero from "../components/Hero";
import AboutSection from "../components/AboutSection";
import ServicesGrid from "../components/ServicesGrid";
import HowItWorks from "../components/HowItWorks";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import WhatsAppFloatingButton from "../components/WhatsAppFloatingButton";

export default function Home() {
  return (
    <main className="min-h-screen relative bg-astral-bgPrimary text-astral-textLight selection:bg-astral-gold/30 selection:text-astral-goldLight">
      {/* Fixed Sticky Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Sobre la Maestra */}
      <AboutSection />

      {/* Servicios Grid */}
      <ServicesGrid />

      {/* Cómo Funciona */}
      <HowItWorks />

      {/* Contacto & FAQs */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloatingButton />
    </main>
  );
}
