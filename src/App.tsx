/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { vantiqTheme } from './theme/vantiqTheme';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { AboutAndTechSection } from './components/AboutAndTechSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useRouter } from './hooks/useRouter';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [preselectedInterest, setPreselectedInterest] = useState<string | undefined>(undefined);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { pathname, route, navigate } = useRouter();

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, [pathname]);

  const goToContact = (interest?: string) => {
    if (interest) {
      setPreselectedInterest(interest);
    }
    if (route.page === 'home') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/contact');
  };

  const renderPage = () => {
    if (route.page === 'services' || route.page === 'service-detail') {
      return (
        <ServiceDetailPage
          slug={route.slug}
          onNavigate={navigate}
          onRequestConsultation={(serviceId) => goToContact(serviceId)}
        />
      );
    }

    if (route.page === 'projects' || route.page === 'project-detail') {
      return (
        <ProjectDetailPage
          slug={route.slug}
          onNavigate={navigate}
          onRequestConsultation={(projectTitle) => goToContact(projectTitle)}
        />
      );
    }

    if (route.page === 'solutions') {
      return (
        <div>
          <div className="bg-[#0A1F44] text-white pt-10 pb-2">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#00E0FF] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-white">Solutions &amp; Architecture</span>
              </nav>
            </div>
          </div>
          <AboutAndTechSection />
          <ServicesSection
            onSelectService={(serviceId) => goToContact(serviceId)}
            onOpenServicePage={(serviceId) => navigate(`/services/${serviceId}`)}
          />
        </div>
      );
    }

    if (route.page === 'about') {
      return (
        <div>
          <div className="bg-[#0A1F44] text-white py-10 border-b border-white/10">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#00E0FF] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-white">About VANTIQ</span>
              </nav>
              <h1 className="mt-3 text-3xl sm:text-4xl font-display font-extrabold">
                About VANTIQ Global Solutions — Coimbatore
              </h1>
            </div>
          </div>
          <AboutAndTechSection />
          <ContactSection preselectedInterest={preselectedInterest} />
        </div>
      );
    }

    if (route.page === 'contact') {
      return (
        <div>
          <div className="bg-[#0A1F44] text-white py-10 border-b border-white/10">
            <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
              <nav aria-label="Breadcrumb" className="text-xs text-slate-400 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="hover:text-[#00E0FF] transition-colors cursor-pointer"
                >
                  Home
                </button>
                <span aria-hidden="true">/</span>
                <span className="text-white">Contact</span>
              </nav>
              <h1 className="mt-3 text-3xl sm:text-4xl font-display font-extrabold">
                Contact VANTIQ Coimbatore &amp; Engineering Leads
              </h1>
            </div>
          </div>
          <ContactSection preselectedInterest={preselectedInterest} />
        </div>
      );
    }

    return (
      <>
        <HeroSection onConsultClick={(serviceId) => goToContact(serviceId)} />
        <ServicesSection
          onSelectService={(serviceId) => goToContact(serviceId)}
          onOpenServicePage={(serviceId) => navigate(`/services/${serviceId}`)}
        />
        <AboutAndTechSection />
        <CaseStudiesSection
          onRequestPlan={(planName) => goToContact(planName)}
          onOpenProjectPage={(projectId) => navigate(`/projects/${projectId}`)}
          onViewAllProjects={() => navigate('/projects')}
        />
        <ContactSection preselectedInterest={preselectedInterest} />
      </>
    );
  };

  return (
    <ThemeProvider theme={vantiqTheme}>
      <CssBaseline />
      <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0A1F44]">
        <div
          ref={progressBarRef}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[3px] bg-[#00E0FF] origin-left z-[60] pointer-events-none"
          style={{ transform: 'scaleX(0)' }}
        />

        <Header
          currentPath={pathname}
          onNavigate={navigate}
          onConsultClick={() => goToContact()}
        />
        <main className="flex-1">{renderPage()}</main>
        <Footer onNavigate={navigate} />
      </div>
    </ThemeProvider>
  );
}
