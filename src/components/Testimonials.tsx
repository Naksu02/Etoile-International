import { Card, CardContent } from "./ui/card";
import { Separator } from "./ui/separator";

const testimonials = [
  {
    name: "Amira & Daniel",
    area: "Damansara Heights",
    quote:
      "We were looking for a school that felt calm, intentional and truly Montessori. Étoile exceeded that – our daughter is thriving and has developed a quiet confidence we deeply value.",
    child: "Parents of a 4-year-old"
  },
  {
    name: "Melissa & Adrian",
    area: "Bangsar",
    quote:
      "The environment is beautiful without being ostentatious. Communication is clear, the educators are thoughtful and we feel reassured every day dropping our son off.",
    child: "Parents of a 5-year-old"
  },
  {
    name: "Li Mei & Jonathan",
    area: "Petaling Jaya",
    quote:
      "Low ratios, consistency of teachers and a strong focus on real-world skills – Étoile feels like an extension of home for our twins.",
    child: "Parents of twin 3-year-olds"
  }
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section-padding section-container space-y-8"
      aria-labelledby="testimonials-heading"
    >
      <div className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Parent Perspectives
        </p>
        <div className="gold-divider" />
        <h2
          id="testimonials-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          Quiet confidence from{" "}
          <span className="gold-text">families who entrust us</span> with their
          child&apos;s early years.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card
            key={t.name}
            className="relative overflow-hidden border border-border/80 bg-black/50"
          >
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/10 via-transparent to-transparent opacity-60" />
            <CardContent className="relative space-y-4 p-5">
              <div className="flex gap-2 text-accent">
                <span className="text-xl leading-none">“</span>
                <span className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {t.quote}
                </span>
              </div>
              <Separator className="bg-border/70" />
              <div className="space-y-1 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">{t.name}</p>
                <p>{t.child}</p>
                <p className="text-[11px] uppercase tracking-[0.16em]">
                  {t.area}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

