import React from 'react';
import { ArrowLeft, ArrowRight, Check, Layers, MapPin, ShieldCheck } from 'lucide-react';
import { COMPLETED_PROJECTS, COIMBATORE_OFFICE, SERVICES, ServiceItem } from '../data/vantiqData';
import { ServicesSection } from '../components/ServicesSection';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';

interface ServiceDetailPageProps {
  slug?: string;
  onNavigate: (path: string) => void;
  onRequestConsultation: (serviceId: string) => void;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({
  slug,
  onNavigate,
  onRequestConsultation,
}) => {
  if (!slug) {
    return (
      <div className="bg-[#F8FAFC]">
        <div className="bg-[#0A1F44] text-white py-12 border-b border-white/10">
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
              <span className="text-white">Services</span>
            </nav>
            <h1 className="mt-4 text-3xl sm:text-4xl font-display font-extrabold">
              VANTIQ Engineering &amp; Digital Services
            </h1>
            <p className="mt-3 text-base text-slate-300 max-w-2xl">
              Explore each capability in detail or select a dynamic website and enterprise software
              architecture tailored to your operations.
            </p>
          </div>
        </div>

        <ServicesSection
          onSelectService={(id) => onRequestConsultation(id)}
          onOpenServicePage={(id) => onNavigate(`/services/${id}`)}
        />
      </div>
    );
  }

  const service: ServiceItem | undefined = SERVICES.find((s) => s.id === slug);

  if (!service) {
    return (
      <section className="py-24 bg-[#F8FAFC] text-center">
        <div className="max-w-xl mx-auto px-4">
          <h1 className="text-3xl font-display font-bold text-[#0A1F44]">Service Not Found</h1>
          <p className="mt-3 text-slate-600">
            The requested service page does not exist. Explore our full capabilities directory.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/services')}
            className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0A1F44] text-white text-sm font-display font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            All VANTIQ Services
          </button>
        </div>
      </section>
    );
  }

  const relatedProjects = COMPLETED_PROJECTS.filter((p) => p.category === service.category).slice(0, 3);
  const otherServices = SERVICES.filter((s) => s.id !== service.id).slice(0, 4);

  return (
    <div className="bg-[#F8FAFC]">
      {/* Dark Navy Dynamic Hero Header */}
      <section className="bg-[#0A1F44] text-white py-14 lg:py-20 border-b border-white/10">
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
              onClick={() => onNavigate('/services')}
              className="hover:text-[#00E0FF] transition-colors cursor-pointer"
            >
              Services
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-white">{service.title}</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold text-[#00E0FF]">
                {service.number}. · {service.categoryLabel}
              </p>
              <h1 className="mt-3 text-3xl sm:text-5xl font-display font-extrabold tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                {service.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onRequestConsultation(service.id)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#00E0FF] hover:bg-[#33E7FF] text-[#0A1F44] text-sm font-display font-bold transition-colors cursor-pointer"
                >
                  Request Scope for {service.title}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/projects')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg border border-white/25 hover:border-[#00A8FF] text-white text-sm font-display font-semibold transition-colors cursor-pointer"
                >
                  View 10 Completed Projects
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#071734] border border-white/12 p-6 sm:p-7">
              <p className="text-xs font-display font-semibold text-[#00E0FF]">
                Key Engineering Deliverables
              </p>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <Check className="w-4 h-4 text-[#00E0FF] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-5 border-t border-white/10 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#00A8FF]" />
                  <span>Benchmark: {service.outcomeMetric}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#00A8FF]" />
                  <span>Delivered from {COIMBATORE_OFFICE.region} &amp; Remote</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Completed Projects */}
      <section className="py-16 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-slate-200">
            <div>
              <p className="text-sm font-display font-semibold text-[#0284C7]">
                Verified Implementations
              </p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-display font-bold text-[#0A1F44]">
                Completed Projects Using This Capability
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="text-sm font-display font-bold text-[#0284C7] hover:text-[#0A1F44] inline-flex items-center gap-1 cursor-pointer"
            >
              Browse All 10 Projects
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((project) => (
              <article
                key={project.id}
                className="group rounded-2xl bg-white border border-slate-200 hover:border-[#00A8FF] transition-colors overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] w-full bg-[#0A1F44] overflow-hidden border-b border-slate-200">
                    <ProjectVisualPreview
                      imageUrl={project.imageUrl}
                      visualKind={project.visualKind}
                      title={project.title}
                      client={project.client}
                    />
                  </div>
                  <div className="p-6">
                    <p className="font-mono text-xs font-semibold text-[#0284C7]">
                      Project {project.projectNumber} · {project.location}
                    </p>
                    <h3 className="mt-2 text-lg font-display font-bold text-[#0A1F44]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600">{project.summary}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#0A1F44]">
                    {project.headlineMetric}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/projects/${project.id}`)}
                    className="text-xs font-display font-bold text-[#0284C7] hover:text-[#0A1F44] inline-flex items-center gap-1 cursor-pointer"
                  >
                    Open Project
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Other VANTIQ Services */}
      <section className="py-14 bg-[#EEF2F7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm font-display font-bold text-[#0A1F44] mb-6">
            <Layers className="w-4 h-4 text-[#0284C7]" />
            More VANTIQ Capabilities
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onNavigate(`/services/${other.id}`)}
                className="text-left rounded-xl bg-white border border-slate-200 hover:border-[#00A8FF] p-5 transition-colors cursor-pointer"
              >
                <span className="font-mono text-xs font-semibold text-[#0284C7]">
                  {other.number}.
                </span>
                <h3 className="mt-1.5 text-base font-display font-bold text-[#0A1F44]">
                  {other.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{other.outcomeMetric}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
