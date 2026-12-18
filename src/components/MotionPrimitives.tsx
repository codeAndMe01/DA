import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare, Sparkles, X } from 'lucide-react';

/**
 * Sleek top-of-viewport reading/scroll progress bar.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#009FE3] via-[#38BDF8] to-[#E6007E]"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered editorial reveal wrapper.
 */
export function Reveal({ children, className = '', delay = 0, y = 24 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  value: string;
}

/**
 * Animates numeric prefixes (e.g. "30+ Years", "10,000 sq. ft.", "50+ Specialists")
 * when scrolled into view, while keeping non-numeric strings (e.g. "PAN India") crisp.
 */
export function AnimatedCounter({ value }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const match = value.match(/^([\d,]+)(.*)$/);
  const targetNum = match ? parseInt(match[1].replace(/,/g, ''), 10) : null;
  const suffix = match ? match[2] : '';

  const [displayNum, setDisplayNum] = useState(0);

  useEffect(() => {
    if (!isInView || targetNum === null) return;

    const durationMs = 1100;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / durationMs, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(Math.round(eased * targetNum));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, targetNum]);

  if (targetNum === null) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {isInView ? displayNum.toLocaleString('en-IN') : '0'}
      {suffix}
    </span>
  );
}

interface FloatingQuickActionsProps {
  onOpenQuote: () => void;
}

/**
 * Floating "Quick Quote" + "Back to Top" pill that appears after scrolling past the hero.
 */
export function FloatingQuickActions({ onOpenQuote }: FloatingQuickActionsProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Mobile: Sleek glassmorphic bottom dock */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-3 bottom-3 left-3 z-40 flex items-center justify-between gap-2 rounded-2xl border border-slate-200/80 bg-white/92 p-1.5 shadow-2xl shadow-slate-900/15 backdrop-blur-xl md:hidden"
          >
            <a
              href="#services"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-xl bg-slate-100 px-3 text-xs font-semibold text-slate-800 active:scale-[0.98]"
            >
              Services
            </a>
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex min-h-[42px] flex-[1.6] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#009FE3] px-4 text-xs font-semibold text-white shadow-sm shadow-[#009FE3]/30 active:scale-[0.98]"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Get a Quote
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-[42px] w-[42px] shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-slate-700 active:scale-[0.96]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>

          {/* Desktop: Compact floating pill */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-5 bottom-5 z-40 hidden items-center gap-2 rounded-full border border-slate-200/80 bg-white/90 p-1.5 shadow-xl shadow-slate-900/10 backdrop-blur-md md:flex"
          >
            <button
              type="button"
              onClick={onOpenQuote}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#009FE3] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#007DB5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3]"
            >
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              Quick Quote
            </button>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 hover:text-[#0B111A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/**
 * Center-screen Welcome popup that auto-dismisses after 5 seconds
 * and includes a manual close (X) button.
 */
export function WelcomePopup() {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      setOpen(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-modal="true"
          aria-label="Welcome to Dania Advertising"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B111A]/65 p-4 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#0B111A] p-7 text-center text-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close welcome popup"
              className="absolute top-3.5 right-3.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-slate-300 transition-colors hover:bg-white/20 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#009FE3]/15 text-[#009FE3] ring-1 ring-[#009FE3]/30">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>

            <p className="text-xs font-semibold tracking-widest text-[#009FE3] uppercase">
              30+ Years of Excellence
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
              Welcome to Dania Advertising
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Signage Solutions, Large-Format Print &amp; Pan-India Brand Environments.
            </p>

            {/* 5-second auto-dismiss progress bar */}
            <div className="mt-6 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 5, ease: 'linear' }}
                className="h-full origin-left bg-gradient-to-r from-[#009FE3] to-[#E6007E]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
