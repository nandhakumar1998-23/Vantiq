import React, { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Globe } from 'lucide-react';
import { SERVICES, ServiceCategory, WEBSITE_TYPES } from '../data/vantiqData';
import { SpotlightCard } from './ReactBitsEffects';
import { useGsapSectionReveal } from '../hooks/useGsapScroll';

interface ServicesSectionProps {
  onSelectService: (serviceId: string) => void;
  onOpenServicePage?: (serviceId: string) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Solutions (9)' },
  { id: 'commerce-apps', label: 'Web, Commerce & Apps' },
  { id: 'enterprise', label: 'ERP, CRM & Software' },
  { id: 'growth-cloud', label: 'Marketing & Cloud' },
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectService,
  onOpenServicePage,
}) => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [selectedWebsiteType, setSelectedWebsiteType] = useState(WEBSITE_TYPES[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  useGsapSectionReveal(sectionRef, []);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((s) => s.category === activeCategory);

  const activeWebSpec =
    WEBSITE_TYPES.find((w) => w.id === selectedWebsiteType) ?? WEBSITE_TYPES[0];

  const getGridClass = () => {
    if (activeCategory === 'enterprise') return 'grid-cols-1 md:grid-cols-3';
    if (activeCategory === 'growth-cloud') return 'grid-cols-1 md:grid-cols-2';
    if (activeCategory === 'commerce-apps') return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
    return 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4';
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Segmented Filter Tabs */}
        <div className="gsap-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-slate-200">
          <div className="max-w-2xl">
            <p className="text-sm font-display font-semibold text-[#0284C7]">
              Core Engineering &amp; Growth Capabilities
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0A1F44]">
              End-to-End Technology Built Around Real Business Outcomes
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              From dynamic CMS websites and storefront checkout to multi-branch ERP, GST billing,
              and search acquisition, click any service to open its full architectural page.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter VANTIQ services"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 bg-[#E5EAF2] rounded-xl self-start lg:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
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
        </div>

        {/* Mathematically Flush Bento Grid */}
        <div className={`gsap-reveal mt-10 grid gap-5 items-stretch ${getGridClass()}`}>
          {filteredServices.map((service, index) => {
            const isWide = activeCategory === 'all' && index < 3;

            return (
              <SpotlightCard
                key={service.id}
                spotlightColor="rgba(0, 168, 255, 0.10)"
                className={`rounded-2xl bg-white border border-slate-200 hover:border-[#00A8FF]/70 transition-colors ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : 'col-span-1'
                }`}
              >
                <article className="p-6 sm:p-7 h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs font-semibold text-[#0284C7] tabular-nums">
                        {service.number}.
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        {service.categoryLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl font-display font-bold text-[#0A1F44]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                        >
                          <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-slate-500 truncate">
                      {service.outcomeMetric}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenServicePage
                          ? onOpenServicePage(service.id)
                          : onSelectService(service.id)
                      }
                      className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#0284C7] hover:text-[#0A1F44] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      View Service Page
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              </SpotlightCard>
            );
          })}
        </div>

        {/* Dynamic Website & Web Architecture Type Explorer */}
        <div className="gsap-reveal mt-14 rounded-2xl bg-[#0A1F44] text-white border border-white/10 p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-display font-semibold text-[#00E0FF]">
                  <Globe className="w-4 h-4" />
                  Website &amp; Platform Architecture Types
                </p>
                <h3 className="mt-2 text-2xl sm:text-3xl font-display font-bold text-white">
                  Choose the Exact Dynamic Website Type for Your Business
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Compare architectures across live-editable CMS websites, dynamic e-commerce
                  stores, enterprise portals, and fast launch sites.
                </p>
              </div>

              <div className="mt-6 space-y-2" role="tablist" aria-label="Website architecture types">
                {WEBSITE_TYPES.map((type) => {
                  const isActive = type.id === activeWebSpec.id;
                  return (
                    <button
                      key={type.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setSelectedWebsiteType(type.id)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-[#0F2D61] border-[#00E0FF] text-white'
                          : 'bg-[#071734] border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span className="text-sm font-display font-semibold">{type.label}</span>
                      <span className="font-mono text-xs text-[#00E0FF] whitespace-nowrap shrink-0">
                        {type.turnaround}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl bg-[#071734] border border-white/12 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                  <span className="font-mono text-xs text-[#00E0FF]">
                    {activeWebSpec.architecture}
                  </span>
                  <span className="font-mono text-xs text-slate-300">
                    {activeWebSpec.turnaround}
                  </span>
                </div>

                <h4 className="mt-5 text-xl sm:text-2xl font-display font-bold text-white">
                  {activeWebSpec.headline}
                </h4>
                <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeWebSpec.description}
                </p>

                <ul className="mt-6 space-y-3">
                  {activeWebSpec.capabilities.map((cap) => (
                    <li key={cap} className="flex items-start gap-2.5 text-sm text-slate-200">
                      <Check className="w-4 h-4 text-[#00E0FF] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-slate-300">
                  <span className="text-slate-400">Best suited for: </span>
                  {activeWebSpec.idealFor}
                </div>
                <button
                  type="button"
                  onClick={() => onSelectService('dynamic-websites')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#00E0FF] hover:bg-[#33E7FF] text-[#0A1F44] text-sm font-display font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Build {activeWebSpec.label}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
