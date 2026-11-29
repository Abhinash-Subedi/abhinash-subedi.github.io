"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Globe, Linkedin, Mail, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    subject || `Message from ${name || "Website Visitor"}`
  )}&body=${encodeURIComponent(
    `${message}\n\nFrom: ${name} (${email})`
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[var(--color-background)]"
    >
      <Reveal className="mx-auto max-w-6xl px-6 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: details & social links */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[var(--color-accent)]">
              08 · Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-3 font-editorial text-4xl leading-[1.15] text-[var(--color-primary)] sm:text-[2.625rem]"
            >
              Let&apos;s connect.
            </h2>
            <p className="mt-4 text-base leading-[1.75] text-[var(--color-secondary)]">
              I&apos;m always interested in connecting with people working in
              public health, research, health advocacy, technology, and
              meaningful community initiatives.
            </p>

            <div className="mt-8 space-y-5 border-t border-[var(--color-border)] pt-6">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-3.5 text-sm text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-accent)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--color-surface)] text-[var(--color-accent)]">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-secondary)]">
                    Email (placeholder)
                  </span>
                  <span className="font-medium">{siteConfig.email}</span>
                </span>
              </a>

              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 text-sm text-[var(--color-primary)] transition-colors duration-200 hover:text-[var(--color-accent)]"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--color-surface)] text-[var(--color-accent)]">
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-secondary)]">
                    LinkedIn (placeholder)
                  </span>
                  <span className="font-medium">Connect on LinkedIn</span>
                </span>
              </a>

              <div className="flex items-center gap-3.5 text-sm text-[var(--color-primary)]">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm bg-[var(--color-surface)] text-[var(--color-accent)]">
                  <Globe className="h-4 w-4" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs text-[var(--color-secondary)]">
                    Website
                  </span>
                  <span className="font-medium">{siteConfig.domain}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Right column: refined editorial contact form */}
          <div className="lg:col-span-7">
            <div className="border border-[var(--color-border)] bg-[var(--color-surface-subtle)] p-6 sm:p-9">
              {submitted ? (
                <div className="py-6">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--color-surface)] text-[var(--color-accent)]">
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-editorial text-2xl text-[var(--color-primary)]">
                    Thank you for reaching out, {name}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-secondary)]">
                    This static template has prepared your message. To deliver
                    messages directly, connect this form to a form backend (such
                    as Formspree or Resend), or open your email client below.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-primary)] px-4 py-2.5 text-sm font-medium text-[var(--color-background)] transition-colors duration-200 hover:bg-[var(--color-accent)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setEmail("");
                        setSubject("");
                        setMessage("");
                      }}
                      className="rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-background)] px-4 py-2.5 text-sm font-medium text-[var(--color-primary)] transition-colors duration-200 hover:bg-[var(--color-surface)]"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-secondary)]"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-[var(--color-secondary)]/65"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-secondary)]"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-[var(--color-secondary)]/65"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-secondary)]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Collaboration, research inquiry, or hello"
                      className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-[var(--color-secondary)]/65"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium uppercase tracking-[0.14em] text-[var(--color-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message here..."
                      className="mt-2 w-full rounded-sm border border-[var(--color-border-strong)] bg-[var(--color-background)] px-3.5 py-2.5 text-sm text-[var(--color-primary)] placeholder:text-[var(--color-secondary)]/65"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex items-center gap-2 rounded-sm bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-[var(--color-background)] transition-colors duration-250 hover:bg-[var(--color-accent)]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
