import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, MapPin } from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  ENGAGEMENT_MODELS,
  ServiceCategory,
  TESTIMONIALS,
} from '../data/vantiqData';
import { SpotlightCard } from './ReactBitsEffects';
import { ProjectVisualPreview } from './ProjectVisualPreview';
import { useGsapSectionReveal } from '../hooks/useGsapScroll';

interface CaseStudiesSectionProps {
  onRequestPlan: (planName: string) => void;
  onOpenProjectPage: (projectId: string) => void;
  onViewAllProjects?: () => void;
}

const CASE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: `All Projects (${COMPLETED_PROJECTS.length})` },
  { id: 'commerce-apps', label: 'Dynamic Web & Billing (4)' },
  { id: 'enterprise', label: 'ERP & Mobile (3)' },
  { id: 'growth-cloud', label: 'CRM & Marketing (3)' },
];

export const CaseStudiesSection: React.FC<CaseStudiesSectionProps> = ({
  onRequestPlan,
  onOpenProjectPage,
  onViewAllProjects,
}) => {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const casesRef = useRef<HTMLElement>(null);
  const pricingRef = useRef<HTMLElement>(null);

  useGsapSectionReveal(casesRef, []);
  useGsapSectionReveal(pricingRef, []);

  const visibleCases =
    filter === 'all'
      ? COMPLETED_PROJECTS
      : COMPLETED_PROJECTS.filter((c) => c.category === filter);

  const flagship = filter === 'all' ? visibleCases[0] : null;
  const gridProjects = filter === 'all' ? visibleCases.slice(1) : visibleCases;

  return (
    <>
      {/* 10 Completed Projects Showcase & Adjacent Proof */}
      <section ref={casesRef} id="case-studies" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
            <div className="max-w-2xl">
              <p className="text-sm font-display font-semibold text-[#0284C7]">
                10 Completed Client Projects · Coimbatore &amp; Global
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0A1F44]">
                Production Platforms Delivering Measurable ROI
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Select any deployment below to inspect its dedicated case study page, architecture
                notes, and client outcomes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter completed projects"
                className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#E5EAF2] rounded-xl"
              >
                {CASE_FILTERS.map((tab) => {
                  const isSelected = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isSelected}
                      type="button"
                      onClick={() => setFilter(tab.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-display font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#0A1F44] text-white'
                          : 'text-slate-700 hover:text-[#0A1F44] hover:bg-white/60'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {onViewAllProjects && (
                <button
                  type="button"
                  onClick={onViewAllProjects}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-bold text-[#0284C7] hover:text-[#0A1F44] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search Directory
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Flagship Project 01 */}
          {flagship && (
            <div className="gsap-reveal mt-10">
              <SpotlightCard
                spotlightColor="rgba(0, 168, 255, 0.08)"
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00A8FF]/70 transition-colors overflow-hidden"
              >
                <article className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto lg:min-h-[320px] bg-[#0A1F44] overflow-hidden">
                    <ProjectVisualPreview
                      imageUrl={flagship.imageUrl}
                      visualKind={flagship.visualKind}
                      title={flagship.title}
                      client={flagship.client}
                    />
                  </div>
                  <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                          Project {flagship.projectNumber}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-slate-700">{flagship.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#0284C7]" />
                          {flagship.location}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{flagship.year}</span>
                      </div>

                      <p className="mt-4 font-mono text-sm font-semibold text-[#0284C7] tabular-nums">
                        {flagship.headlineMetric}
                      </p>

                      <h3 className="mt-1.5 text-2xl font-display font-bold text-[#0A1F44] leading-snug">
                        {flagship.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {flagship.summary}
                      </p>

                      <div className="mt-6 grid grid-cols-3 gap-4 pt-5 border-t border-slate-100">
                        {flagship.results.map((res) => (
                          <div key={res.label}>
                            <div className="font-mono text-lg sm:text-xl font-bold text-[#0A1F44] tabular-nums">
                              {res.value}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">{res.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="font-mono text-xs text-slate-500 truncate">
                        {flagship.stack.slice(0, 4).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenProjectPage(flagship.id)}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-display font-bold text-[#0284C7] hover:text-[#0A1F44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Open Case Study Page
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            </div>
          )}

          {/* Aligned 3x3 Grid for Projects 02–10 */}
          <div className="gsap-reveal mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {gridProjects.map((item) => (
              <SpotlightCard
                key={item.id}
                spotlightColor="rgba(0, 168, 255, 0.09)"
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00A8FF]/70 transition-colors flex flex-col"
              >
                <article className="h-full flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/3] w-full bg-[#0A1F44] overflow-hidden border-b border-slate-200">
                      <ProjectVisualPreview
                        imageUrl={item.imageUrl}
                        visualKind={item.visualKind}
                        title={item.title}
                        client={item.client}
                      />
                    </div>

                    <div className="p-6 pb-0">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-mono font-bold text-[#0284C7] tabular-nums">
                          {item.projectNumber}.
                        </span>
                        <span className="font-medium text-slate-700">{item.client}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.location}</span>
                      </div>

                      <p className="mt-3 font-mono text-xs sm:text-sm font-semibold text-[#0284C7] tabular-nums">
                        {item.headlineMetric}
                      </p>

                      <h3 className="mt-1.5 text-lg font-display font-bold text-[#0A1F44] leading-snug">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-5">
                    <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100">
                      {item.results.map((res) => (
                        <div key={res.label}>
                          <div className="font-mono text-sm sm:text-base font-bold text-[#0A1F44] tabular-nums">
                            {res.value}
                          </div>
                          <div className="text-[11px] text-slate-500 mt-0.5 leading-tight">
                            {res.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs text-slate-500 truncate">
                        {item.stack.slice(0, 3).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenProjectPage(item.id)}
                        className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#0284C7] hover:text-[#0A1F44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Read Case
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </SpotlightCard>
            ))}
          </div>

          {/* Adjacent Client Testimonials */}
          <div className="gsap-reveal mt-16 pt-12 border-t border-slate-200">
            <div className="max-w-xl mb-8">
              <p className="text-sm font-display font-semibold text-[#0284C7]">
                Client Feedback
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-display font-bold text-[#0A1F44]">
                Trusted by Operations &amp; Technology Leaders
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              {TESTIMONIALS.map((item) => (
                <blockquote
                  key={item.author}
                  className="rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <p className="text-sm text-slate-700 leading-relaxed">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <footer className="mt-5 pt-4 border-t border-slate-100">
                    <div className="text-sm font-display font-bold text-[#0A1F44]">
                      {item.author}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.role} · {item.company}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models / Pricing Tiers */}
      <section ref={pricingRef} className="py-16 lg:py-24 bg-[#EEF2F7] border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal max-w-2xl">
            <p className="text-sm font-display font-semibold text-[#0284C7]">
              Flexible Engagement Models
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0A1F44]">
              Transparent Scoping for Startups &amp; Enterprises
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Choose a focused sprint launch, a unified multi-branch enterprise rollout, or an
              embedded product engineering &amp; marketing squad.
            </p>
          </div>

          <div className="gsap-reveal mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {ENGAGEMENT_MODELS.map((model) => {
              const isHighlighted = Boolean(model.highlighted);
              return (
                <div
                  key={model.id}
                  className={`rounded-2xl p-7 flex flex-col justify-between border ${
                    isHighlighted
                      ? 'bg-[#0A1F44] text-white border-[#00A8FF]'
                      : 'bg-white text-[#0A1F44] border-slate-200'
                  }`}
                >
                  <div>
                    <span
                      className={`text-xs font-display font-semibold ${
                        isHighlighted ? 'text-[#00E0FF]' : 'text-[#0284C7]'
                      }`}
                    >
                      {model.subtitle}
                    </span>
                    <h3 className="mt-2 text-2xl font-display font-bold">{model.name}</h3>
                    <p
                      className={`mt-1 font-mono text-sm font-medium ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {model.priceRange}
                    </p>
                    <p
                      className={`mt-4 text-sm leading-relaxed ${
                        isHighlighted ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {model.description}
                    </p>

                    <ul
                      className={`mt-6 pt-5 border-t space-y-2.5 ${
                        isHighlighted ? 'border-white/15' : 'border-slate-100'
                      }`}
                    >
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-[#00E0FF]' : 'text-[#0284C7]'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-slate-200' : 'text-slate-700'}>
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestPlan(model.name)}
                    className={`mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-display font-bold transition-colors cursor-pointer ${
                      isHighlighted
                        ? 'bg-[#00E0FF] text-[#0A1F44] hover:bg-[#33E7FF]'
                        : 'bg-[#0A1F44] text-white hover:bg-[#112D5E]'
                    }`}
                  >
                    {model.ctaLabel}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
