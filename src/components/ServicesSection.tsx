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
    <section id="services" className="section bg-white">
      <div className="wrap">
        {/* Section header */}
        <Reveal>
          <div className="section-head">
            <h2 className="h2">One partner from site survey to installation.</h2>
            <p className="lede">
              Design, printing, fabrication and fitting stay in-house, so your brand looks the same at
              one flagship store or across many cities.
            </p>
          </div>
        </Reveal>

        {/* Interactive Astley-style split explorer */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-16">
          {/* Phones: swipeable chips keep the showcase in view */}
          <div className="swipe lg:!hidden">
            {SERVICE_PILLARS.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-pressed={isSelected}
                  className={`min-h-11 cursor-pointer whitespace-nowrap rounded-full border px-5 text-sm font-semibold ${
                    isSelected ? 'border-[#0A0E14] bg-[#0A0E14] text-white' : 'border-slate-300 text-slate-600'
                  }`}
                >
                  {service.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Desktop: capability index */}
          <div className="hidden flex-col lg:col-span-5 lg:flex">
            {SERVICE_PILLARS.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  aria-pressed={isSelected}
                  className={`group relative flex w-full cursor-pointer items-start justify-between gap-4 border-b border-slate-200 py-7 text-left transition-colors ${
                    isSelected ? 'text-[#0A0E14]' : 'text-slate-400 hover:text-[#0A0E14]'
                  }`}
                >
                  <span>
                    <span className="block font-display text-2xl font-semibold tracking-tight [font-stretch:112%]">
                      {service.title}
                    </span>
                    {isSelected && (
                      <span className="mt-2 block text-[0.9375rem] leading-relaxed text-slate-600">
                        {service.tagline}
                      </span>
                    )}
                  </span>
                  <ArrowRight aria-hidden="true" className={`mt-1.5 h-5 w-5 shrink-0 ${isSelected ? 'text-[#0077ab]' : 'text-slate-300'}`} />
                  {isSelected && <span aria-hidden="true" className="led-edge absolute inset-x-0 -bottom-px" />}
                </button>
              );
            })}
          </div>

          {/* Right column: Active service showcase */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-7">
            <div>
              {/* Visual frame with real production video for Print or Day/Night illumination switcher for ACP/LED */}
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#0A0E14] sm:aspect-[16/10]">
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
                        className="h-full w-full object-contain transition-opacity duration-200"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                {activeService.supportsDayNight && (
                  <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-[#0A0E14]/85 p-1 backdrop-blur-md">
                    <button
                      type="button"
                      onClick={() => setIlluminationMode('day')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        illuminationMode === 'day'
                          ? 'bg-white text-[#0A0E14]'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      Day
                    </button>
                    <button
                      type="button"
                      onClick={() => setIlluminationMode('night')}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        illuminationMode === 'night'
                          ? 'bg-[#009FE3] text-white'
                          : 'text-slate-200 hover:text-white'
                      }`}
                    >
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      Night
                    </button>
                  </div>
                )}
              </div>

              {/* Service narrative & deliverables */}
              <div className="mt-7">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#0A0E14]">
                    {activeService.title}
                  </h3>
                  <div>
                    <span className="text-sm font-semibold text-[#009FE3] tabular-nums">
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
              <p className="text-sm text-slate-500">
                Includes site measurement, production, supervision &amp; installation.
              </p>
              <button
                type="button"
                onClick={() => onSelectServiceForQuote(activeService.id)}
                className="btn btn-dark w-full sm:w-auto"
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
