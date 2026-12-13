import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { CountUpMetric, HeroOrbitalVisual } from './ReactBitsEffects';
import { useGsapSectionReveal } from '../hooks/useGsapScroll';

interface HeroSectionProps {
  onConsultClick: (preselectedService?: string) => void;
}

const KPI_STRIP = [
  { value: 150, suffix: '+', label: 'Enterprise Deployments', sub: 'Dynamic Web, E-Commerce, ERP & CRM' },
  { value: 99.9, suffix: '%', decimals: 1, label: 'Production Uptime', sub: 'Managed cloud infrastructure' },
  { value: 42, suffix: '+', label: 'Multi-Branch Networks', sub: 'Unified billing & inventory' },
  { value: 10, suffix: '+', label: 'Featured Case Studies', sub: 'Coimbatore & global client builds' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onConsultClick }) => {
  const heroRef = useRef<HTMLElement>(null);
  useGsapSectionReveal(heroRef, []);

  return (
    <section
      ref={heroRef}
      id="top"
      className="relative bg-[#0A1F44] text-white overflow-hidden border-b border-white/10"
    >
      {/* Clean Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(229, 234, 242, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(229, 234, 242, 0.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-display font-semibold text-[#00E0FF]">
              <span>VANTIQ Global Solutions</span>
              <span aria-hidden="true" className="text-slate-500">·</span>
              <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium">
                <MapPin className="w-3.5 h-3.5 text-[#00E0FF]" />
                Coimbatore, Tamil Nadu
              </span>
            </div>

            <h1
              className="mt-4 font-display font-extrabold tracking-tight text-white leading-[1.1]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
            >
              Dynamic Websites, ERP &amp; Enterprise Software Built for Scale
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              Headquartered in Coimbatore and serving clients globally, VANTIQ builds dynamic
              CMS websites, E-Commerce storefronts, CRM pipelines, ERP systems, GST billing POS,
              mobile apps, and digital marketing engines.
            </p>

            {/* Primary CTA + Secondary Anchor */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onConsultClick()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-display font-bold text-[#0A1F44] bg-[#00E0FF] hover:bg-[#33E7FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Schedule Discovery Call
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#case-studies"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-display font-semibold text-white border border-white/25 hover:border-[#00A8FF] hover:bg-white/5 rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                View 10 Completed Projects
              </a>
            </div>

            {/* Direct Phone Strip */}
            <div className="mt-8 pt-6 border-t border-white/12 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2 text-slate-200 font-medium">
                <Phone className="w-4 h-4 text-[#00A8FF]" />
                Direct Desk:
              </span>
              <a
                href="tel:+917397557727"
                className="font-mono text-xs sm:text-sm text-white hover:text-[#00E0FF] transition-colors tabular-nums"
              >
                Gokul +91 7397 557 727
              </a>
              <span aria-hidden="true" className="text-slate-500">/</span>
              <a
                href="tel:+916374190961"
                className="font-mono text-xs sm:text-sm text-white hover:text-[#00E0FF] transition-colors tabular-nums"
              >
                Lokesh +91 63741 90961
              </a>
              <span aria-hidden="true" className="text-slate-500">/</span>
              <a
                href="tel:+917448516897"
                className="font-mono text-xs sm:text-sm text-white hover:text-[#00E0FF] transition-colors tabular-nums"
              >
                Nandhakumar +91 7448516897
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <HeroOrbitalVisual
              onSelectService={(serviceId) => {
                onConsultClick(serviceId);
              }}
            />
          </motion.div>
        </div>

        {/* Full-Width 4-Column KPI Proof Strip Below Hero Split */}
        <div className="gsap-reveal mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-xl overflow-hidden border border-white/10">
          {KPI_STRIP.map((kpi) => (
            <div key={kpi.label} className="bg-[#081A3A] px-6 py-5">
              <div className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                <CountUpMetric
                  end={kpi.value}
                  suffix={kpi.suffix}
                  decimals={kpi.decimals ?? 0}
                />
              </div>
              <div className="mt-1 text-sm font-display font-semibold text-[#00E0FF]">
                {kpi.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
