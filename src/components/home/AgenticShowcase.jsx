import { useEffect, useState } from 'react';
import { ArrowRight, Bot, Briefcase, Check, GitBranch, Play, Sparkles, Terminal } from 'lucide-react';
import { AGENTIC_PILLARS } from '../../data/siteConfig';
import { usePrefersReducedMotion } from '../../hooks/useScrollReveal';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';
import SecondaryButton from '../shared/SecondaryButton';

const PILLAR_ICONS = {
  'ai-agents': Bot,
  'agentic-transformation': Sparkles,
  'engineering-automation': GitBranch,
  'business-services': Briefcase,
};

export default function AgenticShowcase() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(AGENTIC_PILLARS[0].id);
  const [visibleSteps, setVisibleSteps] = useState(1);
  const [runCounter, setRunCounter] = useState(0);

  const active =
    AGENTIC_PILLARS.find((pillar) => pillar.id === activeId) || AGENTIC_PILLARS[0];
  const traceSteps = active.trace || [];
  const stepCount = traceSteps.length;
  const effectiveVisibleSteps = prefersReducedMotion ? stepCount : visibleSteps;

  useEffect(() => {
    if (prefersReducedMotion || stepCount <= 1) return undefined;

    const timers = Array.from({ length: stepCount - 1 }, (_, idx) =>
      window.setTimeout(() => {
        setVisibleSteps(idx + 2);
      }, (idx + 1) * 320)
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [activeId, runCounter, prefersReducedMotion, stepCount]);

  const handleSelectPillar = (id) => {
    setActiveId(id);
    setVisibleSteps(1);
  };

  const handleSimulateRun = () => {
    setVisibleSteps(1);
    setRunCounter((c) => c + 1);
  };

  return (
    <section
      aria-labelledby="agentic-showcase-heading"
      className="border-y border-[#123B70]/10 bg-white py-18 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="agentic-showcase-heading"
            eyebrow="AGENTIC TRANSFORMATION ARCHITECTURE"
            title="How Our Autonomous Systems Operate."
            description="Explore how we combine AI agents, workflow orchestration, engineering automation, and business services into dependable production systems."
          />
        </div>

        {/* Interactive Pillar Tabs */}
        <Reveal variant="up" className="mt-10">
          <div
            role="tablist"
            aria-label="Agentic transformation capabilities"
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {AGENTIC_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.id] || Bot;
              const isSelected = pillar.id === active.id;

              return (
                <button
                  key={pillar.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectPillar(pillar.id)}
                  className={`group flex items-center gap-3.5 rounded-xl border p-4 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07832] ${
                    isSelected
                      ? 'border-[#123B70] bg-[#123B70] text-white shadow-[0_12px_28px_rgba(18,59,112,0.18)]'
                      : 'border-[#123B70]/12 bg-[#F1F5F9]/60 text-[#123B70] hover:-translate-y-0.5 hover:border-[#F07832]/60 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-transform duration-300 group-hover:scale-110 ${
                      isSelected
                        ? 'bg-[#F07832] text-white'
                        : 'bg-white text-[#123B70] shadow-xs group-hover:text-[#F07832]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p
                      className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                        isSelected ? 'text-[#F07832]' : 'text-[#273444]/60'
                      }`}
                    >
                      {pillar.badge}
                    </p>
                    <p className="truncate font-display text-sm font-bold">
                      {pillar.label}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Active Architecture Panel */}
        <div
          key={active.id}
          role="tabpanel"
          className="page-transition-enter mt-8 rounded-2xl border border-[#123B70]/12 bg-[#F1F5F9]/55 p-6 sm:p-10"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F07832]/30 bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#F07832]">
                {active.badge}
              </span>
              <h3 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-[#123B70] sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#273444] sm:text-base">
                {active.summary}
              </p>

              <ul className="mt-6 space-y-2.5">
                {active.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm text-[#273444]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F07832]/15 text-[#F07832]">
                      <Check className="h-3 w-3" aria-hidden="true" />
                    </span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <SecondaryButton to={active.ctaTo} variant="light">
                  <span>Explore {active.label}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </SecondaryButton>
              </div>
            </div>

            {/* 3-Stage Execution Pipeline + Live Agent Trace */}
            <div className="space-y-5 lg:col-span-7">
              <div className="rounded-2xl border border-[#123B70]/10 bg-white p-5 shadow-sm sm:p-7">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#273444]/60">
                  Execution Pipeline
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-3">
                  {active.pipeline.map((node, index) => (
                    <div
                      key={node.step}
                      className="group relative flex flex-col justify-between rounded-xl border border-[#123B70]/12 bg-[#F1F5F9]/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#F07832]/60 hover:bg-white hover:shadow-md"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-display text-xs font-extrabold uppercase tracking-wider text-[#F07832]">
                          {node.step}
                        </span>
                        {index < active.pipeline.length - 1 && (
                          <ArrowRight
                            className="hidden h-3.5 w-3.5 text-[#123B70]/35 sm:block"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                      <p className="mt-4 text-sm font-semibold leading-snug text-[#123B70]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Live Agent Execution Trace */}
              <div className="rounded-2xl border border-[#123B70]/15 bg-[#123B70] p-5 text-white shadow-sm sm:p-6">
                <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-3.5">
                  <div className="flex items-center gap-2.5">
                    <Terminal className="h-4 w-4 text-[#F07832]" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">
                      Agent Execution Trace
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleSimulateRun}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors duration-200 hover:border-[#F07832] hover:bg-[#F07832]"
                  >
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>Simulate Run</span>
                  </button>
                </div>

                <ul className="mt-3.5 space-y-2.5 font-mono text-xs">
                  {traceSteps.map((entry, idx) => {
                    const isShown = idx < effectiveVisibleSteps;
                    return (
                      <li
                        key={entry.agent}
                        className={`flex flex-col gap-1.5 rounded-lg border border-white/8 bg-white/5 px-3 py-2.5 transition-all duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-2 sm:py-2 ${
                          isShown ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-25'
                        }`}
                      >
                        <div className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1 sm:flex-nowrap">
                          <span
                            className={`h-2 w-2 shrink-0 rounded-full ${
                              entry.status === 'verified' ? 'bg-emerald-400' : 'bg-[#F07832]'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="shrink-0 font-semibold text-[#F07832]">
                            [{entry.agent}]
                          </span>
                          <span className="text-white/85 sm:truncate">{entry.action}</span>
                        </div>
                        <span
                          className={`self-end shrink-0 text-[10px] font-bold uppercase tracking-wider sm:self-auto ${
                            entry.status === 'verified' ? 'text-emerald-300' : 'text-white/55'
                          }`}
                        >
                          {entry.status === 'verified' ? 'VERIFIED' : 'DONE'}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
