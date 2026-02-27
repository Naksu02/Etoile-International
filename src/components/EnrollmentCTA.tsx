 'use client';

import { Button } from './ui/button';

export function EnrollmentCTA() {
  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 96;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="admissions"
      className="section-padding section-container"
      aria-labelledby="enrollment-heading"
    >
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-r from-[#15120f] via-[#111111] to-[#101318] px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_center,#bda27a33,transparent_60%)]" />
        <div className="relative max-w-3xl space-y-6">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#d7c6a1]">
            Admissions
          </p>
          <h2
            id="enrollment-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#f5f2ea]"
          >
            Give your child the advantage of an{' '}
            <span className="gold-text">exceptional start</span> in Petaling Jaya.
          </h2>
          <p className="max-w-xl text-sm leading-relaxed text-[#d0c7b8]">
            Private tours are available by appointment for families considering Étoile
            International Montessori for children aged 2–6. We welcome you to experience
            the calm of our classrooms and meet our academic team.
          </p>
          <Button
            size="lg"
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            onClick={scrollToContact}
          >
            Schedule a Visit in Petaling Jaya
          </Button>
        </div>
      </div>
    </section>
  );
}

