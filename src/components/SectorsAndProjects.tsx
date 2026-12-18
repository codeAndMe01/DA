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
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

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
    return () => window.removeEventListener('keydown', onKeyDown);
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
      <section id="sectors" className="border-t border-slate-200 bg-[#F4F6F8] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#009FE3]">Sectors We Serve</p>
                <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                  Built for India&rsquo;s most demanding retail &amp; enterprise environments.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-slate-600">
                Select a sector to view completed branding, signage, and regional rollout work.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-3">
            {SECTORS.map((sector) => (
              <button
                key={sector.id}
                type="button"
                onClick={() => handleSectorClick(sector.filterCategory)}
                className="group flex cursor-pointer flex-col justify-between bg-white p-7 text-left transition-colors duration-150 hover:bg-[#0B111A] focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#009FE3]"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-lg font-bold tracking-tight text-[#0B111A] transition-colors group-hover:text-white">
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
      <section id="projects" className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#009FE3]">Featured Projects</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B111A] sm:text-4xl">
                Proven execution across outlets, highways, and corporate venues.
              </h2>
            </div>

            {/* Interactive category filter controls */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#F4F6F8] p-1"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009FE3] ${
                      isActive
                        ? 'bg-[#0B111A] text-white'
                        : 'text-slate-600 hover:text-[#0B111A]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric 3-column bento project showcase */}
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const isWide = selectedCategory === 'All Projects' && (index === 0 || index === 3);
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden border border-slate-200 bg-white transition-colors duration-150 hover:border-slate-300 ${
                    isWide ? 'lg:col-span-2' : 'lg:col-span-1'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActivePhotoIndex(0);
                      setActiveCaseStudy(project);
                    }}
                    className="flex h-full w-full cursor-pointer flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#009FE3]"
                  >
                    <div
                      className={`relative w-full overflow-hidden bg-[#0B111A] ${
                        isWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {project.video ? (
                        <video
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                          poster={project.image}
                          className="h-full w-full object-contain"
                        >
                          <source src={project.video} type="video/mp4" />
                        </video>
                      ) : (
                        <SafeImage
                          src={project.image}
                          alt={project.imageAlt}
                          fallbackTitle={project.title}
                          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      )}
                      {project.gallery && project.gallery.length > 1 && (
                        <span className="absolute right-3 bottom-3 rounded-full bg-[#0B111A]/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm ring-1 ring-white/15">
                          +{project.gallery.length} Photos
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                      <div>
                        <p className="text-xs font-medium text-slate-500">
                          <span className="text-[#009FE3]">{project.category}</span>
                          <span aria-hidden="true" className="mx-2">·</span>
                          <span>{project.region}</span>
                        </p>

                        <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#0B111A] group-hover:text-[#009FE3] transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm font-medium text-slate-700">
                          {project.client}
                        </p>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
                        <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
                          {project.scaleMetric}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B111A] whitespace-nowrap shrink-0 group-hover:text-[#009FE3]">
                          View Case Study
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B111A]/75 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveCaseStudy(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full bg-[#0B111A]">
              {activeCaseStudy.video ? (
                <video
                  src={activeCaseStudy.video}
                  poster={activeCaseStudy.image}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <SafeImage
                  src={
                    activeCaseStudy.gallery?.[activePhotoIndex] ?? activeCaseStudy.image
                  }
                  alt={activeCaseStudy.imageAlt}
                  fallbackTitle={activeCaseStudy.title}
                  className="h-full w-full object-contain"
                />
              )}
              <button
                type="button"
                onClick={() => setActiveCaseStudy(null)}
                aria-label="Close case study"
                className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md bg-[#0B111A]/85 text-white transition-colors hover:bg-[#009FE3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeCaseStudy.gallery && activeCaseStudy.gallery.length > 1 && (
              <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-slate-50 px-6 py-3 no-scrollbar">
                {activeCaseStudy.gallery.map((imgSrc, idx) => (
                  <button
                    key={imgSrc}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    className={`relative h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-md border-2 bg-[#0B111A] transition-all ${
                      activePhotoIndex === idx
                        ? 'border-[#009FE3] ring-2 ring-[#009FE3]/30'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={imgSrc}
                      alt={`${activeCaseStudy.title} photo ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="text-[#009FE3]">{activeCaseStudy.category}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeCaseStudy.region}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-700">
                  {activeCaseStudy.scaleMetric}
                </span>
              </div>

              <h3
                id="case-study-modal-title"
                className="mt-3 font-display text-2xl font-bold tracking-tight text-[#0B111A] sm:text-3xl"
              >
                {activeCaseStudy.title}
              </h3>
              <p className="mt-1.5 text-sm font-semibold text-slate-700">
                Client: {activeCaseStudy.client}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-y border-slate-200 py-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0B111A]">The Brief</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeCaseStudy.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="font-display text-sm font-bold text-[#0B111A]">Materials &amp; Finishes</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {activeCaseStudy.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="font-display text-sm font-bold text-[#0B111A]">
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
                  className="min-h-[42px] cursor-pointer rounded-md border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const { relatedServiceId, title } = activeCaseStudy;
                    setActiveCaseStudy(null);
                    onRequestSimilarProject(relatedServiceId, title);
                  }}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#009FE3] px-6 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#007DB5]"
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
