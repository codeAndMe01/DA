import { useState } from 'react';
import { ArrowRight, Check, Moon, Sun } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA_SLOTS, SERVICE_PILLARS } from '../data/daniaData';
import { SafeImage } from './SafeImage';
import { Reveal } from './MotionPrimitives';

interface ServicesSectionProps {
  onSelectServiceForQuote: (serviceId: string) => void;
}

export function ServicesSection({ onSelectServiceForQuote }: ServicesSectionProps) {
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0].id);
  const [illuminationMode, setIlluminationMode] = useState<'night' | 'day'>('night');

  const activeService =
    SERVICE_PILLARS.find((service) => service.id === activeId) ?? SERVICE_PILLARS[0];

  const displayedImage =
    activeService.supportsDayNight
      ? illuminationMode === 'day'
        ? MEDIA_SLOTS.acpDaylight
        : MEDIA_SLOTS.acpNight
      : activeService.image;

  const displayedAlt =
    activeService.supportsDayNight
      ? illuminationMode === 'day'
        ? 'Daylight architectural view of matte ACP storefront cladding with dimensional 3D white acrylic signage'
        : 'Twilight illuminated view of 3D LED channel-letter signage on matte dark ACP facade'
      : activeService.imageAlt;

  return (
    <section id="services" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#009FE3]">Concept-to-Completion Services</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                One partner from site survey and printing to nationwide installation.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
              Every stage is controlled in-house—eliminating third-party bottlenecks and guaranteeing
              consistent brand fidelity across single flagship outlets or multi-city dealer rollouts.
            </p>
          </div>
        </Reveal>

        {/* Interactive Astley-style split explorer */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Numbered capability index */}
          <div className="flex flex-col divide-y divide-slate-200 border-y border-slate-200 lg:col-span-5">
            {SERVICE_PILLARS.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-pressed={isSelected}
                  className={`group flex w-full cursor-pointer items-start justify-between gap-4 py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3] ${
                    isSelected ? 'text-[#0B111A]' : 'text-slate-500 hover:text-[#0B111A]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-mono text-sm font-medium tabular-nums pt-0.5 ${
                        isSelected ? 'text-[#009FE3]' : 'text-slate-400 group-hover:text-slate-600'
                      }`}
                    >
                      {service.index}
                    </span>
                    <div>
                      <span className="block font-display text-lg font-semibold tracking-tight">
                        {service.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {isSelected && (
                          <motion.span
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="mt-1.5 block overflow-hidden text-sm leading-relaxed text-slate-600"
                          >
                            {service.tagline}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                  <ArrowRight
                    aria-hidden="true"
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                      isSelected
                        ? 'translate-x-0.5 text-[#009FE3]'
                        : 'text-slate-300 group-hover:translate-x-0.5 group-hover:text-slate-600'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right column: Active service showcase */}
          <div className="flex flex-col justify-between bg-[#F4F6F8] p-6 sm:p-8 lg:col-span-7">
            <div>
              {/* Visual frame with real production video for Print or Day/Night illumination switcher for ACP/LED */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0B111A]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeService.id === 'large-format-print' ? 'video' : displayedImage}
                    initial={{ opacity: 0, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full"
                  >
                    {activeService.id === 'large-format-print' ? (
                      <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        poster={MEDIA_SLOTS.facilityPrinter}
                        className="h-full w-full object-cover"
                      >
                        <source src={MEDIA_SLOTS.productionVideo} type="video/mp4" />
                      </video>
                    ) : (
                      <SafeImage
                        src={displayedImage}
                        alt={displayedAlt}
                        fallbackTitle={activeService.title}
                        className="h-full w-full object-cover transition-opacity duration-200"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {activeService.supportsDayNight && (
                  <div className="absolute right-4 bottom-4 flex items-center gap-1 rounded-md bg-[#0B111A]/85 p-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setIlluminationMode('day')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        illuminationMode === 'day'
                          ? 'bg-white text-[#0B111A]'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      Daylight View
                    </button>
                    <button
                      type="button"
                      onClick={() => setIlluminationMode('night')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        illuminationMode === 'night'
                          ? 'bg-[#009FE3] text-white'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      Illuminated Night
                    </button>
                  </div>
                )}
              </div>

              {/* Service narrative & deliverables */}
              <div className="mt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#0B111A]">
                    {activeService.title}
                  </h3>
                  <div className="text-right">
                    <span className="font-mono text-sm font-semibold text-[#009FE3] tabular-nums">
                      {activeService.capacityMetric}
                    </span>
                    <span className="ml-2 text-xs text-slate-500">
                      {activeService.capacityLabel}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {activeService.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeService.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-slate-800"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-6">
              <p className="text-xs text-slate-500">
                Includes site measurement, production, supervision &amp; installation.
              </p>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeService.id)}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#0B111A] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#009FE3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3]"
              >
                Enquire About {activeService.shortTitle}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
