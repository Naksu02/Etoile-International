export function Campus() {
  const items = [
    {
      title: "Natural wood classrooms",
      description:
        "Warm timber finishes, open shelving and curated materials that invite independent choice.",
      image:
        "https://images.pexels.com/photos/8612951/pexels-photo-8612951.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Calm learning ateliers",
      description:
        "Dedicated corners for language, mathematics, sensorial work and practical life.",
      image:
        "https://images.pexels.com/photos/8422209/pexels-photo-8422209.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Secure arrival experience",
      description:
        "Gated entrance, controlled access and a discreet reception for families.",
      image:
        "https://images.pexels.com/photos/3886405/pexels-photo-3886405.jpeg?auto=compress&cs=tinysrgb&w=800"
    },
    {
      title: "Outdoor play terrace",
      description:
        "Green spaces designed for movement, gross motor development and unhurried play.",
      image:
        "https://images.pexels.com/photos/8613086/pexels-photo-8613086.jpeg?auto=compress&cs=tinysrgb&w=800"
    }
  ];

  return (
    <section
      id="campus"
      className="section-padding section-container space-y-8"
      aria-labelledby="campus-heading"
    >
      <div className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Campus & Facilities
        </p>
        <div className="gold-divider" />
        <h2
          id="campus-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          A serene, urban Montessori campus in{" "}
          <span className="gold-text">Petaling Jaya</span>.
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <article
            key={item.title}
            className="group overflow-hidden rounded-2xl border border-border/70 bg-black/40"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-[1.04]"
                style={{ backgroundImage: `url(${item.image})` }}
                aria-hidden="true"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            </div>
            <div className="space-y-1.5 p-4">
              <h3 className="text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-muted-foreground">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

