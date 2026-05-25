"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AtSign, Mail, MessageCircle } from "lucide-react";
import { siteConfig, whatsappUrl } from "@/data/site";
import { Reveal } from "@/components/shared/reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Contact
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Create Something Amazing Together
          </h2>
          <p className="mt-4 text-muted">
            Tell me about your project and I&apos;ll get back to you with next steps.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-white/10 bg-surface/60 p-8 backdrop-blur-xl">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="you@email.com" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Project Details</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Describe your project, timeline, and goals..."
                  rows={5}
                  required
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Send Message
              </Button>
              {submitted && (
                <p className="text-center text-sm text-accent">
                  Thanks! Your message has been noted. Connect via WhatsApp for fastest response.
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-center space-y-8">
            <div>
              <h3 className="text-xl font-semibold">Direct Contact</h3>
              <p className="mt-2 text-muted">{siteConfig.contact.email}</p>
            </div>

            <Button asChild size="lg" className="w-full sm:w-auto">
              <a
                href={whatsappUrl(
                  siteConfig.contact.whatsapp,
                  `Hi ${siteConfig.designerName}, I'd like to hire you for a design project.`
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-5 w-5" />
                Chat on WhatsApp
              </a>
            </Button>

            <div className="flex gap-3">
              <a
                href={siteConfig.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Instagram"
              >
                <AtSign className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-accent"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
              <Button asChild variant="secondary" size="icon">
                <Link href={siteConfig.contact.behance} target="_blank" rel="noopener noreferrer">
                  Be
                </Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
