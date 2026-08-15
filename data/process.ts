export type ProcessStep = {
  id: string;
  title: string;
  detail: string;
};

export const processSteps: ProcessStep[] = [
  {
    id: "01",
    title: "Discover",
    detail: "Clarify the business case, audience, content, constraints, and the emotional target."
  },
  {
    id: "02",
    title: "Design",
    detail: "Shape the visual language, interaction model, and responsive system before production."
  },
  {
    id: "03",
    title: "Build",
    detail: "Turn the direction into fast, typed, componentized code with real content paths."
  },
  {
    id: "04",
    title: "Refine",
    detail: "Tighten motion, accessibility, performance, copy rhythm, and edge-case behavior."
  },
  {
    id: "05",
    title: "Launch",
    detail: "Ship cleanly with SEO, analytics readiness, deployment checks, and maintainable structure."
  }
];
