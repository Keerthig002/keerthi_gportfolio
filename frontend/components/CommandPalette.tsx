import { useState, useEffect, useRef } from 'react';
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  Copy,
  Check,
  Sun,
  Moon,
  FileText,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: (next: 'light' | 'dark') => void;
}

interface PaletteAction {
  id: string;
  group: 'Navigate' | 'Projects & Code' | 'Quick Actions';
  label: string;
  hint: string;
  href?: string;
  onSelect?: () => void;
  external?: boolean;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
}: CommandPaletteProps) {
  const { data } = usePortfolio();
  const PROFILE = data.profile;
  const PROJECTS = data.projects;
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  const jumpTo = (hash: string) => {
    onClose();
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const actions: PaletteAction[] = [
    {
      id: 'nav-about',
      group: 'Navigate',
      label: 'About Me & Engineering Workflow',
      hint: '#about',
      onSelect: () => jumpTo('#about'),
    },
    {
      id: 'nav-exp',
      group: 'Navigate',
      label: 'Work History & Education',
      hint: '#experience',
      onSelect: () => jumpTo('#experience'),
    },
    {
      id: 'nav-projects',
      group: 'Navigate',
      label: 'Featured Projects',
      hint: '#projects',
      onSelect: () => jumpTo('#projects'),
    },
    {
      id: 'nav-skills',
      group: 'Navigate',
      label: 'Technical Skills & Code Samples',
      hint: '#skills',
      onSelect: () => jumpTo('#skills'),
    },
    {
      id: 'nav-contact',
      group: 'Navigate',
      label: 'Contact & Social Links',
      hint: '#contact',
      onSelect: () => jumpTo('#contact'),
    },
    ...PROJECTS.flatMap((project) =>
      project.links.map((link) => ({
        id: `${project.id}-${link.label}`,
        group: 'Projects & Code' as const,
        label: `${project.title.split('—')[0].trim()} · ${link.label}`,
        hint: 'GitHub',
        href: link.url,
        external: true,
      }))
    ),
    {
      id: 'action-resume',
      group: 'Quick Actions',
      label: 'Open Resume PDF',
      hint: 'PDF',
      href: PROFILE.resumeUrl,
      external: true,
    },
    {
      id: 'action-email',
      group: 'Quick Actions',
      label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
      hint: 'Copy',
      onSelect: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // Clipboard restricted
        }
      },
    },
    {
      id: 'action-theme',
      group: 'Quick Actions',
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      hint: 'Theme',
      onSelect: () => {
        onToggleTheme(theme === 'dark' ? 'light' : 'dark');
        onClose();
      },
    },
  ];

  const normalized = query.trim().toLowerCase();
  const filtered = normalized
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(normalized) ||
          a.group.toLowerCase().includes(normalized) ||
          a.hint.toLowerCase().includes(normalized)
      )
    : actions;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[12vh] px-4 bg-zinc-950/70 backdrop-blur-xs animate-reveal"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, GitHub repo, resume, or theme..."
            className="w-full text-sm bg-transparent text-zinc-950 dark:text-zinc-50 placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick jump palette"
            className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action List */}
        <div className="max-h-[56vh] overflow-y-auto p-2 space-y-1">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-zinc-500 dark:text-zinc-400">
              No matching commands found.
            </p>
          ) : (
            filtered.map((item) => {
              const inner = (
                <>
                  <span className="flex items-center gap-2.5 truncate">
                    {item.id === 'action-email' ? (
                      copied ? (
                        <Check className="w-4 h-4 text-[#F94D1E] shrink-0" aria-hidden="true" />
                      ) : (
                        <Copy className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      )
                    ) : item.id === 'action-theme' ? (
                      theme === 'dark' ? (
                        <Sun className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      ) : (
                        <Moon className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                      )
                    ) : item.id === 'action-resume' ? (
                      <FileText className="w-4 h-4 text-zinc-400 shrink-0" aria-hidden="true" />
                    ) : (
                      <ArrowRight
                        className="w-3.5 h-3.5 text-zinc-400 group-hover:text-[#F94D1E] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate font-medium">{item.label}</span>
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 shrink-0">
                    <span>{item.hint}</span>
                    {item.external && <ArrowUpRight className="w-3 h-3" aria-hidden="true" />}
                  </span>
                </>
              );

              if (item.href) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left rounded-lg text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 hover:text-[#F94D1E] transition-colors group"
                  >
                    {inner}
                  </a>
                );
              }

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.onSelect}
                  className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 text-left rounded-lg text-sm text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800/80 hover:text-[#F94D1E] transition-colors cursor-pointer group"
                >
                  {inner}
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2.5 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 flex items-center justify-between text-[11px] font-mono text-zinc-500">
          <span>Press ESC to close</span>
          <span>Ctrl / ⌘ + K</span>
        </div>
      </div>
    </div>
  );
}
