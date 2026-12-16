const MARQUEE_ITEMS = [
  'AUTONOMOUS AI AGENTS',
  'AGENTIC TRANSFORMATION',
  'ENGINEERING AUTOMATION',
  'INTELLIGENT BUSINESS SERVICES',
  'MULTI-AGENT ORCHESTRATION',
  'ENTERPRISE INTEGRATIONS',
];

function MarqueeSequence({ prefix }) {
  return (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {MARQUEE_ITEMS.map((item) => (
        <div key={`${prefix}-${item}`} className="flex items-center gap-8">
          <span className="whitespace-nowrap text-[11px] font-extrabold tracking-[0.18em] text-[#123B70]/85 uppercase sm:text-xs">
            {item}
          </span>
          <span className="text-sm font-bold text-[#F07832]" aria-hidden="true">
            *
          </span>
        </div>
      ))}
    </div>
  );
}

/**
 * Continuous horizontal capability marquee inspired by SK Wheels' .logo-strip / .marquee.
 * Pauses cleanly on hover and respects prefers-reduced-motion.
 */
export default function MarqueeStrip() {
  return (
    <div
      aria-label="Core capabilities"
      className="marquee-container overflow-hidden border-y border-[#123B70]/10 bg-[#F1F5F9]/75 py-4"
    >
      <div className="marquee-track">
        <MarqueeSequence prefix="a" />
        <MarqueeSequence prefix="b" />
      </div>
    </div>
  );
}
