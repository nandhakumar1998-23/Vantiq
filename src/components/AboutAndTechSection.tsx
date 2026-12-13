import React, { useEffect, useRef, useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import {
  ChevronLeft,
  ChevronRight,
  Globe2,
  Handshake,
  Layers,
  MapPin,
  Maximize2,
  Pause,
  Play,
  ShieldCheck,
  X,
} from 'lucide-react';
import { COIMBATORE_OFFICE, PROCESS_STEPS, TECH_STACK_TABS } from '../data/vantiqData';
import { useGsapSectionReveal } from '../hooks/useGsapScroll';

const BRAND_PILLARS = [
  {
    icon: <Layers className="w-5 h-5 text-[#0284C7]" />,
    title: 'Innovative Architecture',
    text: 'Modern Next.js, React, Material UI, and cloud-native APIs engineered to outlast rapid business growth.',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#0284C7]" />,
    title: 'Reliable Operations',
    text: 'ACID-compliant financial ledgers, automated backups, and strict role-based security across branches.',
  },
  {
    icon: <Globe2 className="w-5 h-5 text-[#0284C7]" />,
    title: 'Coimbatore Hub · Global Support',
    text: 'Engineered out of Coimbatore, Tamil Nadu with direct on-site onboarding and 24/7 global delivery.',
  },
  {
    icon: <Handshake className="w-5 h-5 text-[#0284C7]" />,
    title: 'Client-Centric Delivery',
    text: 'Transparent sprint milestones, clear cost structures, and dedicated post-launch engineering care.',
  },
];

interface ShowcaseSlide {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  fit: 'contain' | 'cover';
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'brand-hq',
    src: '/assets/aistudio/image_475ac8de.png',
    title: 'VANTIQ Brand Identity & Corporate Reception',
    subtitle: 'Coimbatore Headquarters · Vision Beyond Boundaries',
    fit: 'contain',
  },
  {
    id: 'erp-ops',
    src: '/src/assets/images/project_erp_dashboard_1797165137905.jpg',
    title: 'Enterprise ERP & Supply Chain Operations',
    subtitle: 'Multi-Branch Inventory, Procurement & Finance Ledgers',
    fit: 'cover',
  },
  {
    id: 'ecommerce-ui',
    src: '/src/assets/images/project_ecommerce_store_1797165138480.jpg',
    title: 'Headless E-Commerce & Dynamic Storefronts',
    subtitle: 'High-Speed Next.js Catalogs & Real-Time Checkout',
    fit: 'cover',
  },
  {
    id: 'billing-pos',
    src: '/src/assets/images/project_billing_pos_1797165140643.jpg',
    title: 'GST Billing POS & Retail Checkout Systems',
    subtitle: 'Instant Barcode Billing, Thermal Print & Tally Sync',
    fit: 'cover',
  },
  {
    id: 'mobile-crm',
    src: '/src/assets/images/project_mobile_app_1797165140614.jpg',
    title: 'Android / iOS Mobile Apps & CRM Tracking',
    subtitle: 'Field-Force Dispatch, Proof of Delivery & Client Portals',
    fit: 'cover',
  },
  {
    id: 'digital-growth',
    src: '/src/assets/images/project_digital_marketing_1797165140610.jpg',
    title: 'Digital Marketing, SEO & Conversion Funnels',
    subtitle: 'Measurable Search Traffic & Lead Attribution Analytics',
    fit: 'cover',
  },
];

