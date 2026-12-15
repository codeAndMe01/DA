import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, MapPin, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CASE_STUDIES,
  CaseStudy,
  PROJECT_CATEGORIES,
  ProjectCategory,
  SECTORS,
} from '../data/daniaData';
import { SafeImage } from './SafeImage';
import { Reveal } from './MotionPrimitives';

interface SectorsAndProjectsProps {
  onRequestSimilarProject: (serviceId: string, projectTitle: string) => void;
}

export function SectorsAndProjects({ onRequestSimilarProject }: SectorsAndProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Projects');
  const [activeCaseStudy, setActiveCaseStudy] = useState<CaseStudy | null>(null);

  const filteredProjects =
    selectedCategory === 'All Projects'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((project) => project.category === selectedCategory);

  useEffect(() => {
    if (!activeCaseStudy) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveCaseStudy(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeCaseStudy]);

  const handleSectorClick = (category: ProjectCategory) => {
    setSelectedCategory(category);
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* SECTORS SECTION — Mirrors Astley's clean industry expertise grid */}
      <section id="sectors" className="section bg-[#F3F4F6]">
        <div className="wrap">
          <Reveal>
            <div className="section-head">
              <h2 className="h2">Built for demanding retail and enterprise brands.</h2>
              <p className="lede">Pick a sector to see the signage and rollout work we have done for it.</p>
            </div>
          </Reveal>

          <div className="swipe mt-10 sm:!mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:!px-0 lg:mt-16 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => handleSectorClick(sector.filterCategory)}
                className="group flex w-[78%] cursor-pointer flex-col justify-between rounded-2xl bg-white p-6 text-left transition-colors duration-200 hover:bg-[#0A0E14] sm:w-auto lg:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0E14] transition-colors group-hover:text-white">
                      {sector.name}
                    </h3>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#009FE3]"
                    />
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-slate-300">
                    {sector.summary}
                  </p>
                </div>
                <p className="mt-6 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500 transition-colors group-hover:border-white/10 group-hover:text-[#009FE3]">
                  {sector.clients}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS & CASE STUDIES SECTION — Asymmetric Astley editorial grid */}
      <section id="projects" className="section bg-white">
        <div className="wrap">
          <div className="flex flex-col gap-8">
            <h2 className="h2 max-w-3xl">Work across outlets, highways and corporate venues.</h2>

            <div role="group" aria-label="Filter projects by category" className="swipe !gap-2 lg:!mx-0 lg:flex-wrap lg:!px-0">
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-11 cursor-pointer whitespace-nowrap rounded-full border px-5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-[#0A0E14] bg-[#0A0E14] text-white'
                        : 'border-slate-300 text-slate-600 hover:border-[#0A0E14]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric 3-column bento project showcase */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
            {filteredProjects.map((project, index) => {
              const isWide = selectedCategory === 'All Projects' && (index === 0 || index === 3);
              return (
                <article key={project.id} className={isWide ? 'lg:col-span-2' : ''}>
                  <button
                    type="button"
                    onClick={() => setActiveCaseStudy(project)}
                    className="group relative flex aspect-[4/5] w-full cursor-pointer flex-col justify-end overflow-hidden rounded-2xl bg-[#0A0E14] text-left sm:aspect-[4/4] lg:aspect-auto lg:h-[30rem]"
                  >
                    <SafeImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A0E14] via-[#0A0E14]/55 via-45% to-transparent" />
                    <span className="relative block p-5 text-white lg:p-7">
                      <span className="block text-sm text-slate-300">{project.category}, {project.region}</span>
                      <span className="mt-2 block max-w-xl font-display text-xl font-semibold leading-tight tracking-tight [font-stretch:112%] lg:text-2xl">
                        {project.title}
                      </span>
                      <span className="mt-4 flex items-center justify-between gap-4 border-t border-white/20 pt-4">
                        <span className="text-sm text-slate-300">{project.client}</span>
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#0A0E14]">
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </span>
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CASE STUDY DETAIL MODAL */}
      {activeCaseStudy && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-[70] flex items-end justify-center bg-[#0A0E14]/80 backdrop-blur-sm sm:items-center sm:p-6"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div
            className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto overscroll-contain rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/9] w-full bg-[#0A0E14]">
              <SafeImage
                src={activeCaseStudy.image}
                alt={activeCaseStudy.imageAlt}
                fallbackTitle={activeCaseStudy.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#0A0E14]/85 text-white transition-colors hover:bg-[#009FE3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-[#009FE3]">{activeCaseStudy.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeCaseStudy.region}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-slate-700">
                  {activeCaseStudy.scaleMetric}
                </span>
              </div>

              <h3
                id="case-study-modal-title"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0A0E14] sm:text-3xl"
              >
                {activeCaseStudy.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slate-700">
                Client: {activeCaseStudy.client}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-y border-slate-200 py-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0A0E14]">The Brief</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeCaseStudy.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0A0E14]">Materials &amp; Finishes</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeCaseStudy.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-display text-sm font-bold text-[#0A0E14]">
                  Execution &amp; Delivery
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {activeCaseStudy.execution.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#009FE3]" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setActiveCaseStudy(null)}
                  className="btn btn-outline w-full sm:w-auto"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const { relatedServiceId, title } = activeCaseStudy;
                    setActiveCaseStudy(null);
                    // Wait for the scroll lock to lift before scrolling.
                    setTimeout(() => onRequestSimilarProject(relatedServiceId, title), 50);
                  }}
                  className="btn btn-primary w-full sm:w-auto"
                >
                  Plan a Similar Rollout
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
