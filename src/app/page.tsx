import { TopStrip } from "@/components/sections/TopStrip";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { CoreProducts } from "@/components/sections/CoreProducts";
import { Catalogue } from "@/components/sections/Catalogue";
import { HowWeSupply } from "@/components/sections/HowWeSupply";
import { Brands } from "@/components/sections/Brands";
import { Commitments } from "@/components/sections/Commitments";
import { Delivery } from "@/components/sections/Delivery";
import { Projects } from "@/components/sections/Projects";
import { WhyUs } from "@/components/sections/WhyUs";
import { Clients } from "@/components/sections/Clients";
import { Quote } from "@/components/sections/Quote";
import { Faq } from "@/components/sections/Faq";
import { CtaCard } from "@/components/sections/CtaCard";
import { Footer } from "@/components/sections/Footer";
import { contact, hero } from "@/content/home";

// LocalBusiness structured data. Placeholder values stay out until the client confirms them.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Asian Building Materials Co. W.L.L",
  alternateName: "مواد البناء الآسيوية",
  description: hero.intro,
  areaServed: "Qatar",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Doha",
    addressRegion: "Industrial Area",
    addressCountry: "QA",
  },
  ...(contact.phone.startsWith("[") ? {} : { telephone: contact.phone }),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-action px-4 py-2 text-on-action focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <div id="top">
        <TopStrip />
      </div>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <CoreProducts />
        <Catalogue />
        <HowWeSupply />
        <Brands />
        <Commitments />
        <Delivery />
        <Projects />
        <WhyUs />
        <Clients />
        <Quote />
        <Faq />
        <CtaCard />
      </main>
      <Footer />
    </>
  );
}
