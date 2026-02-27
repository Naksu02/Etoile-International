 'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList
} from './ui/navigation-menu';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { cn } from './ui/utils';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'programs', label: 'Programs' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'campus', label: 'Campus' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'contact', label: 'Contact' }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offset = window.scrollY + rect.top - 96;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b border-transparent transition-colors',
        scrolled && 'border-border/70 bg-black/85 nav-blur'
      )}
    >
      <div className="section-container flex h-20 items-center justify-between gap-6">
        <Link href="#hero" className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl border border-accent/60 bg-black/80 text-xs font-semibold tracking-[0.16em] text-accent">
            ÉI
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Étoile International
            </span>
            <span className="text-sm font-semibold text-foreground">
              Montessori · Petaling Jaya
            </span>
          </div>
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <NavigationMenu>
            <NavigationMenuList>
              {sections.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <NavigationMenuLink
                    className="cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-accent"
                    onClick={() => handleScroll(item.id)}
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Button
            size="lg"
            className="hidden text-xs font-semibold uppercase tracking-[0.18em] md:inline-flex"
            onClick={() => handleScroll('contact')}
          >
            Book a Private Tour
          </Button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <Button
            size="sm"
            variant="outline"
            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
            onClick={() => handleScroll('contact')}
          >
            Book Tour
          </Button>
          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Open navigation"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 text-muted-foreground transition hover:text-foreground"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent>
              <nav className="mt-4 flex flex-col gap-4">
                {sections.map((item) => (
                  <button
                    key={item.id}
                    className="flex items-center justify-between rounded-full border border-border/70 px-4 py-2 text-sm text-muted-foreground transition hover:border-accent/60 hover:text-foreground"
                    onClick={() => handleScroll(item.id)}
                  >
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  );
}

