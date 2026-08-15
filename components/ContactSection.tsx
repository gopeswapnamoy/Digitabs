import { siteConfig } from "@/lib/site";
import { MagneticButton } from "./MagneticButton";
import { Marquee } from "./Marquee";
import { TextReveal } from "./TextReveal";

export function ContactSection() {
  const mailto = `mailto:${siteConfig.email}?subject=New%20Digitabs%20Project`;

  return (
    <section id="contact" className="relative z-10 px-4 py-24 sm:px-6 md:px-8 md:py-40">
      <div className="mx-auto max-w-[1680px]">
        <div className="selection-grid items-end gap-y-10 border-y border-bone/10 py-12 md:py-20">
          <div className="col-span-4 md:col-span-8">
            <p className="mb-8 font-mono text-xs uppercase tracking-[0.28em] text-acid">Contact</p>
            <h2 className="text-balance text-[clamp(2.75rem,11vw,13rem)] font-semibold uppercase leading-[0.78] text-bone">
              <TextReveal text="Let's build" />
              <span className="block">
                <TextReveal text="something" />
              </span>
              <span className="block text-bone/36">
                <TextReveal text="impossible." />
              </span>
            </h2>
          </div>
          <div className="col-span-4 md:col-span-4">
            <p className="mb-8 max-w-sm text-sm leading-6 text-muted">
              Send the brief, the rough thought, or the ambitious half-idea. The useful shape usually appears after the first good conversation.
            </p>
            <MagneticButton
              href={mailto}
              cursorLabel="LET'S TALK"
              className="w-full sm:w-auto"
            >
              Start A Project
            </MagneticButton>
          </div>
        </div>
        <Marquee
          className="mt-10"
          items={["Available for select projects", "Design", "Development", "Motion"]}
          reverse
        />
      </div>
    </section>
  );
}
