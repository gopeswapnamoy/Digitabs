import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ServicesSection } from "@/components/ServicesSection";
import { projects } from "@/data/projects";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    sameAs: [siteConfig.instagram, siteConfig.linkedin],
    areaServed: "Worldwide",
    serviceType: [
      "Website Design",
      "Website Development",
      "Landing Pages",
      "E-commerce",
      "Digital Experiences"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main>
        <Hero />
        <PortfolioSection projects={projects} />
        <ServicesSection />
        <ProcessTimeline />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
