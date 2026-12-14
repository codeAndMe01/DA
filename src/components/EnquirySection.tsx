import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO, SERVICE_PILLARS } from '../data/daniaData';

interface EnquirySectionProps {
  preselectedServiceId: string | null;
  preselectedReferenceNote: string | null;
}

const ILLUMINATION_OPTIONS = [
  'LED / Acrylic Illuminated',
  'Backlit Glowsign (GSB)',
  'Front-Lit / Non-Lit',
  'Indoor Vinyl / Cooler Wrap',
  'Not Sure — Advise Us',
];

const ESTATE_SIZES = [
  'Single Flagship Outlet',
  '2 – 15 Retail Outlets',
  '16 – 50 Multi-City Sites',
  '50+ Regional / PAN India Rollout',
  'Corporate Event / Exhibition Stall',
];

const REGIONS = ['Lucknow', 'UP East', 'UP West', 'UP Complete', 'PAN India'];

export function EnquirySection({
  preselectedServiceId,
  preselectedReferenceNote,
}: EnquirySectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServices, setSelectedServices] = useState<string[]>(['signs-facades']);
  const [illumination, setIllumination] = useState<string>(ILLUMINATION_OPTIONS[0]);
  const [estateSize, setEstateSize] = useState<string>(ESTATE_SIZES[1]);
  const [region, setRegion] = useState<string>('UP East');
  const [estimatedArea, setEstimatedArea] = useState<string>('');
  const [fullName, setFullName] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedServiceId) {
      setSelectedServices((prev) =>
        prev.includes(preselectedServiceId) ? prev : [...prev, preselectedServiceId]
      );
      setStep(1);
      setSubmittedRef(null);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedReferenceNote) {
      setNotes(`Interested in a project similar to: ${preselectedReferenceNote}`);
    }
  }, [preselectedReferenceNote]);

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((item) => item !== id) : prev) : [...prev, id]
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    setErrorMessage('');

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.replace(/\s+/g, '');

    if (!trimmedName) {
      setErrorMessage('Please enter your name so our project supervisor can address you.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid business email address.');
      return;
    }

    if (trimmedPhone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    const refId = `DA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setStep(1);
    setErrorMessage('');
  };

  return (
    <section id="contact" className="border-t border-slate-200 bg-[#F4F6F8] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Direct leadership & operations contacts */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[#009FE3]">Start a Conversation</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
              Tell us about your rollout or signage brief.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {COMPANY_INFO.responseSla} Reach our Lucknow leadership team directly by phone, email,
              or WhatsApp for urgent site surveys and tender quotes.
            </p>

            <div className="mt-8 space-y-4">
              {COMPANY_INFO.contacts.map((person) => (
                <div
                  key={person.name}
                  className="border border-slate-200 bg-white p-5"
                >
                  <p className="font-display text-base font-bold text-[#0B111A]">
                    {person.name}
                  </p>
                  <p className="text-xs text-slate-500">{person.role}</p>

                  <div className="mt-4 flex flex-col gap-2.5 text-sm">
                    <a
                      href={`tel:${person.phoneHref}`}
                      className="inline-flex items-center gap-2.5 font-mono font-medium text-[#0B111A] tabular-nums hover:text-[#009FE3]"
                    >
                      <Phone className="h-4 w-4 text-[#009FE3]" aria-hidden="true" />
                      {person.phoneDisplay}
                    </a>
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex items-center gap-2.5 text-slate-700 hover:text-[#009FE3]"
                    >
                      <Mail className="h-4 w-4 text-[#009FE3]" aria-hidden="true" />
                      {person.email}
                    </a>
                    <a
                      href={person.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex w-fit items-center gap-2 text-xs font-semibold text-[#009FE3] hover:text-[#007DB5]"
                    >
                      <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column: Astley-style 3-step Project Scope Configurator */}
          <div className="border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-7">
            {submittedRef ? (
              <div className="py-8 text-center sm:px-6">
                <CheckCircle2
                  className="mx-auto h-12 w-12 text-[#009FE3]"
                  aria-hidden="true"
                />
                <p className="mt-4 font-mono text-xs font-semibold text-[#009FE3] tabular-nums">
                  Enquiry Reference: {submittedRef}
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#0B111A]">
                  Project brief received
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                  Thank you, <span className="font-semibold text-[#0B111A]">{fullName}</span>. Our
                  estimating team in Lucknow will review your{' '}
                  <span className="font-semibold text-[#0B111A]">{region}</span> scope ({estateSize})
                  and respond within the next business day.
                </p>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                  <a
                    href={`mailto:contact@daniaadvertising.com?subject=${encodeURIComponent(
                      `Project Brief ${submittedRef} — ${companyName || fullName}`
                    )}&body=${encodeURIComponent(
                      `Reference: ${submittedRef}\nServices: ${selectedServices.join(', ')}\nIllumination: ${illumination}\nScale: ${estateSize}\nRegion: ${region}\nEst. Area: ${estimatedArea || 'TBD'}\nPhone: ${phone}\nNotes: ${notes}`
                    )}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#009FE3] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#007DB5]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Send Copy via Email
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="min-h-[44px] cursor-pointer rounded-md border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Start Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Step indicator */}
                <div className="flex items-center justify-between border-b border-slate-200 pb-5">
                  <div>
                    <p className="font-mono text-xs font-medium text-[#009FE3] tabular-nums">
                      Step {step} of 3
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0B111A]">
                      {step === 1 && 'Select Signage & Print Scope'}
                      {step === 2 && 'Rollout Scale & Region'}
                      {step === 3 && 'Your Contact Details'}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {[1, 2, 3].map((dot) => (
                      <span
                        key={dot}
                        className={`h-1.5 w-8 transition-colors ${
                          dot <= step ? 'bg-[#009FE3]' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* STEP 1 */}
                {step === 1 && (
                  <div className="mt-6 space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-[#0B111A]">
                        Which capabilities do you require?
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {SERVICE_PILLARS.map((service) => {
                          const active = selectedServices.includes(service.id);
                          return (
                            <button
                              key={service.id}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleService(service.id)}
                              className={`cursor-pointer border px-4 py-3 text-left text-sm font-medium transition-colors ${
                                active
                                  ? 'border-[#009FE3] bg-[#009FE3]/5 text-[#0B111A]'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              <span className="font-mono text-xs text-[#009FE3] mr-2">
                                {service.index}
                              </span>
                              {service.shortTitle}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-[#0B111A]">
                        Preferred illumination or media finish
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {ILLUMINATION_OPTIONS.map((option) => {
                          const active = illumination === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setIllumination(option)}
                              className={`cursor-pointer rounded-md border px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                                active
                                  ? 'border-[#0B111A] bg-[#0B111A] text-white'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-400'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex justify-end border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#009FE3] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#007DB5]"
                      >
                        Continue to Scale &amp; Region
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                  <div className="mt-6 space-y-6">
                    <div>
                      <p className="text-sm font-semibold text-[#0B111A]">
                        Estimated project or rollout size
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {ESTATE_SIZES.map((size) => {
                          const active = estateSize === size;
                          return (
                            <button
                              key={size}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setEstateSize(size)}
                              className={`cursor-pointer border px-4 py-3 text-left text-sm font-medium transition-colors ${
                                active
                                  ? 'border-[#009FE3] bg-[#009FE3]/5 text-[#0B111A]'
                                  : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                              }`}
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-region"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Execution Region
                        </label>
                        <select
                          id="enquiry-region"
                          value={region}
                          onChange={(e) => setRegion(e.target.value)}
                          className="mt-2 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B111A] focus:border-[#009FE3] focus:outline-none"
                        >
                          {REGIONS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="enquiry-area"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Approximate Area (sq. ft., optional)
                        </label>
                        <input
                          id="enquiry-area"
                          type="text"
                          value={estimatedArea}
                          onChange={(e) => setEstimatedArea(e.target.value)}
                          placeholder="e.g. 2,500 sq. ft."
                          className="mt-2 w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B111A]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-md bg-[#009FE3] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#007DB5]"
                      >
                        Continue to Details
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                  <div className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-name"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Your Name *
                        </label>
                        <input
                          id="enquiry-name"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Full name"
                          className="mt-1.5 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="enquiry-company"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Brand / Company Name
                        </label>
                        <input
                          id="enquiry-company"
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Organization name"
                          className="mt-1.5 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="enquiry-email"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Work Email *
                        </label>
                        <input
                          id="enquiry-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="mt-1.5 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="enquiry-phone"
                          className="block text-sm font-semibold text-[#0B111A]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="enquiry-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="mt-1.5 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-notes"
                        className="block text-sm font-semibold text-[#0B111A]"
                      >
                        Project Notes or Target Timeline
                      </label>
                      <textarea
                        id="enquiry-notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Share dimensions, outlet count, target launch dates, or artwork notes..."
                        className="mt-1.5 w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B111A] placeholder:text-slate-400 focus:border-[#009FE3] focus:outline-none"
                      />
                    </div>

                    {errorMessage && (
                      <p role="alert" className="text-sm font-medium text-red-700">
                        {errorMessage}
                      </p>
                    )}

                    <div className="flex items-center justify-between border-t border-slate-100 pt-5">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B111A]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-md bg-[#009FE3] px-7 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#007DB5]"
                      >
                        Request Project Quote
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
