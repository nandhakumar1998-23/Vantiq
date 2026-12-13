import React, { useState } from 'react';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { Menu, X, Phone, ArrowRight } from 'lucide-react';
import { VantiqLogo } from './VantiqLogo';
import { TEAM_CONTACTS } from '../data/vantiqData';

const NAV_LINKS = [
  { label: 'Services', path: '/services' },
  { label: 'Solutions', path: '/solutions' },
  { label: 'Projects', path: '/projects' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onConsultClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onConsultClick,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0A1F44]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00E0FF] rounded-sm whitespace-nowrap shrink-0"
          aria-label="VANTIQ Global Solutions Home"
        >
          <VantiqLogo variant="light" />
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-200"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              currentPath === item.path || currentPath.startsWith(`${item.path}/`);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path);
                }}
                className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#00E0FF] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-white after:w-full'
                    : 'text-slate-200 hover:text-white after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onConsultClick}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-sm font-display font-semibold text-[#0A1F44] bg-[#00E0FF] hover:bg-[#33E7FF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Schedule Consultation
          </button>

          <div className="lg:hidden">
            <IconButton
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              sx={{
                color: '#FFFFFF',
                border: '1px solid rgba(255,255,255,0.16)',
                borderRadius: '8px',
                width: 40,
                height: 40,
              }}
            >
              <Menu className="w-5 h-5" />
            </IconButton>
          </div>
        </div>
      </div>

      {/* Responsive MUI Mobile Navigation Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 310,
              backgroundColor: '#0A1F44',
              color: '#FFFFFF',
              borderLeft: '1px solid rgba(255,255,255,0.1)',
            },
          },
        }}
      >
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <VantiqLogo variant="light" />
              <IconButton
                aria-label="Close navigation menu"
                onClick={() => setMobileOpen(false)}
                sx={{ color: '#CBD5E1' }}
              >
                <X className="w-5 h-5" />
              </IconButton>
            </div>

            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile Navigation">
              <button
                type="button"
                onClick={() => handleNavClick('/')}
                className={`w-full text-left px-3 py-3 rounded-lg text-base font-display font-medium transition-colors cursor-pointer ${
                  currentPath === '/'
                    ? 'bg-white/15 text-white'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                Home
              </button>
              {NAV_LINKS.map((item) => {
                const isActive =
                  currentPath === item.path || currentPath.startsWith(`${item.path}/`);
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNavClick(item.path)}
                    className={`w-full text-left px-3 py-3 rounded-lg text-base font-display font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onConsultClick();
              }}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-display font-semibold text-[#0A1F44] bg-[#00E0FF] hover:bg-[#33E7FF] rounded-lg transition-colors cursor-pointer"
            >
              Schedule Consultation
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="pt-6 border-t border-white/10 space-y-3">
            <p className="text-xs font-medium text-[#00E0FF]">Coimbatore Engineering Desk</p>
            {TEAM_CONTACTS.map((person) => (
              <a
                key={person.name}
                href={person.phoneHref}
                className="flex items-center justify-between py-1.5 text-sm text-slate-200 hover:text-white"
              >
                <span className="font-medium">{person.name}</span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 tabular-nums">
                  <Phone className="w-3.5 h-3.5 text-[#00A8FF]" />
                  {person.phoneDisplay}
                </span>
              </a>
            ))}
          </div>
        </div>
      </Drawer>
    </header>
  );
};
