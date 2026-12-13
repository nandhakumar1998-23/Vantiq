import React, { useState } from 'react';
import { ProjectVisualKind } from '../data/vantiqData';

interface ProjectVisualPreviewProps {
  imageUrl?: string;
  visualKind?: ProjectVisualKind;
  title: string;
  client: string;
}

const ArchitecturalSvgPreview: React.FC<{ kind: ProjectVisualKind; client: string }> = ({
  kind,
  client,
}) => {
  if (kind === 'dynamic-web') {
    return (
      <div className="w-full h-full bg-[#0A1F44] p-5 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#00E0FF]">
          <span>DYNAMIC CMS ENGINE</span>
          <span>SSR · 98/100</span>
        </div>
        <svg viewBox="0 0 320 150" className="w-full h-auto my-2" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="304" height="134" rx="10" fill="#071734" stroke="#1E3A6E" />
          <rect x="20" y="22" width="110" height="10" rx="3" fill="#00E0FF" fillOpacity="0.85" />
          <rect x="20" y="40" width="76" height="6" rx="2" fill="#94A3B8" fillOpacity="0.45" />
          <rect x="20" y="60" width="84" height="64" rx="6" fill="#0F2D61" stroke="#00A8FF" strokeOpacity="0.45" />
          <rect x="114" y="60" width="84" height="64" rx="6" fill="#0F2D61" stroke="#1E3A6E" />
          <rect x="208" y="60" width="84" height="64" rx="6" fill="#0F2D61" stroke="#1E3A6E" />
          <rect x="30" y="72" width="44" height="6" rx="2" fill="#00E0FF" />
          <rect x="30" y="84" width="60" height="5" rx="2" fill="#CBD5E1" fillOpacity="0.5" />
          <rect x="124" y="72" width="44" height="6" rx="2" fill="#00A8FF" />
          <rect x="124" y="84" width="60" height="5" rx="2" fill="#CBD5E1" fillOpacity="0.5" />
          <rect x="218" y="72" width="44" height="6" rx="2" fill="#00A8FF" />
          <rect x="218" y="84" width="60" height="5" rx="2" fill="#CBD5E1" fillOpacity="0.5" />
        </svg>
        <div className="text-xs text-slate-300 font-medium truncate">{client} · Live B2B Catalog</div>
      </div>
    );
  }

  if (kind === 'saas-billing') {
    return (
      <div className="w-full h-full bg-[#071734] p-5 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#00E0FF]">
          <span>RECURRING BILLING CORE</span>
          <span>14K+ INVOICES/MO</span>
        </div>
        <svg viewBox="0 0 320 150" className="w-full h-auto my-2" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="304" height="134" rx="10" fill="#0A1F44" stroke="#1E3A6E" />
          <path d="M26 112 L78 88 L130 94 L184 58 L238 42 L292 28" stroke="#00E0FF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M26 112 L78 88 L130 94 L184 58 L238 42 L292 28 L292 126 L26 126 Z" fill="#00A8FF" fillOpacity="0.14" />
          <rect x="24" y="22" width="88" height="28" rx="6" fill="#0F2D61" stroke="#00A8FF" strokeOpacity="0.4" />
          <rect x="34" y="30" width="46" height="5" rx="2" fill="#00E0FF" />
          <rect x="34" y="39" width="62" height="4" rx="2" fill="#94A3B8" fillOpacity="0.6" />
        </svg>
        <div className="text-xs text-slate-300 font-medium truncate">{client} · GST &amp; Auto-Dunning</div>
      </div>
    );
  }

  if (kind === 'fintech-growth') {
    return (
      <div className="w-full h-full bg-[#0A1F44] p-5 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#00E0FF]">
          <span>FINTECH PORTAL &amp; SEO</span>
          <span>+145% LEADS</span>
        </div>
        <svg viewBox="0 0 320 150" className="w-full h-auto my-2" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="304" height="134" rx="10" fill="#071734" stroke="#1E3A6E" />
          <rect x="24" y="26" width="128" height="98" rx="6" fill="#0F2D61" stroke="#1E3A6E" />
          <rect x="36" y="40" width="96" height="8" rx="2" fill="#00E0FF" fillOpacity="0.8" />
          <rect x="36" y="58" width="104" height="14" rx="4" fill="#0A1F44" stroke="#00A8FF" strokeOpacity="0.5" />
          <rect x="36" y="80" width="104" height="14" rx="4" fill="#0A1F44" stroke="#1E3A6E" />
          <rect x="36" y="102" width="64" height="12" rx="4" fill="#00A8FF" />
          <rect x="172" y="84" width="20" height="40" rx="3" fill="#1E3A6E" />
          <rect x="202" y="66" width="20" height="58" rx="3" fill="#00A8FF" fillOpacity="0.7" />
          <rect x="232" y="48" width="20" height="76" rx="3" fill="#00A8FF" />
          <rect x="262" y="30" width="20" height="94" rx="3" fill="#00E0FF" />
        </svg>
        <div className="text-xs text-slate-300 font-medium truncate">{client} · Dynamic Calculator Funnel</div>
      </div>
    );
  }

  if (kind === 'coldchain-erp') {
    return (
      <div className="w-full h-full bg-[#071734] p-5 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#00E0FF]">
          <span>COLD CHAIN ERP LEDGER</span>
          <span>85K BATCHES/YR</span>
        </div>
        <svg viewBox="0 0 320 150" className="w-full h-auto my-2" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="304" height="134" rx="10" fill="#0A1F44" stroke="#1E3A6E" />
          <circle cx="72" cy="75" r="38" stroke="#1E3A6E" strokeWidth="8" />
          <path d="M72 37 A38 38 0 1 1 38 92" stroke="#00E0FF" strokeWidth="8" strokeLinecap="round" />
          <rect x="136" y="34" width="154" height="20" rx="4" fill="#0F2D61" />
          <rect x="136" y="64" width="154" height="20" rx="4" fill="#0F2D61" />
          <rect x="136" y="94" width="154" height="20" rx="4" fill="#0F2D61" />
          <rect x="146" y="41" width="70" height="6" rx="2" fill="#00E0FF" />
          <rect x="146" y="71" width="94" height="6" rx="2" fill="#00A8FF" />
          <rect x="146" y="101" width="54" height="6" rx="2" fill="#94A3B8" />
        </svg>
        <div className="text-xs text-slate-300 font-medium truncate">{client} · FIFO Batch Telemetry</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#0A1F44] p-5 flex flex-col justify-between text-white select-none">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#00E0FF]">
        <span>CRM &amp; MEMBER APP</span>
        <span>+64% RETENTION</span>
      </div>
      <svg viewBox="0 0 320 150" className="w-full h-auto my-2" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="304" height="134" rx="10" fill="#071734" stroke="#1E3A6E" />
        <rect x="28" y="24" width="76" height="102" rx="10" fill="#0F2D61" stroke="#00A8FF" strokeOpacity="0.6" />
        <rect x="40" y="38" width="52" height="8" rx="2" fill="#00E0FF" />
        <rect x="40" y="54" width="52" height="24" rx="4" fill="#0A1F44" />
        <rect x="40" y="86" width="52" height="24" rx="4" fill="#0A1F44" />
        <rect x="122" y="28" width="170" height="44" rx="6" fill="#0F2D61" stroke="#1E3A6E" />
        <rect x="134" y="40" width="84" height="6" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="134" y="52" width="124" height="5" rx="2" fill="#00E0FF" fillOpacity="0.7" />
        <rect x="122" y="82" width="170" height="44" rx="6" fill="#0F2D61" stroke="#1E3A6E" />
        <rect x="134" y="94" width="98" height="6" rx="2" fill="#FFFFFF" fillOpacity="0.85" />
        <rect x="134" y="106" width="110" height="5" rx="2" fill="#00A8FF" fillOpacity="0.7" />
      </svg>
      <div className="text-xs text-slate-300 font-medium truncate">{client} · Multi-Studio Booking</div>
    </div>
  );
};

export const ProjectVisualPreview: React.FC<ProjectVisualPreviewProps> = ({
  imageUrl,
  visualKind = 'dynamic-web',
  title,
  client,
}) => {
  const [imgError, setImgError] = useState(false);

  if (imageUrl && !imgError) {
    return (
      <img
        src={imageUrl}
        alt={`${client} — ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
    );
  }

  return <ArchitecturalSvgPreview kind={visualKind} client={client} />;
};
