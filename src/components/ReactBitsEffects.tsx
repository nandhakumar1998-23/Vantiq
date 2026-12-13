import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import {
  ShoppingCart,
  Database,
  Users,
  Receipt,
  Smartphone,
  TrendingUp,
  ArrowUpRight,
} from 'lucide-react';
import { HERO_NODES } from '../data/vantiqData';

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  onClick?: () => void;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(0, 168, 255, 0.14)',
  onClick,
}) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={`relative overflow-hidden transition-transform duration-200 ease-out ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface CountUpMetricProps {
  end: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

export const CountUpMetric: React.FC<CountUpMetricProps> = ({
  end,
  suffix = '',
  prefix = '',
  decimals = 0,
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [value, setValue] = useState(end);

  useEffect(() => {
    if (!isInView) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setValue(end);
      return;
    }

    const duration = 900;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setValue(end);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [end, isInView]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
};

const NODE_ICONS: Record<string, React.ReactNode> = {
  ecommerce: <ShoppingCart className="w-4 h-4" />,
  erp: <Database className="w-4 h-4" />,
  crm: <Users className="w-4 h-4" />,
  billing: <Receipt className="w-4 h-4" />,
  mobile: <Smartphone className="w-4 h-4" />,
  marketing: <TrendingUp className="w-4 h-4" />,
};

interface HeroOrbitalVisualProps {
  onSelectService: (serviceId: string) => void;
}

export const HeroOrbitalVisual: React.FC<HeroOrbitalVisualProps> = ({ onSelectService }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = HERO_NODES[activeIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_NODES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-full min-h-[420px] rounded-2xl bg-[#071734] border border-white/12 p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
      {/* Architectural Global Grid & Orbital Ring */}
      <svg
        viewBox="0 0 480 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-10 w-[390px] h-[300px] opacity-35"
      >
        <circle cx="290" cy="145" r="115" stroke="#00A8FF" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="290" cy="145" r="82" stroke="#00E0FF" strokeWidth="0.9" strokeOpacity="0.6" />
        <ellipse cx="290" cy="145" rx="115" ry="42" stroke="#00A8FF" strokeWidth="0.9" strokeOpacity="0.55" />
        <ellipse cx="290" cy="145" rx="46" ry="115" stroke="#00A8FF" strokeWidth="0.9" strokeOpacity="0.55" />
        <path d="M120 210C185 110 315 55 430 92" stroke="#00E0FF" strokeWidth="1.4" strokeOpacity="0.7" />
        <circle cx="236" cy="108" r="3.5" fill="#00E0FF" />
        <circle cx="348" cy="84" r="3.5" fill="#00A8FF" />
        <circle cx="322" cy="182" r="3.5" fill="#00E0FF" />
      </svg>

      {/* Top Caption */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <p className="text-xs font-medium tracking-wide text-[#00E0FF]">
            Unified Enterprise Architecture
          </p>
          <p className="text-sm text-slate-300 mt-0.5">
            Select a module to inspect VANTIQ capabilities
          </p>
        </div>
        <span className="font-mono text-xs text-slate-300 tabular-nums whitespace-nowrap shrink-0">
          0{activeIndex + 1} / 0{HERO_NODES.length}
        </span>
      </div>

      {/* Interactive Module Selector Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-6">
        {HERO_NODES.map((node, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group text-left px-3.5 py-3 rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00E0FF] ${
                isActive
                  ? 'bg-[#0F2D61] border-[#00A8FF] text-white'
                  : 'bg-[#0A1F44]/70 border-white/10 text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={isActive ? 'text-[#00E0FF]' : 'text-slate-400 group-hover:text-[#00A8FF]'}>
                  {NODE_ICONS[node.id]}
                </span>
                <span className="text-xs font-display font-semibold whitespace-nowrap truncate">
                  {node.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Node Architectural Detail Surface */}
      <motion.div
        key={activeNode.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 rounded-xl bg-[#0A1F44] border border-white/12 p-5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-display font-bold text-white">
            {activeNode.label}
          </h3>
          <span className="font-mono text-xs font-medium text-[#00E0FF] tabular-nums">
            {activeNode.metric}
          </span>
        </div>
        <p className="text-sm text-slate-300 mt-2 leading-relaxed">
          {activeNode.detail}
        </p>
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-3">
          <span className="text-xs text-slate-400">
            Web · Cloud · Mobile Ready
          </span>
          <button
            type="button"
            onClick={() => onSelectService(activeNode.id)}
            className="inline-flex items-center gap-1.5 text-xs font-display font-semibold text-[#00E0FF] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Scope this solution
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
