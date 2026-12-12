import { lazy, Suspense, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Approach from "./components/Approach";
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

const AgencyIntro = lazy(() => import("./components/AgencyIntro"));
const Resources = lazy(() => import("./components/Resources"));
const ServicesHero = lazy(() => import("./components/ServicesHero"));
const IndustriesHero = lazy(() => import("./components/IndustriesHero"));
const BlogPage = lazy(() => import("./components/Blog").then((module) => ({ default: module.BlogPage })));
const BlogArticle = lazy(() => import("./components/Blog").then((module) => ({ default: module.BlogArticle })));

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const isHomePage = pathname === "/" || pathname === "/index.html";
  const isAboutPage = pathname === "/about" || pathname === "/about.html";
  const isServicesPage = pathname === "/services" || pathname === "/services.html";
  const isResourcesPage = pathname === "/resources" || pathname === "/resources.html";
  const isContactPage = pathname === "/contact" || pathname === "/contact.html";
  const isIndustriesPage = pathname === "/industries" || pathname === "/industries.html";
  const isClientsPage = pathname === "/clients" || pathname === "/clients.html";
  const isBlogPage = pathname === "/blog" || pathname === "/blog.html";
  const articleSlug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1];

  useEffect(() => {
    document.documentElement.dataset.page = isHomePage ? "home" : "inner";
  }, [isHomePage]);

  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <Suspense fallback={null}>
          {isAboutPage ? (
            <>
              <AgencyIntro content={aboutPageIntro} />
              <Approach showAboutContent />
            </>
          ) : isServicesPage ? (
            <>
              <ServicesHero />
              <Services showContentSections />
              <AgencyIntro />
            </>
          ) : isResourcesPage ? (
            <>
              <Resources />
              <FAQ />
            </>
          ) : isContactPage ? (
            <>
              <Contact />
            </>
          ) : isIndustriesPage ? (
            <>
              <IndustriesHero />
              <Work showIndustryDetails />
            </>
          ) : isClientsPage ? (
            <>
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
              <ClientTrust showHero={false} />
              <Process />
              <Testimonials />
              <FAQ />
              <CtaBanner />
              <Contact showHero={false} />
            </>
          )}
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
