import { useState, useEffect } from 'react';
import {
  Sun,
  Moon,
  ArrowDownRight,
  Download,
  Github,
  Linkedin,
  Eye,
  Command,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface HeroProps {
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
  onOpenPalette: () => void;
}

const MARQUEE_ITEMS = [
  'Full Stack Engineering',
  'Java & Spring Boot',
  'React & TypeScript',
  'MySQL & PostgreSQL',
  'JWT Security & REST APIs',
  'NLP & Machine Learning',
];

function AnimatedMetricValue({ value }: { value: string }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2];
    const hasLeadingZero = match[1].startsWith('0') && !match[1].includes('.');
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

    let frame = 0;
    const totalFrames = 32;
    let rafId = 0;

    const tick = () => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      const current = target * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : hasLeadingZero && Math.round(current) < 10
            ? `0${Math.round(current)}`
            : `${Math.round(current)}`;

      setDisplay(`${formatted}${suffix}`);
      if (frame < totalFrames) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <>{display}</>;
}

export function Hero({ theme, onToggleTheme, onOpenPalette }: HeroProps) {
  const { data } = usePortfolio();
  const PROFILE = data.profile;
  const KEY_METRICS = data.keyMetrics;
  const [roleIndex, setRoleIndex] = useState(0);
  const [pointer, setPointer] = useState({ x: 0, y: 0, px: 62, py: 42, active: false });
  const [monochrome, setMonochrome] = useState(false);
  const [imgSrc, setImgSrc] = useState(PROFILE.portraitPrimary);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImgSrc(PROFILE.portraitPrimary);
  }, [PROFILE.portraitPrimary]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [PROFILE.rotatingRoles.length]);

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x: normX, y: normY, px, py, active: true });
  };

  const resetPointer = () => setPointer((prev) => ({ ...prev, x: 0, y: 0, active: false }));

  const handleImageError = () => {
    if (imgSrc !== PROFILE.portraitFallback) {
      setImgSrc(PROFILE.portraitFallback);
    } else {
      setImageError(true);
    }
  };

  return (
    <section
      id="top"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={resetPointer}
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      {/* Full-Hero Animated Background Portrait Stage */}
      <div className="relative min-h-[560px] md:min-h-[620px] flex flex-col justify-between">
        {/* Background Layer: Clear, Full-Visibility Animated Face + Multi-Depth Parallax */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none select-none"
        >
          {/* Ambient Glow Behind Portrait */}
          <div
            style={{
              transform: `translate3d(${pointer.x * -18}px, ${pointer.y * -14}px, 0px)`,
            }}
            className="absolute right-[4%] md:right-[10%] top-[8%] w-[360px] md:w-[520px] h-[360px] md:h-[520px] rounded-full bg-gradient-to-tr from-[#F94D1E]/35 via-orange-500/15 to-transparent blur-3xl transition-transform duration-300 ease-out"
          />

          {/* Outer Kinetic Orbital Ring */}
          <svg
            viewBox="0 0 500 500"
            className="absolute right-[-70px] sm:right-[1%] md:right-[6%] top-1/2 -translate-y-1/2 w-[390px] sm:w-[470px] md:w-[560px] h-[390px] sm:h-[470px] md:h-[560px] animate-orbit-slow opacity-85"
          >
            <defs>
              <linearGradient id="heroKineticOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F94D1E" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#a1a1aa" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F94D1E" stopOpacity="0.15" />
              </linearGradient>
            </defs>
            <ellipse
              cx="250"
              cy="250"
              rx="232"
              ry="180"
              fill="none"
              stroke="url(#heroKineticOrbit)"
              strokeWidth="2.2"
              strokeDasharray="18 12"
              transform="rotate(-20 250 250)"
            />
            <circle cx="452" cy="175" r="7.5" fill="#F94D1E" />
          </svg>

          {/* Inner Reverse Orbital Ring */}
          <svg
            viewBox="0 0 500 500"
            className="absolute right-[-40px] sm:right-[4%] md:right-[9%] top-1/2 -translate-y-1/2 w-[340px] sm:w-[420px] md:w-[490px] h-[340px] sm:h-[420px] md:h-[490px] animate-orbit-reverse opacity-60"
          >
            <ellipse
              cx="250"
              cy="250"
              rx="210"
              ry="230"
              fill="none"
              stroke="currentColor"
              className="text-zinc-400/50 dark:text-zinc-600/60"
              strokeWidth="1.25"
              transform="rotate(14 250 250)"
            />
            <circle cx="52" cy="292" r="5" fill="#F94D1E" />
          </svg>

          {/* Transparent Cutout Waist-Up Portrait with Original Hair & Shoulders/Hands Visible */}
          {!imageError && (
            <div
              className="absolute inset-y-0 right-0 w-full sm:w-[78%] md:w-[62%] lg:w-[56%] flex items-end justify-center pt-2"
              style={{
                maskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 86%, transparent 100%)',
              }}
            >
              <div
                style={{
                  transform: `perspective(1000px) rotateX(${pointer.y * -12}deg) rotateY(${pointer.x * 14}deg) translate3d(${pointer.x * 22}px, ${pointer.y * 14}px, 0px)`,
                }}
                className="w-full h-full flex items-end justify-center transition-transform duration-200 ease-out"
              >
                <img
                  src={imgSrc}
                  alt="Waist-up portrait of Keerthi G in blazer attire"
                  referrerPolicy="no-referrer"
                  onError={handleImageError}
                  className={`w-full h-full max-h-[600px] object-contain object-bottom animate-portrait-live transition-[filter,opacity] duration-500 ${
                    monochrome
                      ? 'grayscale contrast-[1.15] opacity-80 sm:opacity-95 md:opacity-100'
                      : 'grayscale-0 contrast-[1.06] opacity-75 sm:opacity-95 md:opacity-100'
                  }`}
                />
              </div>
            </div>
          )}

          {/* Measured Left-Only Scrim: Keeps Left Text Crisp While Leaving Her Hair & Face Unobstructed */}
          <div className="absolute inset-0 dark:hidden bg-gradient-to-r from-zinc-50 via-zinc-50/88 via-36% to-transparent to-78% md:via-zinc-50/82 md:via-32% md:to-transparent md:to-58%" />
          <div className="absolute inset-0 hidden dark:block bg-gradient-to-r from-[#070709] via-[#070709]/80 via-30% to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-zinc-50 via-zinc-50/35 to-transparent dark:from-[#070709] dark:via-[#070709]/35 dark:to-transparent" />

          {/* Interactive Cursor Spotlight */}
          <div
            className="absolute inset-0 transition-opacity duration-500 hidden md:block"
            style={{
              opacity: pointer.active ? 1 : 0,
              background: `radial-gradient(560px circle at ${pointer.px}% ${pointer.py}%, rgba(249, 77, 30, 0.14), transparent 60%)`,
            }}
          />
        </div>

        {/* Foreground Content Container */}
        <div className="max-w-[1200px] w-full mx-auto px-6 relative z-10 flex-1 flex flex-col justify-between pb-10 md:pb-12">
          {/* Top Row: Location Kicker + Quick Command Button + B&W Toggle + Hanging Theme Toggle */}
          <div className="flex items-center justify-between pt-3 pb-2 gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300">
              <span className="text-zinc-950 dark:text-zinc-50 font-semibold">
                {PROFILE.location}
              </span>
              <span aria-hidden="true">·</span>
              <span>B.E. Computer Science (2026)</span>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Command Palette Trigger */}
              <button
                type="button"
                onClick={onOpenPalette}
                aria-label="Open quick navigation palette"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-[#F94D1E] hover:text-[#F94D1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Command className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Quick Jump</span>
                <kbd className="hidden md:inline font-mono text-[10px] text-zinc-400 pl-1">
                  ⌘K
                </kbd>
              </button>

              {/* Portrait Finish Toggle (Color / B&W) */}
              <button
                type="button"
                onClick={() => setMonochrome((prev) => !prev)}
                aria-label={
                  monochrome
                    ? 'Switch background portrait to full color'
                    : 'Switch background portrait to monochrome'
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-[#F94D1E] hover:text-[#F94D1E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{monochrome ? 'Color' : 'B&W'}</span>
              </button>

              {/* Hanging Pendant Theme Toggle on Desktop */}
              <div className="hidden sm:flex flex-col items-center animate-sway">
                <div className="w-px h-6 bg-zinc-300 dark:bg-zinc-700" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                  title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                  className="w-10 h-10 rounded-full flex items-center justify-center bg-white/90 dark:bg-zinc-900/90 backdrop-blur-sm border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-100 hover:border-[#F94D1E] hover:text-[#F94D1E] dark:hover:border-[#F94D1E] dark:hover:text-[#F94D1E] shadow-sm transition-all duration-200 hover:scale-105 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E]"
                >
                  {theme === 'dark' ? (
                    <Sun className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Moon className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Direct Mobile Theme Toggle */}
              <button
                type="button"
                onClick={() => onToggleTheme(theme === 'dark' ? 'light' : 'dark')}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                className="sm:hidden inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-white/90 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-100 cursor-pointer"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-[#F94D1E]" aria-hidden="true" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#F94D1E]" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Left-Aligned Hero Typography Over Clear Full-Face Animated Background */}
          <div className="max-w-lg space-y-6 py-8 md:py-10 animate-reveal">
            <div className="space-y-2">
              <p className="text-lg md:text-xl font-medium text-zinc-700 dark:text-zinc-200">
                Hi, I&apos;m
              </p>
              <h1
                className="font-display font-black tracking-tight text-zinc-950 dark:text-zinc-50 leading-[0.95] uppercase"
                style={{ fontSize: 'clamp(2.75rem, 6vw, 4.75rem)', textWrap: 'balance' }}
              >
                KEERTHI G<span className="text-[#F94D1E]">.</span>
              </h1>
            </div>

            {/* Interactive Tilted Role Card */}
            <div className="pt-1">
              <button
                type="button"
                onClick={() =>
                  setRoleIndex((prev) => (prev + 1) % PROFILE.rotatingRoles.length)
                }
                title="Click to cycle engineering specializations"
                className="group relative inline-flex items-center gap-3 px-6 py-3.5 bg-white dark:bg-zinc-100 text-zinc-950 border border-zinc-300 dark:border-zinc-200 rounded-xl shadow-lg -rotate-1 hover:rotate-0 transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E]"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-1.5 left-4 right-4 h-2 flex justify-between px-1 pointer-events-none"
                >
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="w-1.5 h-3 rounded-sm bg-zinc-400 dark:bg-zinc-500 border border-zinc-600/30"
                    />
                  ))}
                </span>

                <span
                  key={roleIndex}
                  className="font-display text-base md:text-lg font-bold tracking-tight animate-role"
                >
                  {PROFILE.rotatingRoles[roleIndex]}
                </span>
              </button>
            </div>

            <p className="text-base md:text-[17px] leading-[1.68] text-zinc-800 dark:text-zinc-200 max-w-md">
              {PROFILE.summary}
            </p>

            {/* Primary CTA + Resume PDF */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#F94D1E] hover:bg-[#e03e12] rounded-xl transition-all duration-200 hover:-translate-y-0.5 shadow-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F94D1E]"
              >
                <span>View my work</span>
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-950/20 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform">
                  <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100 bg-white/85 dark:bg-zinc-900/80 backdrop-blur-xs border border-zinc-200 dark:border-zinc-800 hover:border-[#F94D1E] hover:text-[#F94D1E] dark:hover:text-[#F94D1E] rounded-xl transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F94D1E]"
              >
                <span>Resume</span>
                <Download className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-6 pt-3 text-sm">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-zinc-800 dark:text-zinc-200 hover:text-[#F94D1E] transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-zinc-800 dark:text-zinc-200 hover:text-[#F94D1E] transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Marquee Engineering Ribbon */}
      <div
        aria-hidden="true"
        className="border-y border-zinc-200 dark:border-zinc-800/80 bg-zinc-100/70 dark:bg-[#0D0D11] py-3.5 overflow-hidden select-none"
      >
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-6 px-4 text-xs font-mono uppercase tracking-wider text-zinc-600 dark:text-zinc-400 whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#F94D1E]">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* Full-Width 4-Column Animated Key Metrics Strip */}
      <div className="max-w-[1200px] mx-auto px-6 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-200 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
          {KEY_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="bg-white dark:bg-[#111114] px-6 py-5 flex flex-col justify-between gap-1 hover:bg-zinc-50 dark:hover:bg-zinc-900/70 transition-colors"
            >
              <span className="font-display text-2xl md:text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-zinc-50 tabular-nums">
                <AnimatedMetricValue value={metric.value} />
              </span>
              <span className="text-xs md:text-sm text-zinc-600 dark:text-zinc-400">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
