"use client";

import { useState, type FormEvent } from "react";
import { MessageSquare, Send } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "success" | "error";

const label = "block font-mono text-xs uppercase tracking-wide text-muted";
const field =
  "mt-2 w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/70 transition hover:border-accent/50 focus:border-accent focus:ring-2 focus:ring-accent/30";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  // No key configured = no form. We never show a form that can't send.
  if (!accessKey) return null;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (data.get("botcheck")) return; // honeypot: real people never fill this

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject") || `Portfolio message from ${data.get("name")}`,
          message: data.get("message"),
          from_name: "Portfolio contact form",
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="flex items-center gap-4">
        <span className="flex size-11 items-center justify-center rounded-lg bg-surface-2 text-accent">
          <MessageSquare className="size-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-lg font-semibold">Send a message</h3>
          <p className="text-sm text-muted">I&apos;ll get back to you by email.</p>
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={label}>
            Full name *
          </label>
          <input
            id="cf-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className={label}>
            Email address *
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="your@email.com"
            className={field}
          />
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="cf-subject" className={label}>
          Subject
        </label>
        <input
          id="cf-subject"
          name="subject"
          type="text"
          placeholder="What's this about?"
          className={field}
        />
      </div>

      <div className="mt-6">
        <label htmlFor="cf-message" className={label}>
          Message *
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={5}
          placeholder="Tell me about your project, idea or opportunity..."
          className={cn(field, "resize-y")}
        />
      </div>

      {/* Honeypot: hidden from people, bots fill it in */}
      <input
        type="text"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-accent-solid px-5 text-sm font-medium text-on-accent transition duration-300 enabled:hover:shadow-lg enabled:hover:brightness-110 motion-safe:enabled:hover:-translate-y-0.5 disabled:opacity-60"
      >
        <Send
          className="size-4 transition-transform motion-safe:group-enabled:group-hover:-translate-y-0.5 motion-safe:group-enabled:group-hover:translate-x-1"
          aria-hidden="true"
        />
        {status === "sending" ? "Sending..." : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="mt-4 min-h-6 text-sm">
        {status === "success" && (
          <span className="text-accent">Thank you! Your message has been sent.</span>
        )}
        {status === "error" && (
          <span className="text-muted">
            Something went wrong. Please email me directly at{" "}
            <a href={`mailto:${site.email}`} className="text-accent underline">
              {site.email}
            </a>
            .
          </span>
        )}
      </p>
    </form>
  );
}