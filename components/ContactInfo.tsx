import type { Dictionary } from "@/lib/i18n/types";
import { contact } from "@/lib/contact";
import SectionReveal from "@/components/ui/SectionReveal";

export default function ContactInfo({
  dict,
}: {
  dict: Dictionary["contact"];
}) {
  return (
    <section
      id="contact"
      className="mx-auto max-w-3xl px-6 py-14 sm:px-12"
    >
      <SectionReveal className="grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="font-heading text-2xl font-medium">
            {dict.heading}
          </h2>
          <div
            className="mt-3.5 leading-relaxed text-muted"
            dangerouslySetInnerHTML={{ __html: dict.body }}
          />
        </div>
        <dl className="flex flex-col gap-3 text-sm">
          <div className="flex gap-2">
            <dt className="font-semibold">{dict.phoneLabel}:</dt>
            <dd>
              <a href={contact.phoneHref} className="text-accent-from">
                {contact.phone}
              </a>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold">{dict.emailLabel}:</dt>
            <dd>
              <a href={`mailto:${contact.email}`} className="text-accent-from">
                {contact.email}
              </a>
            </dd>
          </div>
          <div className="flex gap-2">
            <dt className="font-semibold">{dict.whatsappLabel}:</dt>
            <dd>
              <a
                href={contact.whatsappHref}
                className="text-accent-from"
                target="_blank"
                rel="noopener noreferrer"
              >
                {contact.phone}
              </a>
            </dd>
          </div>
        </dl>
      </SectionReveal>
    </section>
  );
}
