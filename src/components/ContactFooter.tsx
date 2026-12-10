import {
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { NamuHejoLogo } from "@/components/NamuHejoLogo";
import type { SiteInfo } from "@/types/landing";

interface ContactFooterProps {
  site: SiteInfo;
}

export function ContactFooter({ site }: ContactFooterProps) {
  const { contact } = site;

  return (
    <footer
      id="kontak"
      className="border-t border-border bg-foreground pb-24 pt-16 text-on-dark-muted md:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-5">
            <NamuHejoLogo inverted />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#EFECE4]">
              {site.tagline}
            </p>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-on-dark-muted">
              Destinasi glamping tepi sungai di Pangalengan, Bandung untuk
              liburan keluarga, komunitas, dan acara perusahaan.
            </p>
          </div>

          {/* Official Contact Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[20px] border border-white/12 bg-white/5 p-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-on-dark-accent"
                  aria-hidden="true"
                />
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Lokasi Glamping
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-dark-muted">
                    {contact.address}
                  </p>
                  {contact.maps_url && (
                    <a
                      href={contact.maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-on-dark-accent underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                    >
                      <span>Buka Petunjuk Google Maps</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="rounded-[20px] border border-white/12 bg-white/5 p-5">
              <h2 className="text-sm font-semibold text-white">
                Hubungi Tim Marketing
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`https://wa.me/${contact.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 text-[#EFECE4] transition-colors hover:text-on-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                  >
                    <Phone
                      className="h-4 w-4 shrink-0 text-on-dark-accent"
                      aria-hidden="true"
                    />
                    <span>+{contact.whatsapp}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex min-h-[36px] items-center gap-2.5 text-[#EFECE4] transition-colors hover:text-on-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-on-dark-accent"
                      aria-hidden="true"
                    />
                    <span>{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 text-[#EFECE4] transition-colors hover:text-on-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                  >
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-4 w-4 shrink-0 text-on-dark-accent"
                      aria-hidden="true"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    <span>@{contact.instagram_handle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={contact.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-2.5 text-[#EFECE4] transition-colors hover:text-on-dark-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-on-dark-accent"
                  >
                    <Globe
                      className="h-4 w-4 shrink-0 text-on-dark-accent"
                      aria-hidden="true"
                    />
                    <span>page.namuhejo.id</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-on-dark-muted sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {site.brand_name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Pulosari · Pangalengan · Kabupaten Bandung</p>
        </div>
      </div>
    </footer>
  );
}
