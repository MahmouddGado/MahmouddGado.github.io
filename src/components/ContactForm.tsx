"use client";

import { useEffect, useState } from "react";
import { contact, needOptions, type Plan } from "@/data/site";
import { Icon } from "./Icon";

// With a Web3Forms access key the form sends straight to the inbox.
// Without one it opens the visitor's email app with the message filled in.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";

type Errors = { name?: string; email?: string; message?: string };
type Status = { kind: "idle" | "sending" | "ok" | "bad"; text?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Add your name so I know who is writing.";
  if (!v.email.trim()) e.email = "Add your email so I can reply.";
  else if (!EMAIL.test(v.email.trim())) e.email = "That email doesn't look complete. Check it and try again.";
  if (v.message.trim().length < 10) e.message = "Add a sentence or two about what you need.";
  return e;
}

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", need: needOptions[0], message: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  // The planner hands over the chosen problem, so the visitor doesn't type it twice.
  useEffect(() => {
    const onPlan = (e: Event) => {
      const plan = (e as CustomEvent<Plan>).detail;
      setValues((v) => ({ ...v, need: plan.need, message: v.message.trim() ? v.message : `Our problem: ${plan.label.toLowerCase()}. ${plan.today}\n\n` }));
    };
    window.addEventListener("plan-need", onPlan);
    return () => window.removeEventListener("plan-need", onPlan);
  }, []);

  const set = (k: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));

  const blur = (k: keyof Errors) => () => setErrors((e) => ({ ...e, [k]: validate(values)[k] }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = (Object.keys(found) as (keyof Errors)[])[0];
    if (first) {
      document.getElementById(`cf-${first}`)?.focus();
      return;
    }
    if (values.company) return; // honeypot: a person never fills this field

    const subject = `Portfolio enquiry: ${values.need}`;

    if (!ACCESS_KEY) {
      const body = `${values.message.trim()}\n\nFrom: ${values.name.trim()} <${values.email.trim()}>\nNeed: ${values.need}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "ok", text: "Your email app should now be open with the message ready. Press send there to reach me." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          name: values.name.trim(),
          email: values.email.trim(),
          need: values.need,
          message: values.message.trim(),
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (!res.ok || !data.success) throw new Error("rejected");
      setStatus({ kind: "ok", text: "Message sent. I'll reply to your email within two working days." });
      setValues((v) => ({ ...v, name: "", email: "", message: "" }));
    } catch {
      setStatus({ kind: "bad", text: `The message didn't send. Try again, or email me directly at ${contact.email}.` });
    }
  };

  const field = "w-full rounded-lg border bg-bg px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-text-3 hover:border-text-3 focus-visible:border-accent focus-visible:ring-1 focus-visible:ring-accent";

  return (
    <form onSubmit={submit} noValidate className="grid gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-9" data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
      <h3 className="font-head text-[28px] font-semibold tracking-[-0.02em]">Start a project</h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="cf-name" className="text-sm font-medium">Your name</label>
          <input id="cf-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} onBlur={blur("name")} placeholder="Sara Ahmed" aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} className={`${field} ${errors.name ? "border-danger" : "border-border"}`} />
          {errors.name && <p id="cf-name-err" className="text-[13px] text-danger">{errors.name}</p>}
        </div>
        <div className="grid gap-2">
          <label htmlFor="cf-email" className="text-sm font-medium">Email</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" value={values.email} onChange={set("email")} onBlur={blur("email")} placeholder="you@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} className={`${field} ${errors.email ? "border-danger" : "border-border"}`} />
          {errors.email && <p id="cf-email-err" className="text-[13px] text-danger">{errors.email}</p>}
        </div>
      </div>

      <fieldset className="min-w-0">
        <legend className="text-sm font-medium">What do you need?</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {needOptions.map((option) => (
            <label key={option} className="cursor-pointer">
              <input type="radio" name="need" value={option} checked={values.need === option} onChange={set("need")} className="peer sr-only" />
              <span className="block rounded-lg border border-border bg-bg px-3.5 py-[9px] text-sm text-text-2 transition-colors hover:border-text-3 peer-checked:border-accent peer-checked:bg-accent peer-checked:font-semibold peer-checked:text-accent-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-2">
        <label htmlFor="cf-message" className="text-sm font-medium">Tell me about it</label>
        <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={set("message")} onBlur={blur("message")} placeholder="What takes too long today, and who does it?" aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} className={`${field} min-h-[140px] resize-y leading-normal ${errors.message ? "border-danger" : "border-border"}`} />
        {errors.message && <p id="cf-message-err" className="text-[13px] text-danger">{errors.message}</p>}
      </div>

      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="cf-company">Company website</label>
        <input id="cf-company" name="company" tabIndex={-1} autoComplete="off" value={values.company} onChange={set("company")} />
      </div>

      <button type="submit" disabled={status.kind === "sending"} className="btn btn-primary h-[54px] w-full disabled:cursor-progress disabled:opacity-60">
        {status.kind === "sending" ? "Sending" : "Send message"}
        <Icon name="send" size={18} />
      </button>

      <p role="status" className={status.text ? `rounded-lg border bg-surface-2 px-4 py-3.5 text-[15px] ${status.kind === "bad" ? "border-danger" : "border-accent"}` : "sr-only"}>
        {status.text}
      </p>

      <p className="text-[13px] text-text-3">Your message goes straight to my inbox. No newsletter, no tracking.</p>
    </form>
  );
}
