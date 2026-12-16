import { Link } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import logoImg from '../../assets/images/techwave-logo.png';
import { COMPANY, NAV_LINKS } from '../../data/siteConfig';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {

  return (
    <footer className="border-t border-white/10 bg-[#123B70] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-block rounded-lg bg-white px-3.5 py-2 shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
              aria-label={`${COMPANY.name} — Home`}
            >
              <img
                src={logoImg}
                alt="Techwave Enterprises — Powering Your Industry"
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
              {COMPANY.description}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07832]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center text-sm text-white/80 transition-colors duration-200 hover:text-[#F07832]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07832]">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="group inline-flex items-center gap-3 text-white/85 transition-colors duration-200 hover:text-[#F07832]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#F07832] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{COMPANY.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.emailHref}
                  className="group inline-flex items-center gap-3 text-white/85 transition-colors duration-200 hover:text-[#F07832] break-all"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#F07832] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 text-white/85 transition-colors duration-200 hover:text-[#F07832]"
                >
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-[#F07832] transition-transform duration-200 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>WhatsApp Inquiry</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-7 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY.name}. All rights reserved.
          </p>
          <p className="font-medium text-white/75">{COMPANY.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
