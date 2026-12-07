import Header from "./components/Header";
import Hero from "./components/Hero";
import AgencyIntro from "./components/AgencyIntro";
import Approach from "./components/Approach";
import Resources from "./components/Resources";
import Services from "./components/Services";
import Work from "./components/Work";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import CtaBanner from "./components/CtaBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import WhatsAppButton from "./components/WhatsAppButton";
import { aboutPageIntro } from "./data/content";

export default function App() {
  const isAboutPage = window.location.pathname === "/about.html";
  const isServicesPage = window.location.pathname === "/services.html";
  const isResourcesPage = window.location.pathname === "/resources.html";
  const isContactPage = window.location.pathname === "/contact.html";
  const isIndustriesPage = window.location.pathname === "/industries.html";

  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        {isAboutPage ? (
          <>
            <Hero />
            <AgencyIntro content={aboutPageIntro} />
            <Approach showAboutContent />
          </>
        ) : isServicesPage ? (
          <>
            <Hero />
            <Services showContentSections />
            <AgencyIntro />
          </>
        ) : isResourcesPage ? (
          <>
            <Hero />
            <Resources />
            <FAQ />
          </>
        ) : isContactPage ? (
          <>
            <Hero />
            <Contact />
          </>
        ) : isIndustriesPage ? (
          <>
            <Hero />
            <Work showIndustryDetails />
          </>
        ) : (
          <>
            <Hero />
            <Approach />
            <Services />
            <Work />
            <Process />
            <Testimonials />
            <FAQ />
            <CtaBanner />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
