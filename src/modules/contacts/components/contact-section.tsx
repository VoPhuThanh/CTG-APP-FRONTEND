import type { PublicContact } from '@/modules/contacts/types/contact.types';
import { getSafeGoogleMapEmbedUrl } from '@/modules/contacts/utils/google-map';
import { Reveal } from '@/shared/components/motion/reveal';

import { ContactForm, type ContactFormLabels } from './contact-form';

export type ContactSectionLabels = {
  title: string;
  mapTitle: string;
  address: string;
  hotline: string;
  email: string;
  contactUnavailable: string;
  mapUnavailable: string;
  form: ContactFormLabels;
};

type ContactSectionProps = {
  contact: PublicContact | null;
  localizedAddress: string;
  labels: ContactSectionLabels;
};

type ContactMapProps = {
  embedUrl?: string | null;
  title: string;
  unavailableText: string;
};

export function ContactMap({
  embedUrl,
  title,
  unavailableText,
}: Readonly<ContactMapProps>) {
  const safeEmbedUrl = getSafeGoogleMapEmbedUrl(embedUrl);

  if (!safeEmbedUrl) {
    return (
      <div className="flex h-72 items-center justify-center border border-slate-200 bg-slate-100 px-6 text-center font-body text-base font-normal leading-6 text-slate-600">
        {unavailableText}
      </div>
    );
  }

  return (
    <iframe
      src={safeEmbedUrl}
      title={title}
      loading="lazy"
      allowFullScreen
      referrerPolicy="no-referrer-when-downgrade"
      className="h-72 w-full border-0"
    />
  );
}

export function ContactSection({
  contact,
  localizedAddress,
  labels,
}: Readonly<ContactSectionProps>) {
  const telephoneHref = contact
    ? `tel:${contact.hotline.replace(/[^\d+]/g, '')}`
    : null;

  return (
    <section className="bg-white px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1170px]">
        <Reveal direction="up" distance={28}>
          <h2 className="font-condensed text-center text-[32px] leading-tight font-bold text-[#454545] uppercase">
            {labels.title}
          </h2>
        </Reveal>

        <div className="mt-9 grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal direction="left" distance={28}>
            <div>
              <ContactMap
                embedUrl={contact?.googleMapEmbedUrl}
                title={labels.mapTitle}
                unavailableText={labels.mapUnavailable}
              />

              {contact ? (
                <div className="mt-6 font-body text-base font-normal leading-6 text-[#454545]">
                  <div>
                    <h3 className="font-condensed font-bold uppercase">
                      {labels.address}
                    </h3>
                    <p className="mt-1 whitespace-pre-line">
                      {localizedAddress}
                    </p>
                  </div>

                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <h3 className="font-condensed font-bold uppercase">
                        {labels.hotline}
                      </h3>
                      <a
                        href={telephoneHref ?? undefined}
                        className="mt-1 inline-flex text-[#a50000] transition-colors hover:text-[#870000]"
                      >
                        {contact.hotline}
                      </a>
                    </div>

                    <div>
                      <h3 className="font-condensed font-bold uppercase">
                        {labels.email}
                      </h3>
                      <a
                        href={`mailto:${contact.email}`}
                        className="mt-1 inline-flex break-all text-[#a50000] transition-colors hover:text-[#870000]"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="mt-6 border-l-4 border-slate-300 bg-slate-50 px-4 py-3 font-body text-base font-normal leading-6 text-slate-600">
                  {labels.contactUnavailable}
                </p>
              )}
            </div>
          </Reveal>

          <Reveal direction="right" distance={28} delay={0.08}>
            <ContactForm labels={labels.form} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
