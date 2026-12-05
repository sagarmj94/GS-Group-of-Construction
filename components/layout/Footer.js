import Link from "next/link";
import { company } from "@/lib/data/company";
import Logo from "@/components/layout/Logo";

export default function Footer() {
  return (
    <footer className="bg-primary text-on-primary">
      <div className="container-page section-pad">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4 lg:col-span-1">
            <Logo tone="dark" showLink={false} />
            <p className="font-body text-body-md text-surface-container-high text-pretty">
              Commercial construction, architectural residences, and civil
              infrastructure delivered with engineering precision.
            </p>
          </div>

          <div>
            <h2 className="mb-4 font-label text-label-lg">Company</h2>
            <ul className="space-y-3">
              {company.footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch
                    className="font-body text-body-md text-surface-container-high transition-colors duration-120 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-label text-label-lg">Services</h2>
            <ul className="space-y-3">
              {company.footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    prefetch
                    className="font-body text-body-md text-surface-container-high transition-colors duration-120 hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-label text-label-lg">Headquarters</h2>
            <ul className="space-y-3 font-body text-body-md text-surface-container-high">
              <li>{company.address.full}</li>
              <li>
                <a href={company.phoneHref} className="hover:text-accent">
                  {company.phone}
                </a>
              </li>
              <li>
                <a href={company.emailHref} className="hover:text-accent">
                  {company.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-body text-body-sm text-surface-container-high">
            © 2026 {company.legalName} All rights reserved.
          </p>
          <p className="font-mono text-mono-md text-surface-container-high">
            {company.license}
          </p>
        </div>
      </div>
    </footer>
  );
}
