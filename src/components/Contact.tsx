import { contact } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { ShaderCanvas } from "./ShaderCanvas";

const link = "font-medium underline decoration-border underline-offset-4 transition-colors hover:decoration-accent";

export function Contact() {
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <ShaderCanvas intensity={0.35} className="-z-10" />
      <div className="wrap grid items-start gap-12 py-[clamp(72px,8vw,112px)] xl:grid-cols-[1fr_minmax(0,580px)] xl:gap-20">
        <div data-reveal>
          <p className="eyebrow"><span>08</span>Contact</p>
          <h2 className="mt-5 font-head text-[clamp(38px,5vw,60px)] font-semibold leading-[1.03] tracking-[-0.035em] [text-wrap:balance]">
            Got a process that eats your team&apos;s week?
          </h2>
          <p className="mt-5 max-w-[520px] text-lg text-text-2">
            Tell me what it is. I reply within two working days with questions, a rough plan and an honest view of whether AI is the right tool.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href={contact.whatsapp} target="_blank" rel="noreferrer" className="btn btn-primary max-sm:w-full">
              <Icon name="message-circle" size={18} />
              Message me on WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="btn max-sm:w-full">
              <Icon name="mail" size={18} />
              Send an email
            </a>
          </div>

          <ul className="mt-10">
            <li className="grid grid-cols-[18px_1fr] items-center gap-x-4 gap-y-1 border-t border-border py-[18px] sm:grid-cols-[18px_180px_1fr]">
              <Icon name="mail" size={18} className="text-accent" />
              <span className="text-sm text-text-2">Email</span>
              <a href={`mailto:${contact.email}`} className={`${link} break-all max-sm:col-start-2`}>{contact.email}</a>
            </li>
            <li className="grid grid-cols-[18px_1fr] items-center gap-x-4 gap-y-1 border-t border-border py-[18px] sm:grid-cols-[18px_180px_1fr]">
              <Icon name="phone" size={18} className="text-accent" />
              <span className="text-sm text-text-2">Phone and WhatsApp</span>
              <a href={contact.phoneHref} className={`${link} max-sm:col-start-2`}>{contact.phone}</a>
            </li>
            <li className="grid grid-cols-[18px_1fr] items-center gap-x-4 gap-y-1 border-t border-border py-[18px] sm:grid-cols-[18px_180px_1fr]">
              <Icon name="code" size={18} className="text-accent" />
              <span className="text-sm text-text-2">GitHub</span>
              <span className="flex flex-wrap gap-x-3 max-sm:col-start-2">
                <a href={contact.github} target="_blank" rel="noreferrer" className={link}>MahmouddGado</a>
                <span className="text-text-3" aria-hidden="true">·</span>
                <a href={contact.githubLab} target="_blank" rel="noreferrer" className={link}>MahmouddSalama</a>
              </span>
            </li>
            <li className="grid grid-cols-[18px_1fr] items-center gap-x-4 gap-y-1 border-t border-border py-[18px] sm:grid-cols-[18px_180px_1fr]">
              <Icon name="map-pin" size={18} className="text-accent" />
              <span className="text-sm text-text-2">Based in</span>
              <span className="font-medium max-sm:col-start-2">{contact.location}</span>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-x-7 gap-y-4 border-t border-border py-8 pb-28 text-sm text-text-2 sm:pb-8">
        <p>© 2026 {contact.name}</p>
        <ul className="flex flex-wrap gap-x-7 gap-y-3 sm:pr-36">
          <li><a href={contact.github} target="_blank" rel="noreferrer" className="hover:text-text">GitHub</a></li>
          <li><a href={contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-text">LinkedIn</a></li>
          <li><a href={contact.kaggle} target="_blank" rel="noreferrer" className="hover:text-text">Kaggle</a></li>
          <li><a href={contact.cv} download className="hover:text-text">Download CV</a></li>
        </ul>
      </div>
    </footer>
  );
}
