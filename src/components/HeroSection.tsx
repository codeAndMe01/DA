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
    value: '50+ Crew',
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
      className="relative bg-[#0A0E14] text-white"
    >
      <div className="relative flex min-h-[100svh] items-end pt-24 pb-10 lg:min-h-[max(720px,calc(100svh-9rem))] lg:pb-20">
        <div className="absolute inset-0 overflow-hidden">
          {MEDIA_SLOTS.heroVideo ? (
            <video autoPlay loop muted playsInline poster={MEDIA_SLOTS.heroPoster} className="h-full w-full object-cover">
              <source src={MEDIA_SLOTS.heroVideo} type="video/mp4" />
            </video>
          ) : (
            <SafeImage
              src={MEDIA_SLOTS.heroPoster}
              alt="Illuminated architectural 3D LED channel-letter signage on a dark ACP facade"
              loading="eager"
              className="h-full w-full object-cover object-[62%_center] lg:object-center"
            />
          )}
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/70 to-[#0A0E14]/10 lg:via-[#0A0E14]/45" />
          <div aria-hidden="true" className="absolute inset-0 hidden bg-gradient-to-r from-[#0A0E14]/80 via-[#0A0E14]/30 to-transparent lg:block" />
          <div
            aria-hidden="true"
            style={{ background: `radial-gradient(640px circle at ${spotlight.x}% ${spotlight.y}%, rgba(0,159,227,0.14), transparent 65%)` }}
            className="pointer-events-none absolute inset-0"
          />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="wrap relative z-10"
        >
          <div className="led-edge mb-7 w-20" aria-hidden="true" />
          <h1 className="max-w-4xl font-display text-[clamp(2.4rem,1rem+5.6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-white">
            Brand environments, built to be seen.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 lg:mt-7 lg:text-lg">
            30 years of signage, large-format printing and fabrication from Lucknow, installed across
            Uttar Pradesh and India.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button type="button" onClick={onStartProject} className="btn btn-light">
              Start a project
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setShowReelOpen(true)} className="btn btn-ghost">
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              Watch our production floor
            </button>
            <a
              href={MEDIA_SLOTS.companyProfilePdf}
              download="Dania_Advertising_Company_Profile.pdf"
              className="inline-flex min-h-11 items-center justify-center gap-2 text-sm font-medium text-slate-300 hover:text-white sm:ml-3"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Company profile (PDF)
            </a>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-white/10 bg-[#0A0E14]">
        <dl className="wrap grid grid-cols-2 lg:grid-cols-4">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`flex flex-col py-6 lg:py-9 ${idx % 2 ? 'border-l border-white/10 pl-5' : 'pr-5'} ${
                idx > 1 ? 'border-t border-white/10 lg:border-t-0' : ''
              } ${idx === 2 ? 'lg:border-l lg:pl-8' : ''} ${idx === 1 || idx === 3 ? 'lg:pl-8' : ''}`}
            >
              <dt className="order-2 mt-2 text-xs leading-snug text-slate-400 lg:text-sm">{metric.label}</dt>
              <dd className="order-1 font-display text-[1.35rem] font-semibold tracking-tight text-white tabular-nums [font-stretch:112%] sm:text-3xl lg:text-4xl">
                <AnimatedCounter value={metric.value} />
              </dd>
            </div>
          ))}
        </dl>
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
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A0E14]/85 p-4 backdrop-blur-sm sm:p-6"
            onClick={() => setShowReelOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0A0E14] shadow-2xl"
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
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-300 hover:bg-white/10 hover:text-white"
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
