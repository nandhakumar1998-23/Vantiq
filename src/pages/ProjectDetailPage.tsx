import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin, Search } from 'lucide-react';
import { COMPLETED_PROJECTS, CaseStudyItem, ServiceCategory } from '../data/vantiqData';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';

interface ProjectDetailPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onRequestConsultation: (projectTitle: string) => void;
}

const PROJECT_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: `All (${COMPLETED_PROJECTS.length})` },
  { id: 'commerce-apps', label: 'Dynamic Web & Billing' },
  { id: 'enterprise', label: 'ERP & Mobile' },
  { id: 'growth-cloud', label: 'CRM & Marketing' },
];

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  slug,
  onNavigate,
  onRequestConsultation,
}) => {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const [query, setQuery] = useState('');

  if (!slug) {
    const filtered = COMPLETED_PROJECTS.filter((item) => {
      const matchesCategory = filter === 'all' || item.category === filter;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.client.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.stack.some((s) => s.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });

    return (
      <div className="bg-[#F8FAFC] min-h-[70vh]">
        <section className="bg-[#0A1F44] text-white py-12 lg:py-16 border-b border-white/10">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-[#00E0FF] transition-colors cursor-pointer"
              >
                Home
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-white">10 Completed Projects</span>
            </nav>

            <div className="mt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <h1 className="text-3xl sm:text-4xl font-display font-extrabold">
                  10 Completed Client Builds
                </h1>
                <p className="mt-2 text-base text-slate-300 max-w-2xl">
                  Search or filter our Coimbatore and global production deployments across Dynamic
                  Websites, E-Commerce, ERP, CRM, Billing POS, Mobile Apps, and Digital Marketing.
                </p>
              </div>

              <div className="relative w-full lg:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search client, Coimbatore, ERP, Next.js..."
                  aria-label="Search completed projects"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#071734] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00E0FF]"
                />
              </div>
            </div>

            <div className="mt-7 inline-flex flex-wrap items-center gap-1.5 p-1 bg-[#071734] rounded-xl border border-white/10">
              {PROJECT_FILTERS.map((tab) => {
                const isSelected = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-display font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#00E0FF] text-[#0A1F44]'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-12 lg:py-16">
          <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
            {filtered.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
                <p className="text-lg font-display font-bold text-[#0A1F44]">
                  No matching projects found
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Clear your search filter to view all 10 completed deployments.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setQuery('');
                  }}
                  className="mt-5 px-4 py-2 rounded-lg bg-[#0A1F44] text-white text-sm font-display font-semibold cursor-pointer"
                >
                  Show All 10 Projects
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filtered.map((item) => (
                  <article
                    key={item.id}
                    className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00A8FF] transition-colors overflow-hidden flex flex-col justify-between"
                  >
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
                        <h2 className="mt-1.5 text-lg font-display font-bold text-[#0A1F44]">
                          {item.title}
                        </h2>
                        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                          {item.summary}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-5">
                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                        <span className="font-mono text-xs text-slate-500 truncate">
                          {item.stack.slice(0, 3).join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigate(`/projects/${item.id}`)}
                          className="inline-flex items-center gap-1 text-xs font-display font-bold text-[#0284C7] hover:text-[#0A1F44] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Full Case Study
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    );
  }

  const currentIndex = COMPLETED_PROJECTS.findIndex((p) => p.id === slug);
  const project: CaseStudyItem | undefined = COMPLETED_PROJECTS[currentIndex];

  if (!project) {
    return (
      <section className="py-24 bg-[#F8FAFC] text-center">
        <div className="max-w-xl mx-auto px-4">
          <h1 className="text-3xl font-display font-bold text-[#0A1F44]">Project Not Found</h1>
          <p className="mt-3 text-slate-600">
            The requested case study was not found. Browse our 10 completed deployments.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/projects')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0A1F44] text-white text-sm font-display font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All 10 Completed Projects
          </button>
        </div>
      </section>
    );
  }

  const prevProject =
    COMPLETED_PROJECTS[(currentIndex - 1 + COMPLETED_PROJECTS.length) % COMPLETED_PROJECTS.length];
  const nextProject =
    COMPLETED_PROJECTS[(currentIndex + 1) % COMPLETED_PROJECTS.length];

  return (
    <div className="bg-[#F8FAFC]">
      <section className="bg-[#0A1F44] text-white py-12 lg:py-16 border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="hover:text-[#00E0FF] transition-colors cursor-pointer"
            >
              Home
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="hover:text-[#00E0FF] transition-colors cursor-pointer"
            >
              Projects
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white">{project.client}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-[#00E0FF]">
                <span>PROJECT {project.projectNumber} / 10</span>
                <span aria-hidden="true">·</span>
                <span>{project.industry}</span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-slate-200">
                  <MapPin className="w-3.5 h-3.5 text-[#00E0FF]" />
                  {project.location}
                </span>
              </div>

              <h1 className="mt-3 text-3xl sm:text-4xl font-display font-extrabold leading-tight">
                {project.title}
              </h1>
              <p className="mt-4 text-base text-slate-300 leading-relaxed">{project.summary}</p>

              <div className="mt-7 grid grid-cols-3 gap-4 max-w-lg">
                {project.results.map((res) => (
                  <div key={res.label} className="rounded-xl bg-[#071734] border border-white/10 p-4">
                    <div className="font-mono text-xl sm:text-2xl font-bold text-[#00E0FF] tabular-nums">
                      {res.value}
                    </div>
                    <div className="text-xs text-slate-300 mt-1">{res.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden border border-white/15 bg-[#071734]">
              <ProjectVisualPreview
                imageUrl={project.imageUrl}
                visualKind={project.visualKind}
                title={project.title}
                client={project.client}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-20 border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl bg-white border border-slate-200 p-7">
              <h2 className="text-xl font-display font-bold text-[#0A1F44]">
                Business Challenge
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{project.challenge}</p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-7">
              <h2 className="text-xl font-display font-bold text-[#0A1F44]">
                VANTIQ Architecture &amp; Implementation
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">{project.solution}</p>
              <div className="mt-6 pt-5 border-t border-slate-100 flex flex-wrap gap-3">
                {project.results.map((r) => (
                  <span
                    key={r.label}
                    className="inline-flex items-center gap-2 text-sm text-[#0A1F44] font-medium mr-4"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#0284C7]" />
                    {r.label}: <strong className="font-mono">{r.value}</strong>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6">
              <h3 className="text-sm font-display font-bold text-[#0A1F44]">Client &amp; Stack</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                  <dt className="text-slate-500">Client</dt>
                  <dd className="font-semibold text-[#0A1F44] text-right">{project.client}</dd>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                  <dt className="text-slate-500">Location</dt>
                  <dd className="font-semibold text-[#0A1F44] text-right">{project.location}</dd>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-slate-100">
                  <dt className="text-slate-500">Year</dt>
                  <dd className="font-mono text-[#0A1F44]">{project.year}</dd>
                </div>
                <div className="pt-1">
                  <dt className="text-slate-500 mb-1.5">Technology Stack</dt>
                  <dd className="font-mono text-xs text-[#0284C7] leading-relaxed">
                    {project.stack.join(' · ')}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => onRequestConsultation(project.title)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#0A1F44] hover:bg-[#112D5E] text-white text-sm font-display font-bold transition-colors cursor-pointer"
              >
                Build a Similar System
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </aside>
        </div>

        {/* Dynamic Prev / Next Project Navigation */}
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate(`/projects/${prevProject.id}`)}
            className="text-left rounded-xl bg-white border border-slate-200 hover:border-[#00A8FF] px-5 py-4 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0284C7]">
              <ArrowLeft className="w-3.5 h-3.5" />
              Previous Project ({prevProject.projectNumber})
            </span>
            <div className="mt-1 text-sm font-display font-bold text-[#0A1F44]">
              {prevProject.client}
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/projects/${nextProject.id}`)}
            className="text-left sm:text-right rounded-xl bg-white border border-slate-200 hover:border-[#00A8FF] px-5 py-4 transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0284C7]">
              Next Project ({nextProject.projectNumber})
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            <div className="mt-1 text-sm font-display font-bold text-[#0A1F44]">
              {nextProject.client}
            </div>
          </button>
        </div>
      </section>
    </div>
  );
};
