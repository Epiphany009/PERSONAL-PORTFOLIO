"use client";

import { FormEvent, useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { personalInfo } from "@/lib/site-content";

type FormState = {
  name: string;
  email: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [responseMessage, setResponseMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setResponseMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        setStatus("error");
        setResponseMessage(result.message ?? "Unable to send message.");
        return;
      }

      setStatus("success");
      setResponseMessage("Message sent. You will hear from me shortly.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setResponseMessage("Network issue detected. Please try again.");
    }
  }

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeading
            label="Contact"
            title="Let's build something intelligent and practical."
            description="Tell me what you are building or where operations are getting stuck. I will respond with a clear path forward."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow sm:p-9"
              aria-label="Contact form"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="text-sm font-medium text-text">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={form.name}
                    onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-muted/75 focus:border-accent"
                    placeholder="Your name"
                  />
                </div>

                <div className="sm:col-span-1">
                  <label htmlFor="email" className="text-sm font-medium text-text">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                    className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm text-text outline-none transition-colors placeholder:text-muted/75 focus:border-accent"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="message" className="text-sm font-medium text-text">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={form.message}
                  onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                  rows={6}
                  className="mt-2 w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-relaxed text-text outline-none transition-colors placeholder:text-muted/75 focus:border-accent"
                  placeholder="Briefly describe your goals, current constraints, and what outcome you need."
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary rounded-full px-6 py-3 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : "Send Message"}
                </button>
                {responseMessage ? (
                  <p
                    role="status"
                    className={status === "success" ? "text-sm text-accent" : "text-sm text-rose-300"}
                  >
                    {responseMessage}
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>

          <Reveal delay={0.08}>
            <aside className="rounded-2xl border border-line bg-surface p-7 shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-glow sm:p-8">
              <h3 className="font-heading text-2xl font-semibold text-text">Connect</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                For project inquiries, partnerships, or strategic advisory conversations.
              </p>

              <div className="mt-7 space-y-4">
                <a
                  href={personalInfo.linkedIn}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-xl border border-line bg-background px-4 py-3 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:text-text hover:shadow-card"
                >
                  LinkedIn
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="block rounded-xl border border-line bg-background px-4 py-3 text-sm text-muted transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/45 hover:text-text hover:shadow-card"
                >
                  {personalInfo.email}
                </a>
              </div>
            </aside>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
