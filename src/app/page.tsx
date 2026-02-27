import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { About } from "../components/About";
import { Programs } from "../components/Programs";
import { Philosophy } from "../components/Philosophy";
import { Campus } from "../components/Campus";
import { Testimonials } from "../components/Testimonials";
import { EnrollmentCTA } from "../components/EnrollmentCTA";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="space-y-0">
        <Hero />
        <About />
        <Programs />
        <Philosophy />
        <Campus />
        <Testimonials />
        <EnrollmentCTA />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

