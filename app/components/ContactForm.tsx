"use client";

import { useRef, useState, type FormEvent } from "react";

type Status = "idle" | "sending" | "sent" | "failed";
type Errors = { name?: string; email?: string; details?: string };

const services = [
  "Social media management",
  "Content marketing",
  "Community building",
  "Marketing and brand strategy",
  "A full-time or contract role",
  "Something else",
];

function validate(data: FormData): Errors {
  const value = (key: string) => String(data.get(key) ?? "").trim();
  const errors: Errors = {};
  if (!value("name")) errors.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(value("email")))
    errors.email = "Enter an email address, like name@company.com.";
  if (!value("details")) errors.details = "Add a line or two about what you need.";
  return errors;
}

export default function ContactForm({ endpoint, email }: { endpoint: string; email: string }) {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const data = new FormData(e.currentTarget);
    const found = validate(data);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.current?.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const field = (name: keyof Errors) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });
  const error = (name: keyof Errors) =>
    errors[name] && (
      <p className="form__error" id={`contact-${name}-error`}>
        {errors[name]}
      </p>
    );

  return (
    <form ref={form} className="form" onSubmit={submit} noValidate>
      <div>
        <label htmlFor="contact-name">Your name</label>
        <input {...field("name")} type="text" autoComplete="name" required />
        {error("name")}
      </div>
      <div>
        <label htmlFor="contact-email">Your email</label>
        <input {...field("email")} type="email" autoComplete="email" required />
        {error("email")}
      </div>
      <div>
        <label htmlFor="contact-service">What do you need help with?</label>
        <select id="contact-service" name="service" defaultValue={services[0]}>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="contact-details">What are you building?</label>
        <textarea {...field("details")} rows={5} required />
        {error("details")}
      </div>
      <input type="hidden" name="source" value="portfolio-website" />
      <input className="form__trap" type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn" disabled={status === "sending"}>
        {status === "sending" ? "Sending" : "Send message"}
      </button>
      <p className="form__status" role="status">
        {status === "sent" && "Message sent. I'll reply within 24 to 48 hours."}
        {status === "failed" && `That didn't send. Your message is still here, or email ${email} instead.`}
      </p>
    </form>
  );
}
