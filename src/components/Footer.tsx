export function Footer() {
  return (
    <footer className="border-t border-border/70 bg-black/90">
      <div className="section-container flex flex-col gap-6 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="font-medium text-foreground">
            Étoile International Montessori
          </p>
          <p>Petaling Jaya, Selangor · Malaysia</p>
        </div>
        <div className="flex items-center gap-6">
          <p className="text-[11px]">
            © {new Date().getFullYear()} Étoile International Montessori. All
            rights reserved.
          </p>
          <div className="flex gap-3 text-[11px] text-muted-foreground">
            <span className="cursor-pointer hover:text-foreground">
              Instagram
            </span>
            <span className="cursor-pointer hover:text-foreground">
              Facebook
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

