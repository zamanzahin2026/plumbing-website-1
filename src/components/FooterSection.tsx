import React from 'react';
import { Linkedin, Instagram, Youtube, Mail, Phone } from 'lucide-react';
import { FOOTER_DATA } from '../data/siteData';
import { BrandLogo } from './ui/Primitives';

export const FooterSection: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-16 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Brand + Social */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <BrandLogo inverted />
            <p className="mt-4 text-[14.5px] leading-[1.65] text-white/75 max-w-[320px]">
              {FOOTER_DATA.blurb}
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrowell Plumbing on LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors duration-200"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrowell Plumbing on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors duration-200"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrowell Plumbing on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors duration-200"
              >
                <Youtube className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hydrowell Plumbing on X"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-accent transition-colors duration-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[15px] font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_DATA.quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-[14px] text-white/75 hover:text-accent-bright transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[15px] font-semibold text-white">Services</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {FOOTER_DATA.services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-[14px] text-white/75 hover:text-accent-bright transition-colors duration-200"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[15px] font-semibold text-white">Contact</h3>
            <ul className="mt-4 flex flex-col gap-3.5">
              <li>
                <a
                  href="tel:+11234567890"
                  className="inline-flex items-center gap-2.5 text-[14px] text-white/80 hover:text-accent-bright transition-colors duration-200"
                >
                  <Phone className="h-4 w-4 text-accent-bright shrink-0" aria-hidden="true" />
                  <span>{FOOTER_DATA.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${FOOTER_DATA.email}`}
                  className="inline-flex items-center gap-2.5 text-[14px] text-white/80 hover:text-accent-bright transition-colors duration-200"
                >
                  <Mail className="h-4 w-4 text-accent-bright shrink-0" aria-hidden="true" />
                  <span>{FOOTER_DATA.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/65">
          <div>{FOOTER_DATA.copyright}</div>
          <div className="flex items-center gap-4">
            <a href="#cta" className="hover:text-white transition-colors">
              Terms and Conditions
            </a>
            <span aria-hidden="true">|</span>
            <a href="#cta" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
