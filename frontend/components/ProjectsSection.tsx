import { useState, useEffect } from 'react';
import { ArrowUpRight, Github, Layers, X, ArrowRight, Search } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

type FilterCategory = 'All' | 'Full Stack' | 'Machine Learning' | 'Backend & APIs';

const FILTERS: FilterCategory[] = ['All', 'Full Stack', 'Machine Learning', 'Backend & APIs'];

export function ProjectsSection() {
  const { data } = usePortfolio();
  const PROJECTS = data.projects;
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFlowStep, setActiveFlowStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveFlowStep((prev) => (prev + 1) % 4);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesCategory = activeFilter === 'All' || project.category === activeFilter;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    const haystack = [project.title, project.subtitle, project.summary, ...project.tags]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header + Interactive Category Filter & Tech Search */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10">
            <div>
              <p className="text-xs font-medium text-[#F94D1E] mb-2">
                04. Selected Engineering Work
              </p>
              <h2 className="font-display text-2xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                Featured Projects
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Instant Tech Stack Filter Input */}
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by tech (Java, Python...)"
                  aria-label="Filter projects by technology or keyword"
                  className="w-full sm:w-56 pl-8 pr-3 py-1.5 text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-[#F94D1E] transition-colors"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter projects by domain"
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg self-start sm:self-auto"
              >
                {FILTERS.map((filter) => {
                  const isSelected = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E] ${
                        isSelected
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                          : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                      }`}
                    >
                      {filter === 'All' ? 'All Projects' : filter}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Projects List or Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="p-10 text-center bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl space-y-3">
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No projects matched &ldquo;{searchQuery}&rdquo; in {activeFilter}.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#F94D1E] hover:bg-[#e03e12] rounded-lg transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 90}>
                <article className="group bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-1 shadow-xs hover:shadow-md">
                  <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                    {/* Left Details Column */}
                    <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between gap-6">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums">
                          <span className="text-[#F94D1E] font-semibold">
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{project.year}</span>
                        </div>

                        <div>
                          <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="text-left hover:text-[#F94D1E] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E] rounded-sm"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400 mt-1">
                            {project.subtitle}
                          </p>
                        </div>

                        <p className="text-sm md:text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-300">
                          {project.summary}
                        </p>

                        <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 leading-relaxed pt-1">
                          {project.tags.join(' · ')}
                        </p>
                      </div>

                      {/* Action Bar */}
                      <div className="flex flex-wrap items-center gap-4 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#F94D1E] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-[#F94D1E] dark:hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F94D1E]"
                        >
                          <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Case Study</span>
                        </button>

                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300 hover:text-[#F94D1E] transition-colors whitespace-nowrap shrink-0 py-1.5"
                          >
                            <Github className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{link.label}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Right System Architecture Blueprint Column with Live Flow Stepper */}
                    <div className="lg:col-span-5 bg-zinc-50 dark:bg-[#0D0D10] border-t lg:border-t-0 lg:border-l border-zinc-200 dark:border-zinc-800 p-6 md:p-8 flex flex-col justify-between gap-6">
                      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400">
                        <span>Request Flow Architecture</span>
                        <span className="tabular-nums">{project.architecture.length} Layers</span>
                      </div>

                      <div className="space-y-3 my-auto">
                        {project.architecture.map((node, idx) => {
                          const isFlowActive = idx === activeFlowStep;
                          return (
                            <div key={node.title} className="relative">
                              <div
                                className={`flex items-start justify-between gap-3 p-3.5 rounded-lg border transition-all duration-300 ${
                                  isFlowActive
                                    ? 'bg-white dark:bg-[#17171C] border-[#F94D1E]/70 translate-x-1 shadow-xs'
                                    : 'bg-white dark:bg-[#141418] border-zinc-200 dark:border-zinc-800'
                                }`}
                              >
                                <div>
                                  <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                                    {node.title}
                                  </p>
                                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                                    {node.detail}
                                  </p>
                                </div>
                                <span
                                  className={`font-mono text-[11px] tabular-nums shrink-0 transition-colors ${
                                    isFlowActive ? 'text-[#F94D1E] font-semibold' : 'text-zinc-400'
                                  }`}
                                >
                                  0{idx + 1}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-between w-full text-xs font-medium text-zinc-600 dark:text-zinc-400 hover:text-[#F94D1E] transition-colors pt-2 cursor-pointer"
                      >
                        <span>View full engineering breakdown</span>
                        <ArrowRight
                          className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/75 backdrop-blur-xs animate-reveal"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-2xl p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200 dark:border-zinc-800">
              <div>
                <p className="text-xs font-mono text-[#F94D1E] tabular-nums mb-1">
                  {selectedProject.index} · {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="modal-project-title"
                  className="font-display text-xl md:text-2xl font-bold text-zinc-950 dark:text-zinc-50"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                  {selectedProject.role}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study modal"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-50 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="py-6 space-y-6">
              <div>
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                  Project Overview
                </h4>
                <p className="text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                  Key Engineering Contributions
                </h4>
                <ul className="space-y-2.5 text-sm leading-[1.65] text-zinc-600 dark:text-zinc-300">
                  {selectedProject.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="font-mono text-xs text-[#F94D1E] mt-1 tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
                  System Layers
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedProject.architecture.map((layer) => (
                    <div
                      key={layer.title}
                      className="p-3.5 bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 rounded-lg"
                    >
                      <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {layer.title}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                        {layer.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  Technology Stack
                </h4>
                <p className="text-xs font-mono text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {selectedProject.tags.join(' · ')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-zinc-200 dark:border-zinc-800">
              <div className="flex flex-wrap items-center gap-3">
                {selectedProject.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#F94D1E] hover:bg-[#e03e12] rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    <Github className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 text-xs font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-zinc-50 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
