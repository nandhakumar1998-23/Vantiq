import React, { useState } from 'react';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import { VantiqLogo } from './VantiqLogo';
import { COIMBATORE_OFFICE, SERVICES, TEAM_CONTACTS } from '../data/vantiqData';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [emailError, setEmailError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError('');
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim());
    if (!valid) {
      setEmailError('Enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-[#0A1F44] text-slate-300">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Coimbatore Location Column */}
          <div className="lg:col-span-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="inline-block"
            >
              <VantiqLogo variant="light" showSubtext />
            </a>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed max-w-sm">
              Vision Beyond Boundaries. Engineering scalable Dynamic Websites, E-Commerce, CRM,
              ERP, GST billing systems, mobile apps, and performance marketing.
            </p>
            <div className="mt-5 flex items-start gap-2 text-xs text-slate-300 leading-relaxed max-w-xs">
              <MapPin className="w-4 h-4 text-[#00E0FF] shrink-0 mt-0.5" />
              <span>{COIMBATORE_OFFICE.addressLine}</span>
            </div>
          </div>

          {/* Core Services Dynamic Page Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-display font-bold text-white">Dynamic Service Pages</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 8).map((s) => (
                <li key={s.id}>
                  <a
                    href={`/services/${s.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(`/services/${s.id}`);
                    }}
                    className="text-slate-300 hover:text-[#00E0FF] transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contacts Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-display font-bold text-white">Direct Contacts</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {TEAM_CONTACTS.map((person) => (
                <li key={person.name}>
                  <div className="font-display font-semibold text-white">{person.name}</div>
                  <a
                    href={person.phoneHref}
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-[#00E0FF] hover:text-white transition-colors tabular-nums mt-0.5"
                  >
                    <Phone className="w-3 h-3" />
                    {person.phoneDisplay}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-display font-bold text-white">
              Product &amp; Tech Updates
            </h3>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              Receive quarterly architecture notes and enterprise software release updates from our
              Coimbatore engineering desk.
            </p>

            {subscribed ? (
              <p className="mt-4 text-xs font-medium text-[#00E0FF]">
                Subscribed. Thank you for connecting with VANTIQ.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4">
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    aria-label="Work email for updates"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full min-w-0 px-3.5 py-2.5 rounded-lg bg-[#071734] border border-white/15 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00E0FF]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-3.5 py-2.5 rounded-lg bg-[#00E0FF] text-[#0A1F44] hover:bg-[#33E7FF] transition-colors shrink-0 cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {emailError && (
                  <p className="mt-1.5 text-xs text-rose-300">{emailError}</p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {new Date().getFullYear()} VANTIQ Global Solutions · Coimbatore, Tamil Nadu. All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/services');
              }}
              className="hover:text-white transition-colors"
            >
              Services
            </a>
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/solutions');
              }}
              className="hover:text-white transition-colors"
            >
              Solutions
            </a>
            <a
              href="/projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/projects');
              }}
              className="hover:text-white transition-colors"
            >
              10 Projects
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="hover:text-white transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
