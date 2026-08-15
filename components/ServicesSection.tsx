import { services } from "@/data/services";
import { SectionHeading } from "./SectionHeading";
import { ServiceCard } from "./ServiceCard";

export function ServicesSection() {
  return (
    <section id="services" className="relative z-10 px-4 py-24 sm:px-6 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="Services"
          title="Built Around Attention"
          description="Design, code, and motion are treated as one system, so every touchpoint earns its place."
        />
        <div className="mt-16 border-b border-bone/10 md:mt-24">
          {services.map((service) => (
            <ServiceCard service={service} key={service.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
