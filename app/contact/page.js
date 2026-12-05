import ContactForm from "@/components/contact/ContactForm";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import PageHero from "@/components/ui/PageHero";
import { company } from "@/lib/data/company";

export const metadata = {
  title: "Contact Us",
  description:
    "Reach GS Group of Construction headquarters in Austin for estimates, project inquiries, and direct line support.",
  alternates: { canonical: "/contact" },
};

const contactItems = [
  {
    icon: "location_on",
    label: "Office Address",
    value: company.address.full,
  },
  {
    icon: "call",
    label: "Phone Number",
    value: company.phone,
    href: company.phoneHref,
  },
  {
    icon: "mail",
    label: "Email Address",
    value: company.email,
    href: company.emailHref,
  },
  {
    icon: "schedule",
    label: "Office Hours",
    value: company.hours,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Talk With Our Pre-Construction Team"
        description="Reach headquarters for estimates, schedule a consultation, or message us on WhatsApp for faster field coordination."
      />

      <section className="section-pad bg-surface">
        <div className="container-page grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-8 lg:col-span-5">
            <div>
              <h2 className="font-headline text-headline-md text-on-surface">
                Headquarters & Direct Lines
              </h2>
              <ul className="mt-6 space-y-5">
                {contactItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <Icon
                      name={item.icon}
                      className="shrink-0 text-warning text-headline-sm"
                    />
                    <div>
                      <p className="font-label text-label-lg text-on-surface">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="font-body text-body-md text-on-surface-variant hover:text-accent"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="font-body text-body-md text-on-surface-variant">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md bg-primary p-6 text-on-primary">
              <h3 className="font-headline text-headline-sm">
                Message Us on WhatsApp
              </h3>
              <p className="mt-2 font-body text-body-md text-surface-container-high">
                For urgent site logistics and estimate follow-ups during office
                hours.
              </p>
              <Button
                href={company.whatsapp}
                variant="success"
                className="mt-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="chat" className="text-title-lg" />
                Open WhatsApp
              </Button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-outline-variant bg-surface-container-low">
        <div className="container-page">
          <h2 className="font-headline text-headline-lg text-on-surface">
            Visit Our Austin Headquarters
          </h2>
          <div className="mt-6 overflow-hidden rounded-md border border-outline-variant bg-surface">
            <div className="flex min-h-[280px] items-center justify-center bg-surface-container p-8 text-center">
              <div>
                <Icon name="location_on" className="text-accent text-headline-lg" />
                <p className="mt-3 font-label text-label-lg text-on-surface">
                  GS Group of Construction HQ
                </p>
                <p className="mt-1 font-body text-body-md text-on-surface-variant">
                  {company.address.full}
                </p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address.full)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex font-label text-label-lg text-accent"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
