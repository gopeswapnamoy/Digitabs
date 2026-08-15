export type PreviewType = "live" | "video" | "image";

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  previewType: PreviewType;
  liveUrl?: string;
  videoUrl?: string;
  imageUrl?: string;
  posterUrl?: string;
  technologies: string[];
  year: string;
  featured: boolean;
  sample?: boolean;
  accent: string;
  outcome: string;
  metrics: string[];
  narrative: {
    idea: string;
    design: string;
    experience: string;
    technology: string;
  };
};

// Replace these sample entries with real Digitabs projects.
// Add, remove, or reorder projects here without touching components.
export const projects: Project[] = [
  {
    slug: "sunnati-attar-sample",
    title: "Sunnati Attar",
    category: "Luxury E-commerce",
    year: "2026",
    previewType: "video",
    videoUrl: "/projects/sunnati.mp4",
    imageUrl: "/projects/sunnati-poster.svg",
    posterUrl: "/projects/sunnati-poster.svg",
    description:
      "A cinematic commerce experience shaped around ritual, material detail, and fast purchase paths.",
    technologies: ["Next.js", "React", "Framer Motion", "Shopify"],
    featured: true,
    sample: true,
    accent: "#B7FF5E",
    outcome:
      "A premium storefront direction with stronger product storytelling and fewer steps from discovery to purchase.",
    metrics: ["Video-ready hero", "Product-led navigation", "Mobile-first checkout path"],
    narrative: {
      idea:
        "Treat fragrance like an atmosphere instead of a catalog item, then make the buying flow disappear behind the story.",
      design:
        "Dark editorial surfaces, exact spacing, restrained motion, and tactile product moments create a luxury signal without visual noise.",
      experience:
        "The preview mode supports a local launch film today and can switch to a live embed or still image later from one data field.",
      technology:
        "A typed project model feeds every card, modal, and case-study surface so new launches can be added without component edits."
    }
  },
  {
    slug: "studio-operating-system-sample",
    title: "Studio Operating System",
    category: "Digital Product",
    year: "2026",
    previewType: "live",
    liveUrl: "/projects/live-preview.html",
    imageUrl: "/projects/live-preview.svg",
    posterUrl: "/projects/live-preview.svg",
    description:
      "A live interface preview for a service business that wants its website to behave like a product.",
    technologies: ["Next.js", "TypeScript", "Motion", "Lenis"],
    featured: false,
    sample: true,
    accent: "#6EF3D6",
    outcome:
      "A sharp live-preview path that keeps embedded work visually consistent with videos and images.",
    metrics: ["Iframe preview", "Shared browser frame", "Embed fallback"],
    narrative: {
      idea:
        "Make a services website feel operational, responsive, and alive rather than static.",
      design:
        "Interface-like panels, kinetic markers, and precise hierarchy keep the piece premium and legible.",
      experience:
        "The same project frame handles live sites, local video, and static captures without changing card structure.",
      technology:
        "The live preview uses a sandboxed iframe and gracefully falls back to the project image when a URL cannot render."
    }
  },
  {
    slug: "editorial-commerce-sample",
    title: "Editorial Commerce",
    category: "Brand Website",
    year: "2026",
    previewType: "image",
    imageUrl: "/projects/editorial-commerce.svg",
    posterUrl: "/projects/editorial-commerce.svg",
    description:
      "A quiet but immersive brand system built around scale, texture, and conversion-focused storytelling.",
    technologies: ["React", "Tailwind CSS", "Motion"],
    featured: false,
    sample: true,
    accent: "#E8D79B",
    outcome:
      "A homepage direction that makes a young brand feel established while keeping every interaction purposeful.",
    metrics: ["Image preview", "Structured story", "Conversion CTA"],
    narrative: {
      idea:
        "Use the first screen to create presence, then let the brand reveal itself through confident pacing.",
      design:
        "A dense editorial composition, muted surfaces, and a single warm accent avoid template-like repetition.",
      experience:
        "Project metadata appears through hover and scroll motion, giving each piece a product-like reveal.",
      technology:
        "The image preview path is intentionally identical to live and video previews, preserving visual consistency."
    }
  }
];
