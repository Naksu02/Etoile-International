import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const faqs = [
  {
    value: "age",
    question: "What are the age requirements for enrolment?",
    answer:
      "We welcome children from 2 to 6 years old. Our programmes are grouped into Toddler (2–3), Nursery (4) and Kindergarten (5–6) with age-appropriate Montessori environments."
  },
  {
    value: "hours",
    question: "What are the school hours?",
    answer:
      "Our core Montessori work cycle runs from 8:30am to 12:30pm, Monday to Friday. Optional extended hours and enrichment sessions are available in the afternoons."
  },
  {
    value: "curriculum",
    question: "What curriculum does Étoile follow?",
    answer:
      "Our classrooms are grounded in authentic Montessori pedagogy, complemented by a bilingual (English and Bahasa Malaysia) curriculum and a strong emphasis on character, practical life and cultural studies."
  },
  {
    value: "safety",
    question: "How do you ensure safety on campus?",
    answer:
      "The campus features gated access, CCTV coverage in key areas, secure pick-up and drop-off protocols, and closely supervised indoor and outdoor spaces. All staff are trained in safeguarding and emergency procedures."
  },
  {
    value: "enrolment",
    question: "What is the enrolment process?",
    answer:
      "Families are invited to schedule a private tour, followed by a meeting with our academic team. Subject to availability and alignment with your child’s needs, an offer will be extended along with a detailed admissions pack."
  }
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="section-padding section-container space-y-8"
      aria-labelledby="faq-heading"
    >
      <div className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Frequently Asked Questions
        </p>
        <div className="gold-divider" />
        <h2
          id="faq-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          Thoughtful answers to{" "}
          <span className="gold-text">questions parents often ask</span>.
        </h2>
      </div>

      <Accordion
        type="single"
        collapsible
        className="space-y-3"
        aria-label="Frequently asked questions about Étoile International Montessori"
      >
        {faqs.map((item) => (
          <AccordionItem key={item.value} value={item.value}>
            <AccordionTrigger className="text-sm text-foreground">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

