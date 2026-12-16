import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Check, ChevronDown } from 'lucide-react';
import ContactSection from '../components/contact/ContactSection';
import Reveal from '../components/shared/Reveal';
import { SERVICES } from '../data/services';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Services() {
  usePageMeta({
    title: 'Services | AI Agents, Agentic Transformation & Automation — Techwave Enterprises',
    description:
      'Explore Techwave Enterprises services: AI Agents & Multi-Agent Systems, Agentic Transformation, Engineering Automation, Business Services, and Enterprise Architecture.',
    path: '/services',
  });

  const { hash } = useLocation();
  const hashTarget = hash.replace('#', '');
  const hashMatched = SERVICES.find((s) => s.id === hashTarget)?.id;

  const [selection, setSelection] = useState(() => ({
    id: hashMatched || SERVICES[0].id,
    hash,
  }));

  const expandedId =
    selection.hash === hash ? selection.id : hashMatched || selection.id;

  useEffect(() => {
    if (!hashMatched) return;
    const element = document.getElementById(hashMatched);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [hashMatched]);

  const handleToggle = (id) => {
    setSelection({ id, hash });
  };

  return (
    <div className="page-transition-enter">
      {/* Section 1: Introduction */}
      <section className="bg-[#F1F5F9]/60 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal variant="up" delayIndex={0}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F07832]">
              OUR EXPERTISE
            </p>
          </Reveal>
          <Reveal variant="up" delayIndex={1}>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,8vw,4.5rem)] font-extrabold tracking-tight text-[#123B70]">
              Services
            </h1>
          </Reveal>
          <Reveal variant="up" delayIndex={2}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#273444] sm:text-lg">
              Autonomous AI agents, agentic transformation, engineering automation, and
              intelligent business services engineered for measurable impact.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 2 & 3: Numbered Vertical Service Rows */}
      <section aria-label="Service offerings" className="bg-[#F1F5F9]/60 pb-20">
        <div className="mx-auto max-w-6xl space-y-4 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, idx) => {
            const isOpen = expandedId === service.id;
            const panelId = `service-panel-${service.id}`;
            const buttonId = `service-button-${service.id}`;

            return (
              <Reveal key={service.id} variant="slide-up" delayIndex={idx} stepMs={55}>
                <div
                  id={service.id}
                  className={`overflow-hidden rounded-xl border bg-white transition-all duration-200 ${
                    isOpen
                      ? 'border-[#F07832] shadow-md'
                      : 'border-[#123B70]/10 shadow-xs hover:border-[#123B70]/30 hover:shadow-sm'
                  }`}
                >
                  {/* Row Header / Interactive Trigger */}
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(service.id)}
                    className="group flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F07832] sm:px-8 sm:py-6"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-8">
                      <span
                        className={`w-8 shrink-0 font-display text-base font-bold transition-colors duration-200 sm:w-10 sm:text-xl ${
                          isOpen
                            ? 'text-[#F07832]'
                            : 'text-[#273444]/45 group-hover:text-[#123B70]'
                        }`}
                      >
                        {service.number}
                      </span>

                      {/* Compact thumbnail visible when collapsed */}
                      <div
                        className={`hidden shrink-0 overflow-hidden rounded-lg border border-[#123B70]/10 bg-[#F1F5F9] transition-all duration-300 sm:block ${
                          isOpen ? 'w-0 border-0 opacity-0' : 'h-14 w-24 opacity-100'
                        }`}
                        aria-hidden="true"
                      >
                        <img
                          src={service.image}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <h2 className="min-w-0 font-display text-base font-bold break-words text-[#123B70] sm:text-2xl">
                        {service.title}
                      </h2>
                    </div>

                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                        isOpen
                          ? 'rotate-180 border-[#F07832] bg-[#F07832] text-white'
                          : 'border-[#123B70]/15 bg-[#F1F5F9] text-[#123B70] group-hover:border-[#F07832] group-hover:text-[#F07832]'
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  {/* Smooth Expandable Details */}
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    data-open={isOpen}
                    className="accordion-content"
                  >
                    <div className="accordion-inner">
                      <div className="grid gap-6 border-t border-[#F1F5F9] px-5 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                        <div className="lg:col-span-5">
                          <div className="group overflow-hidden rounded-xl border border-[#123B70]/10 bg-[#F1F5F9]">
                            <img
                              src={service.image}
                              alt={service.imageAlt}
                              loading="lazy"
                              className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-7">
                          <p className="text-base leading-relaxed text-[#273444] sm:text-lg">
                            {service.description}
                          </p>

                          <div className="mt-6 border-t border-[#F1F5F9] pt-5">
                            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#123B70]/70">
                              Core Capabilities
                            </p>
                            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
                              {service.capabilities.map((cap) => (
                                <li
                                  key={cap}
                                  className="inline-flex items-center gap-2 text-sm font-medium text-[#273444]"
                                >
                                  <Check
                                    className="h-4 w-4 shrink-0 text-[#F07832]"
                                    aria-hidden="true"
                                  />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Section 4: Contact CTA */}
      <ContactSection
        heading="Let's Build the Right Solution for Your Business."
        description="Tell us what you need, and let's explore an appropriate technology solution."
      />
    </div>
  );
}
