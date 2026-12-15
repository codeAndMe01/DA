import { Download } from 'lucide-react';
import { COMPANY_INFO, MEDIA_SLOTS, SECTORS, SERVICE_PILLARS } from '../data/daniaData';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  return (
    <footer className="bg-[#0A0E14] text-slate-300">
      <div className="led-edge" aria-hidden="true" />
      <div className="wrap pt-16 pb-[calc(3rem+env(safe-area-inset-bottom))] lg:pt-24">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & credentials */}
          <div className="col-span-2 lg:col-span-4">
            <a href="#top" aria-label="Dania Advertising home">
              <BrandLogo inverted />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              End-to-end signage fabrication, large-format digital printing, retail branding, and
              pan-India OOH execution. Based in {COMPANY_INFO.location} with{' '}
              {COMPANY_INFO.experienceYears} of industry leadership.
            </p>
            <div className="mt-6 space-y-1 text-xs text-slate-400 tabular-nums">
              <p>GSTIN: {COMPANY_INFO.gstin}</p>
              <p>PAN: {COMPANY_INFO.pan}</p>
            </div>
            <a
              href={MEDIA_SLOTS.companyProfilePdf}
              download="Dania_Advertising_Company_Profile.pdf"
              className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#009FE3] hover:text-white"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download Company Profile (PDF)
            </a>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Services</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_PILLARS.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-slate-400 transition-colors hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Sectors */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white">Sectors</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SECTORS.map((sector) => (
                <li key={sector.id}>
                  <a href="#sectors" className="text-slate-400 transition-colors hover:text-white">
                    {sector.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="col-span-2 lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white">Contact Lucknow HQ</h3>
            <div className="mt-4 space-y-4 text-sm">
              {COMPANY_INFO.contacts.map((person) => (
                <div key={person.name}>
                  <p className="font-semibold text-white">{person.name}</p>
                  <a
                    href={`tel:${person.phoneHref}`}
                    className="block text-xs text-slate-400 tabular-nums hover:text-[#009FE3]"
                  >
                    {person.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${person.email}`}
                    className="block text-xs text-slate-400 hover:text-[#009FE3]"
                  >
                    {person.email}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Quiet copyright bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            {COMPANY_INFO.location} <span aria-hidden="true" className="mx-2">·</span>
            UP East, UP West &amp; PAN India
          </p>
        </div>
      </div>
    </footer>
  );
}
