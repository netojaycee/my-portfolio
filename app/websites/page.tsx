import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, Mail } from "lucide-react";
import { SITE_URL } from "@/lib/seo";

const EMAIL = "john@johnedeh.com";
const MAILTO = `mailto:${EMAIL}?subject=Website%20enquiry`;

const title = "Websites for small businesses";
const description =
  "A fresh or improved website that opens quickly on phones, helps people find you on Google and makes it easy to get in touch.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/websites` },
  openGraph: { title, description, url: `${SITE_URL}/websites` },
  twitter: { card: "summary_large_image", title, description },
};

const benefits = [
  {
    name: "Opens quickly",
    text: "Pages and photos load fast, even on mobile data, so visitors do not give up and leave.",
  },
  {
    name: "Easier to find",
    text: "A better chance of showing up when people nearby search Google for what you offer.",
  },
  {
    name: "Easy to contact",
    text: "Customers can call, message, book or enquire in a tap.",
  },
];

const services = [
  {
    name: "A fresh new website",
    points: [
      "Designed for phones first",
      "Your photos shown at their best, without slowing the page",
      "Set up so Google can understand your business",
      "Help with your Google Business Profile",
    ],
  },
  {
    name: "Improve the one you have",
    points: [
      "Faster pages and lighter photos",
      "Fix security warnings that put visitors off",
      "Make it work properly on phones",
      "Make it easier to find on Google",
    ],
  },
  {
    name: "Ongoing care",
    points: [
      "Updates and small content changes",
      "Backups and checks that your site is online",
      "A short report in plain English",
    ],
  },
];

const steps = [
  "You tell me about your business and who you want to reach.",
  "I send a clear quote and timeline before any work starts.",
  "Most small sites are ready in days, depending on size and content.",
  "You review, I adjust, then we go live.",
  "For the first 3 months, I watch how people find your site and make adjustments to help it perform better.",
];

export default function WebsitesPage() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-4xl px-6 py-12 md:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-dim hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> John Edeh
        </Link>

        <h1 className="mt-10 font-syne text-4xl md:text-5xl font-extrabold tracking-tight text-text">
          A website that helps customers find you and choose you.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">
          I give hotels and small businesses anywhere in the world a fresh website, or improve
          the one they have. You deal directly with the engineer doing the work.
        </p>
        <a
          href={MAILTO}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-syne font-bold text-white hover:bg-accent-hover transition-colors"
        >
          <Mail className="w-4 h-4" /> Ask for a free quick review
        </a>

        <section className="mt-16 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <div key={benefit.name} className="border-l-2 border-accent pl-4">
              <h2 className="font-syne text-lg font-bold text-text">{benefit.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-dim">{benefit.text}</p>
            </div>
          ))}
        </section>

        <section className="mt-12 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.name} className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-syne text-lg font-bold text-text">{service.name}</h2>
              <ul className="mt-4 space-y-3 text-sm text-dim">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check className="mt-0.5 w-4 h-4 shrink-0 text-green" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="mt-16">
          <h2 className="font-syne text-2xl font-bold text-text">How it works</h2>
          <ol className="mt-5 list-decimal space-y-3 pl-5 text-dim">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-muted">
            Nobody can honestly guarantee a place on Google. What I do is give your site a
            strong start and keep improving it based on how people actually find you.
          </p>
        </section>

        <section className="mt-16 rounded-2xl border border-border bg-surface p-8">
          <h2 className="font-syne text-2xl font-bold text-text">Tell me about your business</h2>
          <p className="mt-3 text-dim">
            Email{" "}
            <a href={MAILTO} className="text-accent hover:underline">
              {EMAIL}
            </a>{" "}
            or see{" "}
            <Link href="/classic#projects" className="text-accent hover:underline">
              projects I have built
            </Link>
            .
          </p>
        </section>
      </div>
    </main>
  );
}