export const AboutAndTechSection: React.FC = () => {
  const [techTab, setTechTab] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [imageModalOpen, setImageModalOpen] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const aboutRef = useRef<HTMLElement>(null);
  const techRef = useRef<HTMLElement>(null);

  useGsapSectionReveal(aboutRef, []);
  useGsapSectionReveal(techRef, []);

  useEffect(() => {
    if (!isAutoPlay || imageModalOpen) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isAutoPlay, imageModalOpen]);

  const currentSlide = SHOWCASE_SLIDES[slideIndex];
  const currentStack = TECH_STACK_TABS[techTab];

  const handlePrevSlide = () => {
    setIsAutoPlay(false);
    setSlideIndex((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  };

  const handleNextSlide = () => {
    setIsAutoPlay(false);
    setSlideIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
  };

  return (
    <>
      {/* About VANTIQ & Clear Interactive Image Show */}
      <section ref={aboutRef} id="about" className="py-16 lg:py-24 bg-[#EEF2F7] border-b border-slate-200">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <p className="inline-flex items-center gap-1.5 text-sm font-display font-semibold text-[#0284C7]">
                  <MapPin className="w-4 h-4" />
                  Headquartered in {COIMBATORE_OFFICE.region}
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0A1F44]">
                  Your Growth Is Our Engineering Mission
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  Operating from our engineering hub in Coimbatore, VANTIQ Global Solutions partners
                  with startups, textile exporters, retail chains, and enterprises across India and
                  abroad to replace fragmented spreadsheets with cohesive dynamic web, ERP, CRM,
                  billing, and mobile software.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BRAND_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        {pillar.icon}
                        <h3 className="text-sm font-display font-bold text-[#0A1F44]">
                          {pillar.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clear Interactive Image Show Gallery */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="h-full rounded-2xl bg-[#0A1F44] border border-slate-300 overflow-hidden flex flex-col justify-between">
                {/* Top Toolbar */}
                <div className="px-5 py-3.5 bg-[#071734] border-b border-white/10 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-display font-semibold text-[#00E0FF] truncate">
                      {currentSlide.title}
                    </p>
                    <p className="text-[11px] text-slate-300 truncate">{currentSlide.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-xs text-slate-300 mr-1 tabular-nums">
                      0{slideIndex + 1}/0{SHOWCASE_SLIDES.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsAutoPlay((p) => !p)}
                      aria-label={isAutoPlay ? 'Pause image slideshow' : 'Play image slideshow'}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    >
                      {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageModalOpen(true)}
                      aria-label="Inspect full-screen image"
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5 text-[#00E0FF]" />
                    </button>
                  </div>
                </div>

                {/* Main Clear Image Viewport */}
                <div className="relative aspect-[16/10] w-full bg-[#06132B] flex items-center justify-center overflow-hidden">
                  {!failedSlides[currentSlide.id] ? (
                    <img
                      key={currentSlide.id}
                      src={currentSlide.src}
                      alt={currentSlide.title}
                      referrerPolicy="no-referrer"
                      onClick={() => setImageModalOpen(true)}
                      onError={() =>
                        setFailedSlides((prev) => ({ ...prev, [currentSlide.id]: true }))
                      }
                      className={`w-full h-full cursor-pointer transition-opacity duration-300 ${
                        currentSlide.fit === 'contain'
                          ? 'object-contain p-2 bg-[#06132B]'
                          : 'object-cover object-center'
                      }`}
                    />
                  ) : (
                    <div className="p-8 text-center text-white">
                      <p className="text-xl font-display font-bold tracking-wider">
                        VANTIQ GLOBAL SOLUTIONS
                      </p>
                      <p className="mt-1 text-sm text-[#00E0FF]">{currentSlide.title}</p>
                    </div>
                  )}

                  {/* Left / Right Slide Arrows */}
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0A1F44]/85 hover:bg-[#0A1F44] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#0A1F44]/85 hover:bg-[#0A1F44] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                {/* Thumbnail Strip + Brand Palette Footer */}
                <div className="p-4 bg-[#0A1F44] border-t border-white/10 space-y-3">
                  <div className="grid grid-cols-6 gap-2" role="tablist" aria-label="Image gallery thumbnails">
                    {SHOWCASE_SLIDES.map((slide, idx) => {
                      const isActive = idx === slideIndex;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`Show ${slide.title}`}
                          onClick={() => {
                            setIsAutoPlay(false);
                            setSlideIndex(idx);
                          }}
                          className={`relative aspect-[16/10] rounded-md overflow-hidden border transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#00E0FF] ring-2 ring-[#00E0FF]/50 opacity-100'
                              : 'border-white/15 opacity-60 hover:opacity-95'
                          }`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs">
                    <span className="text-slate-300">
                      Coimbatore Studio · Click any image to zoom
                    </span>
                    <div className="flex items-center gap-2.5 font-mono text-[11px] text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#0A1F44] border border-white/30" />
                        #0A1F44
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#00A8FF]" />
                        #00A8FF
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2.5 h-2.5 rounded-sm bg-[#00E0FF]" />
                        #00E0FF
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Architecture & MUI Tabbed Tech Stack + Process */}
      <section ref={techRef} id="solutions" className="py-16 lg:py-24 bg-[#0A1F44] text-white border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="gsap-reveal max-w-2xl">
            <p className="text-sm font-display font-semibold text-[#00E0FF]">
              Engineering Stack &amp; Delivery Process
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-white">
              Modern Frameworks Backed by Disciplined Execution
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              We build with Next.js, React, Material UI, GSAP, TypeScript, and PostgreSQL—pairing
              clean interfaces with hardened financial and inventory logic.
            </p>
          </div>

          {/* MUI Tabs Stack Explorer */}
          <div className="gsap-reveal mt-10 rounded-2xl bg-[#071734] border border-white/12 p-5 sm:p-8">
            <Tabs
              value={techTab}
              onChange={(_, next) => setTechTab(next)}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="VANTIQ technology stack categories"
              sx={{
                borderBottom: '1px solid rgba(255,255,255,0.12)',
                '& .MuiTabs-indicator': {
                  backgroundColor: '#00E0FF',
                  height: 3,
                },
                '& .MuiTab-root': {
                  color: '#94A3B8',
                  fontSize: '0.875rem',
                  px: 2.5,
                  '&.Mui-selected': {
                    color: '#FFFFFF',
                  },
                },
              }}
            >
              {TECH_STACK_TABS.map((tab) => (
                <Tab key={tab.label} label={tab.label} />
              ))}
            </Tabs>

            <div className="pt-6">
              <p className="text-sm text-slate-300 mb-6">{currentStack.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {currentStack.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-[#0A1F44] border border-white/10 p-5"
                  >
                    <h3 className="text-sm font-display font-bold text-[#00E0FF]">
                      {item.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4-Step Delivery Workflow */}
          <div className="gsap-reveal mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl bg-[#081A3A] border border-white/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-sm font-bold text-[#00E0FF] tabular-nums">
                    {item.step}.
                  </span>
                  <h3 className="mt-2.5 text-lg font-display font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-Screen Clear Image Lightbox Dialog */}
      <Dialog
        open={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        maxWidth="lg"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: '#0A1F44',
              border: '1px solid rgba(255,255,255,0.15)',
            },
          },
        }}
      >
        <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 text-white">
          <div>
            <span className="text-sm font-display font-semibold block">
              {currentSlide.title}
            </span>
            <span className="text-xs text-slate-300">{currentSlide.subtitle}</span>
          </div>
          <div className="flex items-center gap-1">
            <IconButton
              aria-label="Previous slide in full view"
              onClick={handlePrevSlide}
              sx={{ color: '#CBD5E1' }}
            >
              <ChevronLeft className="w-5 h-5" />
            </IconButton>
            <IconButton
              aria-label="Next slide in full view"
              onClick={handleNextSlide}
              sx={{ color: '#CBD5E1' }}
            >
              <ChevronRight className="w-5 h-5" />
            </IconButton>
            <IconButton
              aria-label="Close image preview"
              onClick={() => setImageModalOpen(false)}
              sx={{ color: '#CBD5E1' }}
            >
              <X className="w-5 h-5" />
            </IconButton>
          </div>
        </div>
        <DialogContent sx={{ p: 2, backgroundColor: '#06132B' }}>
          <img
            src={currentSlide.src}
            alt={currentSlide.title}
            referrerPolicy="no-referrer"
            className="w-full max-h-[75vh] object-contain mx-auto rounded-lg"
          />
        </DialogContent>
      </Dialog>
    </>
  );
};
