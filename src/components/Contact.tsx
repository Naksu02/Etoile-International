"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "./ui/form";

const schema = z.object({
  parentName: z.string().min(2, "Please enter your full name."),
  childAge: z.string().min(1, "Please share your child’s age."),
  phone: z.string().min(6, "Please enter a contact number."),
  email: z.string().email("Please enter a valid email address."),
  message: z
    .string()
    .min(10, "Please share a little more about your child and expectations.")
});

type ContactValues = z.infer<typeof schema>;

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const form = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      parentName: "",
      childAge: "",
      phone: "",
      email: "",
      message: ""
    }
  });

  const onSubmit = (values: ContactValues) => {
    // In production, send values to an API route or CRM.
    console.log(values);
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-padding section-container space-y-10"
      aria-labelledby="contact-heading"
    >
      <div className="space-y-3 max-w-3xl">
        <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Contact & Location
        </p>
        <div className="gold-divider" />
        <h2
          id="contact-heading"
          className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground"
        >
          Arrange a{" "}
          <span className="gold-text">confidential conversation</span> with our
          admissions team in Petaling Jaya.
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
          Share a few details below and a member of our team will reach out to
          coordinate a private tour and consultation, tailored to your family’s
          needs.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="card-elevated space-y-5 rounded-3xl border border-border/70 bg-black/50 p-6 sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                name="parentName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parent / Guardian Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="childAge"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Child&apos;s Age</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 3 years" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <FormField
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Contact Number</FormLabel>
                    <FormControl>
                      <Input placeholder="+60 ..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>
                    Briefly share about your child and what you&apos;re looking
                    for
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="For example: current school, language background, and what matters most to your family."
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button
                type="submit"
                size="lg"
                className="w-full text-xs font-semibold uppercase tracking-[0.18em] sm:w-auto"
              >
                Submit Inquiry
              </Button>
              <p className="text-[11px] text-muted-foreground">
                Or reach us at{" "}
                <span className="text-foreground">+60 (XXX) XXX XXXX</span>{" "}
                &middot;{" "}
                <span className="text-foreground">
                  admissions@etoilemontessori.my
                </span>
              </p>
            </div>

            {submitted && (
              <p className="text-[11px] text-accent">
                Thank you for your interest. Our team will be in touch within
                one business day.
              </p>
            )}
          </form>
        </Form>

        <div className="space-y-5 text-sm text-muted-foreground">
          <div className="rounded-3xl border border-border/70 bg-black/40 p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Location
            </p>
            <p className="mt-2 text-sm text-foreground">
              Étoile International Montessori
            </p>
            <p className="text-sm">
              Petaling Jaya, Selangor
              <br />
              Malaysia
            </p>
            <p className="mt-3 text-[11px] text-muted-foreground">
              Exact address and directions are shared privately with confirmed
              families for security and discretion.
            </p>
          </div>

          <div className="rounded-3xl border border-border/70 bg-black/40 p-2">
            <div className="map-placeholder overflow-hidden rounded-[1.3rem] border border-border/60">
              <iframe
                title="Étoile International Montessori - Petaling Jaya campus map"
                src="https://www.google.com/maps?q=3.1125,101.6361&z=16&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-56 w-full grayscale-[0.25] contrast-[1.08] brightness-[0.92]"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

