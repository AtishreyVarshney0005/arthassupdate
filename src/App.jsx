import Header from "./components/Header";
import Hero from "./components/Hero";
import AgencyIntro from "./components/AgencyIntro";
import Approach from "./components/Approach";
import Resources from "./components/Resources";
import Services from "./components/Services";
import Work from "./components/Work";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import ClientTrust from "./components/ClientTrust";
import FAQ from "./components/FAQ";
import CtaBanner from "./components/CtaBanner";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollReveal from "./components/ScrollReveal";
import WhatsAppButton from "./components/WhatsAppButton";
import { aboutPageIntro } from "./data/content";
import { BlogArticle, BlogPage } from "./components/Blog";

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const isAboutPage = pathname === "/about" || pathname === "/about.html";
  const isServicesPage = pathname === "/services" || pathname === "/services.html";
  const isResourcesPage = pathname === "/resources" || pathname === "/resources.html";
  const isContactPage = pathname === "/contact" || pathname === "/contact.html";
  const isIndustriesPage = pathname === "/industries" || pathname === "/industries.html";
  const isClientsPage = pathname === "/clients" || pathname === "/clients.html";
  const isBlogPage = pathname === "/blog" || pathname === "/blog.html";
  const articleSlug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];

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
        ) : isClientsPage ? (
          <>
            <Hero />
            <ClientTrust />
          </>
        ) : isBlogPage ? (
          <BlogPage />
        ) : articleSlug ? (
          <BlogArticle slug={articleSlug} />
        ) : (
          <>
            <Hero />
            <Approach />
            <Services />
            <Work />
            <ClientTrust />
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
