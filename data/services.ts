export type Service = {
  id: string;
  title: string;
  description: string;
  signal: string;
};

export const services: Service[] = [
  {
    id: "01",
    title: "Web Design",
    description:
      "Art direction, interface systems, responsive layouts, and conversion paths shaped for premium brands.",
    signal: "Composition"
  },
  {
    id: "02",
    title: "Web Development",
    description:
      "Fast, typed, maintainable builds using modern frontend architecture and carefully scoped motion.",
    signal: "Engineering"
  },
  {
    id: "03",
    title: "Landing Pages",
    description:
      "Focused campaign pages with strong first-screen intent, persuasive flow, and measurable outcomes.",
    signal: "Conversion"
  },
  {
    id: "04",
    title: "E-commerce",
    description:
      "Product-led storefronts that make browsing, trust, and checkout feel effortless.",
    signal: "Commerce"
  },
  {
    id: "05",
    title: "Digital Experiences",
    description:
      "Interactive storytelling, product previews, motion systems, and memorable brand moments.",
    signal: "Experience"
  }
];
