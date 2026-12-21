import { useState, useEffect } from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { Reveal } from './Reveal';

export function AboutExperience() {
  const { data } = usePortfolio();
  const PROFILE = data.profile;
  const EXPERIENCE = data.experience;
  const EDUCATION = data.education;
  const WORKFLOW_STEPS = data.workflowSteps;

  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || paused) return;

    const timer = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % WORKFLOW_STEPS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused, WORKFLOW_STEPS.length]);

  const activeWorkflow = WORKFLOW_STEPS[activeStepIdx] ?? WORKFLOW_STEPS[0];

  return (
    <>
      {/* About & Interactive Engineering Workflow Section */}
      <section id="about" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#F94D1E] mb-2">
                  01. Profile & Focus
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  About Me
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-5 text-base leading-[1.7] text-zinc-600 dark:text-zinc-400 max-w-2xl">
                <p className="text-zinc-900 dark:text-zinc-200 font-medium text-lg">
                  {PROFILE.aboutExtended}
                </p>
                <p>
                  Grounded in strong Object-Oriented Programming, relational database modeling, and
                  Software Development Life Cycle (SDLC) practices, I enjoy bridging resilient backend
                  APIs with intuitive, high-contrast user interfaces that feel effortless to use.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Interactive Animated Engineering Process Stepper */}
          <Reveal delay={100}>
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl p-6 md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-zinc-200/80 dark:border-zinc-800/80">
                <div>
                  <p className="text-xs font-mono text-[#F94D1E] mb-1">
                    Engineering Methodology
                  </p>
                  <h3 className="font-display text-lg md:text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    How I Build Full-Stack Applications
                  </h3>
                </div>

                <div
                  role="tablist"
                  aria-label="Engineering workflow stages"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {WORKFLOW_STEPS.map((step, idx) => {
                    const isActive = idx === activeStepIdx;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveStepIdx(idx)}
                        className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#F94D1E] text-white shadow-xs'
                            : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                        }`}
                      >
                        {step.stepNumber}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                key={activeWorkflow.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-6 animate-role"
              >
                <div className="lg:col-span-7 space-y-2.5">
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    Stage {activeWorkflow.stepNumber} · {activeWorkflow.subtitle}
                  </p>
                  <h4 className="font-display text-xl font-bold text-zinc-950 dark:text-zinc-50">
                    {activeWorkflow.title}
                  </h4>
                  <p className="text-sm md:text-[15px] leading-[1.7] text-zinc-600 dark:text-zinc-400">
                    {activeWorkflow.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between p-4 bg-zinc-50 dark:bg-[#0D0D10] border border-zinc-200 dark:border-zinc-800 rounded-lg">
                  <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-3">
                    Core Tools Applied
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 text-xs font-medium text-zinc-800 dark:text-zinc-200">
                    {activeWorkflow.tools.map((tool) => (
                      <div
                        key={tool}
                        className="px-3 py-2 bg-white dark:bg-[#141418] border border-zinc-200 dark:border-zinc-800 rounded-md truncate"
                      >
                        {tool}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Experience & Education Section */}
      <section id="experience" className="py-16 md:py-24 border-b border-zinc-200 dark:border-zinc-800/80">
        <div className="max-w-[1200px] mx-auto px-6 space-y-16">
          {/* Experience Row */}
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#F94D1E] mb-2">
                  02. Industry Experience
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Work History
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                {EXPERIENCE.map((exp) => (
                  <article
                    key={exp.id}
                    className="p-6 md:p-8 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-zinc-200/80 dark:border-zinc-800/80">
                      <div>
                        <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-zinc-50">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-[#F94D1E] mt-0.5">
                          {exp.company} · {exp.location}
                        </p>
                      </div>
                      <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400 tabular-nums">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm md:text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
                      {exp.highlights.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#F94D1E] mt-1 select-none tabular-nums"
                          >
                            0{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Education Row */}
          <Reveal delay={100}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-8 border-t border-zinc-200/70 dark:border-zinc-800/60">
              <div className="lg:col-span-4">
                <p className="text-xs font-medium text-[#F94D1E] mb-2">
                  03. Academic Background
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Education
                </h2>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {EDUCATION.map((edu) => (
                  <article
                    key={edu.id}
                    className="p-6 bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 rounded-xl flex flex-col justify-between gap-4 hover:-translate-y-1 transition-all duration-200"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 tabular-nums mb-2">
                        <span>{edu.period}</span>
                        <span className="text-zinc-900 dark:text-zinc-100 font-semibold">
                          {edu.score}
                        </span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 dark:text-zinc-50 leading-snug">
                        {edu.degree}
                      </h3>
                    </div>

                    <div className="text-sm text-zinc-600 dark:text-zinc-400 pt-3 border-t border-zinc-200/70 dark:border-zinc-800/70">
                      <p className="font-medium text-zinc-800 dark:text-zinc-200">
                        {edu.institution}
                      </p>
                      <p className="text-xs mt-0.5">{edu.location}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
