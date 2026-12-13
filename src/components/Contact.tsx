import { contact } from "@/data/site";
import { AskQuestions } from "./AskQuestions";
import { ContactForm } from "./ContactForm";

const row = "flex flex-wrap justify-between gap-x-4 gap-y-1 border-t border-border py-4";
const link = "transition-colors hover:text-accent";

export function Contact() {
  return (
    <section id="contact" className="wrap section grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-[clamp(40px,6vw,80px)]">
      <div className="grid gap-5" data-reveal>
        <p className="eyebrow">05 · Contact</p>
        <h2 className="font-head text-[clamp(34px,5vw,60px)] font-semibold leading-[1.03] tracking-[-0.035em] [text-wrap:balance]">
          Got a process that eats your team&apos;s week?
        </h2>
        <p className="max-w-[520px] text-lg text-text-2">
          Tell me what it is. I reply within two working days with questions, a rough plan and an honest view of whether AI is the right tool.
        </p>

        <dl className="mt-3 grid">
          <div className={row}>
            <dt className="text-sm text-text-2">Email</dt>
            <dd className="break-all font-medium">
              <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
            </dd>
          </div>
          <div className={row}>
            <dt className="text-sm text-text-2">Phone and WhatsApp</dt>
            <dd className="font-medium">
              <a href={contact.phoneHref} className={link}>{contact.phone}</a>
              <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="ml-3 text-sm text-accent underline underline-offset-2">WhatsApp ↗</a>
            </dd>
          </div>
          <div className={`${row} border-b`}>
            <dt className="text-sm text-text-2">Based in</dt>
            <dd className="font-medium">{contact.location}</dd>
          </div>
        </dl>

        <div className="mt-2 grid gap-2.5">
          <p className="mono">Not ready to write? Ask the agent</p>
          <AskQuestions />
        </div>
      </div>

      <ContactForm />
    </section>
  );
}

export function Footer() {
  const item = "underline underline-offset-2 transition-colors hover:text-accent";
  return (
    <footer className="wrap">
      <div className="flex flex-wrap justify-between gap-x-7 gap-y-4 border-t border-border py-7 text-sm text-text-2 max-md:pb-24">
        <p>© 2026 {contact.name}</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 md:pr-28">
          <li><a href={contact.github} target="_blank" rel="noreferrer" className={item}>GitHub</a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noreferrer" className={item}>LinkedIn</a></li>
          <li><a href={contact.kaggle} target="_blank" rel="noreferrer" className={item}>Kaggle</a></li>
          <li><a href={contact.cv} download className={item}>Download CV</a></li>
        </ul>
      </div>
    </footer>
  );
}
