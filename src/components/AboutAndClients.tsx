import { Check, Download, FileCheck2, Mail, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  ASSOCIATED_CLIENTS,
  COMPANY_INFO,
  LEADERSHIP_TEAM,
  MEDIA_SLOTS,
} from '../data/daniaData';
import { SafeImage } from './SafeImage';
import { Reveal } from './MotionPrimitives';

export function AboutAndClients() {
  return (
    <section id="about" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Associated Brands Grid — Mirrors Astley's clean client trust wall */}
        <div className="border-b border-slate-200 pb-16">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-medium text-[#009FE3]">Associated With</p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0B111A] sm:text-3xl">
                  Trusted by India&rsquo;s marquee national and regional brands.
                </h2>
              </div>
              <p className="text-xs font-medium text-slate-500">
                Long-term execution partner across FMCG, Apparel, Cement &amp; Telecom
              </p>
            </div>
          </Reveal>

          {/* Dynamic Infinite Brand Marquee */}
          <div className="relative mt-8 overflow-hidden border-y border-slate-200 bg-[#F4F6F8]/70 py-3.5">
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />
            <motion.div
              animate={{ x: ['0%', '-50%'] }}
              transition={{ duration: 28, ease: 'linear', repeat: Infinity }}
              className="flex w-max items-center gap-8 whitespace-nowrap"
            >
              {[...ASSOCIATED_CLIENTS, ...ASSOCIATED_CLIENTS].map((client, index) => (
                <div key={`${client.name}-${index}`} className="flex items-center gap-3">
                  <span className="font-display text-sm font-bold tracking-tight text-[#0B111A]">
                    {client.name}
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 ring-1 ring-slate-200">
                    {client.sector}
                  </span>
                  <span aria-hidden="true" className="text-slate-300">
                    •
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {ASSOCIATED_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="flex flex-col justify-between bg-white px-6 py-6 transition-colors hover:bg-[#F4F6F8]"
              >
                <p className="font-display text-lg font-bold tracking-tight text-[#0B111A]">
                  {client.name}
                </p>
                <p className="mt-2 text-xs text-slate-500">
                  <span>{client.sector}</span>
                  {client.subBrands && (
                    <>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span className="text-slate-700">{client.subBrands}</span>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Meet Our Leadership — Founder & CEO Showcase */}
        <div id="leadership" className="border-b border-slate-200 py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#009FE3]">Meet Our Leadership</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                Two generations driving craft, technology, and nationwide scale.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Built on three decades of founding trust and propelled forward by modern digital
              print automation, disciplined project supervision, and pan-India execution.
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
                className="group flex flex-col overflow-hidden border border-slate-200 bg-[#F4F6F8] transition-shadow duration-300 hover:shadow-xl hover:shadow-slate-900/5"
              >
                {/* Portrait frame using object-top to ensure clean headshot framing */}
                <div className="relative aspect-[4/4] w-full overflow-hidden bg-[#0B111A] sm:aspect-[4/3.6]">
                  <SafeImage
                    src={leader.photo}
                    alt={leader.photoAlt}
                    fallbackTitle={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B111A]/85 via-[#0B111A]/35 to-transparent"
                  />
                  <div className="absolute right-6 bottom-5 left-6 text-white">
                    <p className="text-xs font-medium text-[#009FE3]">{leader.tenureLabel}</p>
                    <h3 className="mt-0.5 font-display text-2xl font-bold tracking-tight text-white">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-slate-200">{leader.title}</p>
                  </div>
                </div>

                {/* Rich editorial bio & focus areas */}
                <div className="flex flex-1 flex-col justify-between bg-white p-6 sm:p-8">
                  <div>
                    <blockquote className="text-base font-medium leading-relaxed text-[#0B111A]">
                      &ldquo;{leader.quote}&rdquo;
                    </blockquote>

                    <div className="mt-5 space-y-3.5 text-sm leading-relaxed text-slate-600">
                      {leader.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-5">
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

                  {leader.directContact && (
                    <div className="mt-6 flex flex-wrap items-center gap-5 border-t border-slate-100 pt-5 text-xs">
                      <a
                        href={`tel:${leader.directContact.phoneHref}`}
                        className="inline-flex items-center gap-2 font-mono font-semibold text-[#0B111A] tabular-nums hover:text-[#009FE3]"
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
        <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[#009FE3]">About Dania Advertising</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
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
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-md bg-[#0B111A] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#009FE3]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Company Profile (PDF)
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center text-sm font-semibold text-[#0B111A] underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#009FE3] hover:decoration-[#009FE3]"
              >
                Request Vendor Registration Pack
              </a>
            </div>
          </div>

          {/* Corporate Registration & Procurement Compliance Card */}
          <div className="border border-slate-200 bg-[#F4F6F8] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center gap-3">
              <FileCheck2 className="h-5 w-5 text-[#009FE3]" aria-hidden="true" />
              <h3 className="font-display text-lg font-bold tracking-tight text-[#0B111A]">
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
                <dd className="font-semibold text-[#0B111A]">{COMPANY_INFO.name}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Headquarters</dt>
                <dd className="font-semibold text-[#0B111A]">{COMPANY_INFO.location}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Industry Tenure</dt>
                <dd className="font-mono font-semibold text-[#0B111A] tabular-nums">
                  {COMPANY_INFO.experienceYears}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">GSTIN</dt>
                <dd className="font-mono font-semibold text-[#0B111A] tabular-nums">
                  {COMPANY_INFO.gstin}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">PAN</dt>
                <dd className="font-mono font-semibold text-[#0B111A] tabular-nums">
                  {COMPANY_INFO.pan}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 py-3.5">
                <dt className="text-slate-500">Official Website</dt>
                <dd className="font-mono text-xs font-semibold text-[#009FE3]">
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
