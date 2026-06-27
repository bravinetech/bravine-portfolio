"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FiSend } from "react-icons/fi";
import { profile } from "@/lib/data";
import SocialLinks from "./SocialLinks";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
const emailjsConfigured = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY);

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;

    if (!emailjsConfigured) {
      const data = new FormData(form);
      const subject = encodeURIComponent(
        String(data.get("subject") || "Portfolio enquiry"),
      );
      const body = encodeURIComponent(
        `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`,
      );
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    try {
      setStatus("sending");
      await emailjs.sendForm(SERVICE_ID!, TEMPLATE_ID!, form, {
        publicKey: PUBLIC_KEY!,
      });
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="mx-auto max-w-xl">
      <p className="mb-8 text-center leading-relaxed text-muted">
        I&apos;m currently open to new opportunities and collaborations. Whether
        you have a question or just want to say hi, my inbox is always open.
      </p>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <input
            type="text"
            name="name"
            required
            placeholder="Name"
            className="rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
          />
          <input
            type="email"
            name="email"
            required
            placeholder="Email"
            className="rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          className="w-full rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
        />
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Message"
          className="w-full resize-y rounded-md border border-border bg-card px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 disabled:opacity-60"
        >
          <FiSend className="h-4 w-4" />
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        <p className="min-h-5 text-center text-sm" aria-live="polite">
          {status === "success" && (
            <span className="text-green-500">
              Thanks! Your message has been sent.
            </span>
          )}
          {status === "error" && (
            <span className="text-red-500">
              Something went wrong. Please email me directly.
            </span>
          )}
        </p>
      </form>

      <div className="mt-8 flex justify-center">
        <SocialLinks />
      </div>
    </div>
  );
}
