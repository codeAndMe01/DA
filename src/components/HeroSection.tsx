import { useEffect, useState, type MouseEvent } from 'react';
import { ArrowRight, Download, Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MEDIA_SLOTS } from '../data/daniaData';
import { SafeImage } from './SafeImage';
import { AnimatedCounter } from './MotionPrimitives';

interface HeroSectionProps {
  onStartProject: () => void;
}

const HERO_METRICS = [
  {
    value: '30+ Years',
    label: 'Brand Advertising & Execution Heritage',
  },
  {
    value: '10,000 sq. ft.',
    label: 'Daily Non-Lit Digital Print Capacity',
  },
  {
    value: '50+ Specialists',
    label: 'In-House Print, Fabrication & Field Crews',
  },
  {
    value: 'PAN India',
    label: 'UP East, UP West & Nationwide Rollouts',
  },
];

export function HeroSection({ onStartProject }: HeroSectionProps) {
  const [showReelOpen, setShowReelOpen] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  useEffect(() => {
    if (!showReelOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowReelOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showReelOpen]);

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      className="relative bg-[#0B111A] text-white"
    >
      {/* Full-bleed Astley-style architectural hero stage */}
      <div className="relative flex min-h-[620px] items-end pt-28 pb-16 lg:min-h-[760px] lg:items-center lg:pt-32 lg:pb-24">
        {/* Background media layer */}
        <div className="absolute inset-0 overflow-hidden">
          {MEDIA_SLOTS.heroVideo ? (
            <video
              autoPlay
              loop
              muted
              playsInline
              poster={MEDIA_SLOTS.heroPoster}
              className="h-full w-full object-cover object-center"
            >
              <source src={MEDIA_SLOTS.heroVideo} type="video/mp4" />
            </video>
          ) : (
            <SafeImage
              src={MEDIA_SLOTS.heroPoster}
              alt="Illuminated architectural 3D LED channel-letter signage and dark matte ACP facade fabricated by Dania Advertising"
              loading="eager"
              className="h-full w-full object-cover object-center scale-[1.01]"
            />
          )}
          {/* Measured directional scrim ensuring > 4.5:1 contrast over bright illuminated frames */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B111A]/92 via-[#0B111A]/72 to-[#0B111A]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B111A] via-transparent to-[#0B111A]/45"
          />
          {/* Interactive ambient spotlight */}
          <div
            aria-hidden="true"
            style={{
              background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0, 159, 227, 0.16), transparent 65%)`,
            }}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          />
        </div>

        {/* Hero foreground content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="mb-5 text-sm font-medium tracking-wide text-slate-300"
            >
              Lucknow, India <span aria-hidden="true" className="mx-2 text-slate-500">·</span>
              Signage Solutions, Large-Format Print &amp; Pan-India Rollout
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[clamp(2.35rem,4.4vw,4rem)] font-bold leading-[1.08] tracking-tight text-white"
            >
              Creating engaging brand environments through print, fabrication &amp; signage.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200/95 sm:text-lg"
            >
              For 30 years, Dania Advertising has partnered with India&rsquo;s leading FMCG, retail,
              apparel, and infrastructure brands—delivering concept-to-completion ACP/LED facades,
              dealer boards, in-shop branding, and OOH executions across Uttar Pradesh and PAN India.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5"
            >
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#009FE3] px-7 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#007DB5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3] sm:w-auto"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setShowReelOpen(true)}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 backdrop-blur-sm transition-all duration-150 hover:border-white/50 hover:bg-white/15 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3] sm:w-auto"
              >
                <Play className="h-4 w-4 fill-current text-[#009FE3]" aria-hidden="true" />
                Watch Production Floor
              </button>

              <a
                href={MEDIA_SLOTS.companyProfilePdf}
                download="Dania_Advertising_Company_Profile.pdf"
                className="inline-flex min-h-[48px] items-center gap-2 text-sm font-medium text-slate-300 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009FE3]"
              >
                <Download className="h-4 w-4 text-[#009FE3]" aria-hidden="true" />
                Company Profile (PDF)
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column B2B KPI proof strip directly beneath hero */}
      <div className="border-t border-white/10 bg-[#0F1724]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-white/10 px-6 lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:px-8">
          {HERO_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="py-6 pr-4 lg:px-6 lg:first:pl-0 lg:last:pr-0"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-[1.75rem]">
                <AnimatedCounter value={metric.value} />
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-300 sm:text-sm">
                {metric.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Production Floor Video Modal */}
      <AnimatePresence>
        {showReelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Dania Advertising Lucknow production floor video"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111A]/85 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setShowReelOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl overflow-hidden border border-white/15 bg-[#0B111A] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="font-display text-sm font-bold text-white">
                  Lucknow Printing Floor — Live Production Run
                </p>
                <p className="text-xs text-slate-400">
                  Wide-format solvent production · Dollar Bigboss retail campaign
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReelOpen(false)}
                aria-label="Close production video"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <video
                src={MEDIA_SLOTS.productionVideo}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-contain"
              />
            </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
