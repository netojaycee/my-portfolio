import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check, Mail } from "lucide-react";
import { SITE_URL } from "@/lib/seo";

const EMAIL = "john@johnedeh.com";
const MAILTO = `mailto:${EMAIL}?subject=Website%20enquiry`;

const title = "Websites for small businesses";
const description =
  "Fast, mobile-friendly websites with search basics set up, plus ongoing maintenance. Fixed quote before any work starts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/websites` },
  openGraph: { title, description, url: `${SITE_URL}/websites` },
  twitter: { card: "summary_large_image", title, description },
};

const services = [
  {
    name: "New website",
    points: [
      "Looks right on phones first",
      "Clear call, WhatsApp, booking or enquiry buttons",
      "Page titles, descriptions and sitemap set up for search",
      "Google Business Profile guidance",
    ],
  },
  {
    name: "Improve your current site",
    points: [
      "Faster loading",
      "Secure HTTPS connection",
      "Mobile layout fixes",
      "Search basics repaired",
    ],
  },
  {
    name: "Monthly care",
    points: [
      "Updates and small content changes",
      "Backups and uptime checks",
      "A short report in plain English",
    ],
  },
];

const steps = [
  "You tell me what your business needs.",
  "I send a fixed quote and timeline.",
  "Most small sites are ready in days, depending on size and content.",
  "You review, I adjust, then we go live.",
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
          A website that helps customers find and contact you.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-dim">
          I build and look after websites for small businesses, anywhere in the world.
          You deal directly with the engineer doing the work.
        </p>
        <a
          href={MAILTO}
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 font-syne font-bold text-white hover:bg-accent-hover transition-colors"
        >
          <Mail className="w-4 h-4" /> Ask for a free quick review
        </a>

        <section className="mt-16 grid gap-5 md:grid-cols-3">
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
            Nobody can honestly guarantee a Google ranking. What I do is give your site a
            sound technical start so search engines can read it properly.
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
