import { AGENTIC_STACK } from '../../data/siteConfig';
import Reveal from '../shared/Reveal';
import SectionHeading from '../shared/SectionHeading';

export default function AgentStackSection() {
  return (
    <section
      aria-labelledby="agent-stack-heading"
      className="bg-[#F1F5F9]/70 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="agent-stack-heading"
          eyebrow="AGENTIC ENGINEERING STACK"
          title="Built for Production AI, Not Fragile Demos."
          description="Every autonomous system we deliver combines structured reasoning, private enterprise memory, permissioned tool connectors, and continuous evaluation."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AGENTIC_STACK.map((item, idx) => (
            <Reveal key={item.layer} variant="slide-up" delayIndex={idx} stepMs={70} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#123B70]/12 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F07832]/70 hover:shadow-[0_15px_30px_rgba(18,59,112,0.1)]">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#F07832]">
                    {item.layer}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-[#123B70]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#273444]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F1F5F9] pt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-[#F1F5F9] px-2.5 py-1 text-[11px] font-semibold text-[#123B70] transition-colors duration-200 group-hover:bg-[#F07832]/12 group-hover:text-[#123B70]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
