"use client";

import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

export function Hero() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 96;
    window.scrollTo({ top: offset, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-36 sm:pb-24 lg:pt-40"
      aria-label="Étoile International Montessori in Petaling Jaya"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#222,transparent_55%),radial-gradient(circle_at_bottom,#131313,transparent_55%)]" />
      <div className="section-container relative grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-5"
          >
            <Badge variant="solid" className="bg-accent/10 text-[11px]">
              Private Montessori · Petaling Jaya
            </Badge>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Where{" "}
              <span className="gold-text">Excellence Begins Early.</span>
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              A private Montessori environment in the heart of Petaling Jaya
              designed to nurture confidence, independence, and global
              readiness for children aged 2–6.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
            className="flex flex-col gap-5 sm:flex-row sm:items-center"
          >
            <div className="flex gap-3">
              <Button
                size="lg"
                className="text-xs font-semibold uppercase tracking-[0.18em]"
                onClick={scrollToContact}
              >
                Book a Private Tour
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="text-xs font-semibold uppercase tracking-[0.18em]"
              >
                Download Prospectus
              </Button>
            </div>
            <div className="flex flex-col gap-1 text-[11px] text-muted-foreground">
              <span>Montessori preschool for discerning families in</span>
              <span className="text-foreground">
                Petaling Jaya · Damansara · Bangsar · Subang Jaya
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="relative"
        >
          <div className="card-elevated relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-accent/30 bg-gradient-to-br from-[#1b1a18] via-[#121212] to-black">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,#f5e8d4,transparent_55%),radial-gradient(circle_at_bottom,#10141a,transparent_60%)] opacity-[0.16]" />
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/8612972/pexels-photo-8612972.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center mix-blend-soft-light" />
            <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-2">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#d2c5ad]">
                  Calm, considered classrooms
                </p>
                <p className="max-w-xs text-sm text-[#f5f1ea]">
                  Light-filled Montessori environments with natural wood
                  materials and curated learning corners.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#d2c5ad]">
                      Petaling Jaya
                    </p>
                    <p className="text-sm font-medium text-[#f5f1ea]">
                      Exclusive urban campus
                    </p>
                  </div>
                  <div className="rounded-full border border-[#d2c5ad]/40 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#f5f1ea]">
                    Ages 2–6
                  </div>
                </div>
                <div className="h-px w-full bg-gradient-to-r from-transparent via-[#d2c5ad]/60 to-transparent" />
                <div className="grid grid-cols-3 gap-4 text-[11px] text-[#e5dfd3]">
                  <div className="space-y-1">
                    <p className="font-semibold">Montessori</p>
                    <p className="text-[10px] text-[#d0c7b8]">
                      Authentic, child-led practice
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-semibold">Bilingual</p>
                    <p className="text-[10px] text-[#d0c7b8]">
                      English & Bahasa Malaysia
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="font-semibold">Secure</p>
                    <p className="text-[10px] text-[#d0c7b8]">
                      Gated entry & CCTV coverage
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

