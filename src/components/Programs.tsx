import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";

const programs = [
  {
    name: "Toddler",
    age: "2–3 Years",
    focus: "Gentle separation, sensory exploration and early independence in a curated, low-noise environment."
  },
  {
    name: "Nursery",
    age: "4 Years",
    focus: "Language, numeracy and social development through hands-on Montessori work cycles."
  },
  {
    name: "Kindergarten",
    age: "5–6 Years",
    focus: "Primary school readiness with strong foundations in literacy, mathematics and confident communication."
  },
  {
    name: "Enrichment & Language Studio",
    age: "Afternoon extensions",
    focus: "Targeted language, music and cultural immersion for families seeking additional depth."
  }
];

export function Programs() {
  return (
    <section
      id="programs"
      className="section-padding section-container space-y-8"
      aria-labelledby="programs-heading"
    >
      <div className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Programmes
        </p>
        <div className="gold-divider" />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2
            id="programs-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
          >
            Carefully sequenced programmes from{" "}
            <span className="gold-text">toddler to kindergarten</span>.
          </h2>
          <p className="max-w-md text-sm text-muted-foreground">
            Each level is intentionally designed to support the child&apos;s natural stages
            of development while maintaining continuity of care.
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {programs.map((program) => (
          <Card
            key={program.name}
            className="relative overflow-hidden border border-border/80 bg-black/50 transition-transform transition-shadow hover:-translate-y-1 hover:border-accent/70 hover:shadow-soft-gold"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent opacity-80" />
            <CardHeader className="relative space-y-1 border-b border-border/70">
              <CardTitle className="flex items-baseline justify-between gap-3">
                <span>{program.name}</span>
                <span className="text-xs font-medium text-accent">{program.age}</span>
              </CardTitle>
              <CardDescription className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                Limited class sizes
              </CardDescription>
            </CardHeader>
            <CardContent className="relative">
              <p className="text-sm leading-relaxed text-muted-foreground">
                {program.focus}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

