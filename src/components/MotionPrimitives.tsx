import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useScroll, useSpring, AnimatePresence } from 'motion/react';
import { ArrowUp, MessageSquare, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/daniaData';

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
 * Quick contact actions once the visitor is past the hero. Hidden while the
 * enquiry section or footer is on screen so it never covers the form.
 */
export function FloatingQuickActions({ onOpenQuote }: FloatingQuickActionsProps) {
  const [visible, setVisible] = useState(false);
  const contact = COMPANY_INFO.contacts[0];

  useEffect(() => {
    const onScroll = () => {
      const form = document.getElementById('contact');
      const reachedForm = form ? form.getBoundingClientRect().top < window.innerHeight * 0.8 : false;
      setVisible(window.scrollY > window.innerHeight * 0.8 && !reachedForm);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const round = 'inline-flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10';

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-40 flex items-center gap-2 rounded-full bg-[#0A0E14]/92 p-1.5 shadow-2xl shadow-black/25 backdrop-blur-xl md:inset-x-auto md:right-6"
        >
          <a href={`tel:${contact.phoneHref}`} aria-label={`Call ${contact.name}`} className={round}>
            <Phone className="h-5 w-5" aria-hidden="true" />
          </a>
          <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={round}>
            <MessageSquare className="h-5 w-5" aria-hidden="true" />
          </a>
          <button type="button" onClick={onOpenQuote} className="btn btn-light flex-1 md:flex-none">
            Get a quote
          </button>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className={round}
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
