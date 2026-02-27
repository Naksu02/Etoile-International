import { Badge } from "./ui/badge";

const pillars = [
  {
    title: "Montessori Method",
    description:
      "Authentic Montessori practice grounded in respect, order and purposeful work, guided by certified educators."
  },
  {
    title: "Low Student–Teacher Ratio",
    description:
      "Intentionally small groups so each child is closely observed, guided and supported at their own pace."
  },
  {
    title: "Character & Leadership",
    description:
      "Grace and courtesy, empathy, responsibility and composure are modelled daily within the classroom culture."
  },
  {
    title: "Global Learning Mindset",
    description:
      "Exposure to diverse cultures, languages and perspectives to prepare children for an international future."
  }
];

export function Philosophy() {
  return (
    <section
      id="approach"
      className="section-padding section-container space-y-10"
      aria-labelledby="philosophy-heading"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-3">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
            Our Approach
          </p>
          <div className="gold-divider" />
          <h2
            id="philosophy-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            A calm, structured philosophy that{" "}
            <span className="gold-text">honours each child&apos;s rhythm</span>.
          </h2>
        </div>
        <Badge className="bg-accent/10 text-[11px]">
          Montessori · Bilingual · Urban campus
        </Badge>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="group rounded-2xl border border-border/70 bg-black/40 p-5 transition-colors hover:border-accent/70"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold tracking-wide text-foreground">
                {pillar.title}
              </h3>
              <span className="h-6 w-6 rounded-full border border-accent/40 text-center text-[11px] leading-6 text-accent opacity-0 transition-opacity group-hover:opacity-100">
                ●
              </span>
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

