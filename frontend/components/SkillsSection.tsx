import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export function SkillsSection() {
  const { data } = usePortfolio();
  const SKILL_GROUPS = data.skillGroups;
  const CODE_PREVIEWS = data.codePreviews;
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');
  const [activeTabId, setActiveTabId] = useState(CODE_PREVIEWS[0]?.id ?? '');
  const [copiedCode, setCopiedCode] = useState(false);

  const visibleGroups =
    selectedGroupId === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedGroupId);

  const activeSnippet =
    CODE_PREVIEWS.find((tab) => tab.id === activeTabId) ?? CODE_PREVIEWS[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(activeSnippet.snippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-[1200px] mx-auto px-6 space-y-14">
        <Reveal>
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-medium text-[#F94D1E] mb-2">
                  05. Capabilities & Stack
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Technical Skills
                </h2>
                <p className="text-sm leading-[1.65] text-zinc-600 dark:text-zinc-400 mt-2 max-w-lg">
                  Core languages, frameworks, relational databases, and machine learning tools used
                  across my academic and internship projects.
                </p>
              </div>

              {/* Interactive Skill Domain Filter */}
              <div
                role="tablist"
                aria-label="Filter technical skills by domain"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg self-start lg:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedGroupId === 'all'}
                  onClick={() => setSelectedGroupId('all')}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedGroupId === 'all'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                  }`}
                >
                  All Domains
                </button>
                {SKILL_GROUPS.map((group) => (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={selectedGroupId === group.id}
                    onClick={() => setSelectedGroupId(group.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedGroupId === group.id
                        ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                        : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                    }`}
                  >
                    {group.category.split('&')[0].trim()}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGroups.map((group) => (
                <div
                  key={group.id}
                  className="p-6 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl flex flex-col justify-between gap-4 hover:-translate-y-1 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 animate-role"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200/80 dark:border-zinc-800/80">
                    <h3 className="font-display text-base font-semibold text-zinc-950 dark:text-zinc-50">
                      {group.category}
                    </h3>
                    <span className="font-mono text-xs text-[#F94D1E] tabular-nums">
                      {group.items.length}
                    </span>
                  </div>

                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {group.items.map((item) => (
                      <li key={item} className="truncate" title={item}>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Interactive Code & Architecture Playground */}
        <Reveal delay={100}>
          <div className="bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-zinc-100/80 dark:bg-zinc-900/90 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-1" role="tablist" aria-label="Architecture code previews">
                {CODE_PREVIEWS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E] ${
                        isActive
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                aria-label="Copy code snippet"
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 rounded-md hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {copiedCode ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#F94D1E]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-between px-4 py-2.5 border-b border-zinc-200/80 dark:border-zinc-800/80 text-xs font-mono text-zinc-500 dark:text-zinc-400">
              <span>{activeSnippet.filename}</span>
              <span>{activeSnippet.stack}</span>
            </div>

            <div className="p-5 overflow-x-auto bg-zinc-50/50 dark:bg-[#0D0D10]">
              <pre
                key={activeSnippet.id}
                className="font-mono text-[12.5px] leading-[1.65] text-zinc-800 dark:text-zinc-200 tabular-nums animate-role"
              >
                <code>{activeSnippet.snippet}</code>
              </pre>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
