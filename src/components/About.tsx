import { Separator } from "./ui/separator";

export function About() {
  return (
    <section
      id="about"
      className="section-padding section-container space-y-10"
      aria-labelledby="about-heading"
    >
      <div className="space-y-4 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          About Étoile International Montessori
        </p>
        <div className="gold-divider" />
        <h2
          id="about-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          A discreet, high-end Montessori preschool in the heart of{" "}
          <span className="gold-text">Petaling Jaya</span>.
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
          Étoile International Montessori offers a calm, meticulously designed environment
          where children develop independence, emotional intelligence and a quiet confidence
          that travels with them well beyond the classroom.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-sm font-semibold tracking-wide text-foreground">
              Authentic Montessori, thoughtfully curated for modern families.
            </h3>
            <Separator className="w-10 bg-accent/70" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Guided by experienced Montessori educators, each classroom is intentionally
              prepared with natural materials, considered lighting and defined work spaces
              that respect each child&apos;s rhythm and curiosity.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 text-sm text-muted-foreground">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Bilingual Curriculum
              </p>
              <p>
                English-led programme complemented by Bahasa Malaysia, reflecting the
                cultural richness of Malaysia and preparing children for global settings.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Holistic Development
              </p>
              <p>
                Equal emphasis on academic readiness, social-emotional wellbeing, grace and
                courtesy, and refined motor skills.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Secure, urban campus
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Located in Petaling Jaya, our campus offers secure access control, CCTV
              coverage and thoughtfully zoned indoor–outdoor spaces so children can move
              freely within a safe, supervised environment.
            </p>
          </div>

          <div className="grid gap-4 rounded-2xl border border-border/70 bg-black/40 p-5 text-sm text-muted-foreground">
            <div className="flex items-center justify-between gap-4 border-b border-border/60 pb-3">
              <span>Serving families from</span>
              <span className="text-foreground">
                Petaling Jaya · Damansara · Bangsar · Subang Jaya
              </span>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Low student–teacher ratios for meaningful, individual attention.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Calm, screen-free classrooms focused on real-world, tactile work.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Dedicated spaces for music, language and practical life activities.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
                <span>Daily communication with parents and transparent progress updates.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

