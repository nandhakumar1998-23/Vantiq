import React, { useEffect, useRef, useState } from 'react';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
import {
  Phone,
  Copy,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { COIMBATORE_OFFICE, SERVICES, TEAM_CONTACTS } from '../data/vantiqData';
import { useGsapSectionReveal } from '../hooks/useGsapScroll';

interface ContactSectionProps {
  preselectedInterest?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedInterest }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('ecommerce');
  const [details, setDetails] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [snackMsg, setSnackMsg] = useState('');
  const sectionRef = useRef<HTMLElement>(null);

  useGsapSectionReveal(sectionRef, []);

  useEffect(() => {
    if (!preselectedInterest) return;
    const matchedService = SERVICES.find((s) => s.id === preselectedInterest);
    if (matchedService) {
      setService(matchedService.id);
    } else {
      setDetails(`Interested in: ${preselectedInterest}`);
    }
  }, [preselectedInterest]);

  const handleCopyNumber = async (personName: string, number: string) => {
    try {
      await navigator.clipboard.writeText(number);
      setSnackMsg(`Copied ${personName}'s number (${number})`);
    } catch {
      setSnackMsg(`${personName}: ${number}`);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!name.trim()) {
      setErrorMsg('Please enter your full name or company name.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid work or personal email address.');
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 8) {
      setErrorMsg('Please enter a valid phone number so our engineering lead can reach you.');
      return;
    }

    setSubmitted(true);
    setSnackMsg('Consultation request recorded. Our Coimbatore desk will reach out shortly.');
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-slate-200"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Coimbatore Office & Direct Leadership Contact Directory */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-display font-semibold text-[#0284C7]">
                Coimbatore Office &amp; Direct Engineering Desk
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#0A1F44]">
                Speak Directly With VANTIQ Builders
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Visit our Coimbatore engineering hub or call our leadership team directly to scope
                your dynamic website, E-Commerce, CRM, ERP, billing, mobile app, or digital
                marketing project.
              </p>

              {/* Coimbatore Location Card */}
              <div className="mt-6 rounded-2xl bg-[#0A1F44] text-white p-5 border border-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#00E0FF]">
                      <MapPin className="w-3.5 h-3.5" />
                      {COIMBATORE_OFFICE.city} Headquarters
                    </p>
                    <h3 className="mt-1 text-base font-display font-bold text-white">
                      {COIMBATORE_OFFICE.hubName}
                    </h3>
                  </div>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {COIMBATORE_OFFICE.addressLine}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <Clock className="w-3.5 h-3.5 text-[#00A8FF]" />
                    {COIMBATORE_OFFICE.hours}
                  </span>
                  <a
                    href={COIMBATORE_OFFICE.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-display font-semibold text-[#00E0FF] hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    Open in Maps
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="mt-4 space-y-3.5">
              {TEAM_CONTACTS.map((person) => (
                <div
                  key={person.name}
                  className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-[#00A8FF] transition-colors"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-display font-bold text-[#0A1F44]">
                        {person.name}
                      </h3>
                      <p className="text-xs font-medium text-[#0284C7]">{person.role}</p>
                    </div>
                    <a
                      href={person.phoneHref}
                      className="font-mono text-sm font-bold text-[#0A1F44] hover:text-[#0284C7] tabular-nums"
                    >
                      {person.phoneDisplay}
                    </a>
                  </div>

                  <p className="mt-1.5 text-xs text-slate-600">{person.specialty}</p>

                  <div className="mt-3.5 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-2">
                    <a
                      href={person.phoneHref}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0A1F44] text-white text-xs font-display font-semibold hover:bg-[#112D5E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#00E0FF]" />
                      Call Now
                    </a>

                    <a
                      href={`https://wa.me/${person.whatsappNumber}?text=${encodeURIComponent(
                        `Hello ${person.name}, I would like to discuss a project with VANTIQ Global Solutions.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2F7] text-[#0A1F44] text-xs font-display font-semibold hover:bg-[#E5EAF2] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#0284C7]" />
                      WhatsApp
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyNumber(person.name, person.phoneDisplay)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-700 text-xs font-display font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      Copy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Validated MUI Consultation Form */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="h-full rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-display font-bold text-[#0A1F44]">
                  Request a Technical Consultation &amp; Quote
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Share your requirements and our Coimbatore team will prepare an architecture
                  outline and delivery timeline within one business day.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-xl bg-[#F0F9FF] border border-[#00A8FF]/40 p-6">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-6 h-6 text-[#0284C7] shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-base font-display font-bold text-[#0A1F44]">
                          Request Received — Thank You, {name}
                        </h4>
                        <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                          We logged your inquiry for{' '}
                          <span className="font-semibold">
                            {SERVICES.find((s) => s.id === service)?.title ?? 'Custom Software'}
                          </span>
                          . For immediate scheduling, call Gokul ({TEAM_CONTACTS[0].phoneDisplay}),
                          Lokesh ({TEAM_CONTACTS[1].phoneDisplay}), or Nandhakumar (
                          {TEAM_CONTACTS[2].phoneDisplay}).
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setName('');
                            setEmail('');
                            setPhone('');
                            setDetails('');
                          }}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-display font-bold text-[#0284C7] hover:text-[#0A1F44] cursor-pointer"
                        >
                          Submit another inquiry
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form id="consultation-form" onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                    {errorMsg && (
                      <Alert severity="error" sx={{ borderRadius: '10px' }}>
                        {errorMsg}
                      </Alert>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <TextField
                        fullWidth
                        required
                        label="Your Name or Company"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g., Arjun / Kovai Exports"
                        size="medium"
                      />
                      <TextField
                        fullWidth
                        required
                        type="email"
                        label="Work Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        size="medium"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <TextField
                        fullWidth
                        required
                        type="tel"
                        label="Phone / WhatsApp Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        size="medium"
                      />

                      <FormControl fullWidth size="medium">
                        <InputLabel id="vantiq-service-label">Primary Solution Needed</InputLabel>
                        <Select
                          labelId="vantiq-service-label"
                          value={service}
                          label="Primary Solution Needed"
                          onChange={(e) => setService(e.target.value)}
                        >
                          {SERVICES.map((item) => (
                            <MenuItem key={item.id} value={item.id}>
                              {item.number}. {item.title}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </div>

                    <TextField
                      fullWidth
                      multiline
                      rows={6}
                      label="Project Scope, Modules & Timeline"
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us about your dynamic website, e-commerce storefront, ERP/CRM workflows, GST billing branches, mobile app, or digital marketing goals..."
                    />

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-slate-500">
                        Direct Coimbatore engineering review · Zero obligation quote
                      </span>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        sx={{
                          backgroundColor: '#0A1F44',
                          color: '#FFFFFF',
                          px: 4,
                          py: 1.5,
                          borderRadius: '10px',
                          fontWeight: 700,
                          '&:hover': {
                            backgroundColor: '#112D5E',
                          },
                        }}
                        endIcon={<ArrowRight className="w-4 h-4" />}
                      >
                        Send Consultation Request
                      </Button>
                    </div>
                  </form>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600">
                <div>
                  <div className="font-display font-bold text-[#0A1F44]">On-Site &amp; Remote</div>
                  <div className="mt-0.5">Coimbatore meetings &amp; global video sprints</div>
                </div>
                <div>
                  <div className="font-display font-bold text-[#0A1F44]">10+ Completed Builds</div>
                  <div className="mt-0.5">Proven across Retail, Logistics &amp; Healthcare</div>
                </div>
                <div>
                  <div className="font-display font-bold text-[#0A1F44]">Full Source Ownership</div>
                  <div className="mt-0.5">Clean Next.js, React, MUI &amp; Node codebases</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Snackbar
        open={Boolean(snackMsg)}
        autoHideDuration={3500}
        onClose={() => setSnackMsg('')}
        message={snackMsg}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </section>
  );
};
