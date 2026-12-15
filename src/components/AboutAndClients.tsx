import { Check, Download, FileCheck2, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  ASSOCIATED_CLIENTS,
  COMPANY_INFO,
  LEADERSHIP_TEAM,
  MEDIA_SLOTS,
} from '../data/daniaData';
import { SafeImage } from './SafeImage';
import { Reveal } from './MotionPrimitives';

export function AboutAndClients() {
  const [openBio, setOpenBio] = useState<string | null>(null);

  return (
    <section id="about" className="section bg-white">
      <div className="wrap">
        {/* Associated Brands Grid — Mirrors Astley's clean client trust wall */}
        <div className="pb-16 lg:pb-28">
          <div className="section-head">
            <h2 className="h2">Brands that trust us with their name.</h2>
            <p className="lede">Long-term execution partner across FMCG, apparel, cement and telecom.</p>
          </div>

          <ul className="mt-10 grid grid-cols-2 border-t border-l border-slate-200 lg:mt-14 lg:grid-cols-3">
            {ASSOCIATED_CLIENTS.map((client, i) => (
              <li
                key={client.name}
                className={`border-r border-b border-slate-200 p-4 lg:p-8 ${
                  i === ASSOCIATED_CLIENTS.length - 1 && ASSOCIATED_CLIENTS.length % 2 ? 'col-span-2 lg:col-span-1' : ''
                }`}
              >
                <p className="font-display text-base font-semibold leading-snug tracking-tight [font-stretch:112%] lg:text-xl">
                  {client.name}
                </p>
                <p className="mt-2 text-xs text-slate-500 lg:text-sm">
                  {client.subBrands ? `${client.sector}: ${client.subBrands.replaceAll(' · ', ', ')}` : client.sector}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {/* Meet Our Leadership — Founder & CEO Showcase */}
        <div id="leadership" className="border-y border-slate-200 py-16 lg:py-28">
          <div className="section-head">
            <h2 className="h2">Two generations of craft and scale.</h2>
            <p className="lede">
              Founding trust built over three decades, now driven by modern print automation and
              pan-India execution.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            {LEADERSHIP_TEAM.map((leader, idx) => (
              <motion.article
                key={leader.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col overflow-hidden rounded-2xl bg-[#F3F4F6]"
              >
                {/* Portrait frame using object-top to ensure clean headshot framing */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0A0E14] sm:aspect-[4/4]">
                  <SafeImage
                    src={leader.photo}
                    alt={leader.photoAlt}
                    fallbackTitle={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/65 to-transparent"
                  />
                  <div className="absolute right-6 bottom-5 left-6 text-white">
                    <p className="text-xs font-medium text-sky-300">{leader.tenureLabel}</p>
                    <h3 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-white">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-slate-200">{leader.title}</p>
                  </div>
                </div>

                {/* Rich editorial bio & focus areas */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-8">
                  <div>
                    <blockquote className="text-base font-medium leading-relaxed text-[#0A0E14]">
                      &ldquo;{leader.quote}&rdquo;
                    </blockquote>

                    <button
                      type="button"
                      onClick={() => setOpenBio(openBio === leader.id ? null : leader.id)}
                      aria-expanded={openBio === leader.id}
                      className="mt-3 min-h-11 cursor-pointer text-sm font-semibold text-[#00719F] underline underline-offset-4 sm:hidden"
                    >
                      {openBio === leader.id ? 'Show less' : 'Read full profile'}
                    </button>

                    <div className={`${openBio === leader.id ? 'block' : 'hidden'} sm:block`}>
                    <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600">
                      {leader.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-slate-200 pt-5">
                      <p className="text-xs font-semibold text-slate-500">Leadership Focus</p>
                      <ul className="mt-3 space-y-2">
                        {leader.focusAreas.map((area) => (
                          <li
                            key={area}
                            className="flex items-start gap-2.5 text-sm text-slate-800"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]"
                              aria-hidden="true"
                            />
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    </div>
                  </div>

                  {leader.directContact && (
                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5 text-xs">
                      <a
                        href={`tel:${leader.directContact.phoneHref}`}
                        className="inline-flex items-center gap-2 font-semibold text-[#0A0E14] tabular-nums hover:text-[#009FE3]"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#009FE3]" aria-hidden="true" />
                        {leader.directContact.phoneDisplay}
                      </a>
                      <a
                        href={`mailto:${leader.directContact.email}`}
                        className="inline-flex items-center gap-2 font-medium text-slate-600 hover:text-[#009FE3]"
                      >
                        <Mail className="h-3.5 w-3.5 text-[#009FE3]" aria-hidden="true" />
                        {leader.directContact.email}
                      </a>
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* About Dania Advertising & Corporate Vendor Credentials */}
        <div className="mt-16 grid grid-cols-1 items-start gap-10 lg:mt-28 lg:gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="mt-2 h2">
              Three decades helping brands take a decisive leap forward.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Based in {COMPANY_INFO.location}, Dania Advertising brings {COMPANY_INFO.experienceYears}{' '}
              of hands-on expertise in outdoor and indoor brand advertising. We print on any
              commercial media—from front-lit and backlit flex to laminated and reflective
              vinyl—and back every print run with structural fabrication and supervised on-site
              installation.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our agency support covers every phase: concept design, artwork adaptation, in-house
              printing, metal and ACP/LED fabrication, fleet dispatch, and final execution across
              Uttar Pradesh and pan-India campaigns.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={MEDIA_SLOTS.companyProfilePdf}
                download="Dania_Advertising_Company_Profile.pdf"
                className="btn btn-dark w-full sm:w-auto"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Company Profile (PDF)
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center text-sm font-semibold text-[#0A0E14] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#009FE3] hover:decoration-[#009FE3]"
              >
                Request Vendor Registration Pack
              </a>
            </div>
          </div>

          {/* Corporate Registration & Procurement Compliance Card */}
          <div className="rounded-2xl bg-[#F3F4F6] p-5 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-5 w-5 text-[#009FE3]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0A0E14]">
                Corporate &amp; Vendor Credentials
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Ready for enterprise procurement onboarding, GST invoicing, and multi-state rollout
              contracts.
            </p>

            <dl className="mt-6 divide-y divide-slate-200 border-y border-slate-200 text-sm">
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Registered Entity</dt>
                <dd className="font-semibold text-[#0A0E14]">{COMPANY_INFO.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Headquarters</dt>
                <dd className="font-semibold text-[#0A0E14]">{COMPANY_INFO.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Industry Tenure</dt>
                <dd className="font-semibold text-[#0A0E14] tabular-nums">
                  {COMPANY_INFO.experienceYears}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">GSTIN</dt>
                <dd className="font-semibold text-[#0A0E14] tabular-nums">
                  {COMPANY_INFO.gstin}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">PAN</dt>
                <dd className="font-semibold text-[#0A0E14] tabular-nums">
                  {COMPANY_INFO.pan}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Official Website</dt>
                <dd className="text-xs font-semibold text-[#009FE3]">
                  {COMPANY_INFO.domain}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
