import { ArrowRight, Bot, Check, Cpu, Layers, ShieldCheck, Target } from 'lucide-react';
import heroRobotImg from '../assets/images/hero-robot.jpg';
import engineeringImg from '../assets/images/engineering-abstract.jpg';
import automationImg from '../assets/images/automation-abstract.jpg';
import { Link } from 'react-router-dom';
import ContactSection from '../components/contact/ContactSection';
import AgenticShowcase from '../components/home/AgenticShowcase';
import AgentStackSection from '../components/home/AgentStackSection';
import ClientCard from '../components/shared/ClientCard';
import MarqueeStrip from '../components/shared/MarqueeStrip';
import PrimaryButton from '../components/shared/PrimaryButton';
import Reveal from '../components/shared/Reveal';
import SecondaryButton from '../components/shared/SecondaryButton';
import SectionHeading from '../components/shared/SectionHeading';
import ServiceCard from '../components/shared/ServiceCard';
import { CLIENTS } from '../data/clients';
import { SERVICES } from '../data/services';
import { ABOUT_HIGHLIGHTS, PRINCIPLES } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

const PRINCIPLE_ICONS = {
  Target,
  Layers,
  Cpu,
  ShieldCheck,
};

export default function Home() {
  usePageMeta({
    title: 'Techwave Enterprises | AI Agents, Agentic Transformation & Engineering Automation',
    description:
      'Techwave Enterprises builds autonomous AI agents, agentic transformation programs, intelligent business services, and engineering automation systems.',
    path: '/',
  });

  return (
    <div className="page-transition-enter">
      {/* Section 1: Hero (Three-column editorial layout inspired by reference) */}
      <section className="relative overflow-hidden bg-white pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#F1F5F9] opacity-80 blur-3xl"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12 lg:gap-8 lg:px-8">
          {/* Left Column: Brand Copy & CTAs */}
          <div className="md:col-span-12 lg:col-span-5">
            <p className="hero-text-enter delay-1 mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#123B70]/12 bg-[#F1F5F9] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#123B70] sm:px-3.5 sm:text-[11px] sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F07832]" aria-hidden="true" />
              <span>AI AGENTS &bull; AGENTIC TRANSFORMATION &bull; AUTOMATION</span>
            </p>

            <h1 className="font-display text-[clamp(1.85rem,6.5vw,3.15rem)] font-extrabold leading-[1.08] tracking-tight text-[#123B70]">
              <span className="hero-word delay-1">Autonomous</span>
              <span className="hero-word delay-2">AI Agents &amp;</span>
              <span className="hero-word delay-3 text-[#F07832]">Agentic Transformation.</span>
            </h1>

            <p className="hero-text-enter delay-3 mt-5 max-w-lg text-base leading-relaxed text-[#273444] sm:text-lg">
              Techwave Enterprises architects production-grade AI agents, multi-agent
              orchestration, engineering automation pipelines, and intelligent business
              services that turn manual operations into autonomous systems.
            </p>

            <div className="hero-actions-enter delay-4 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <PrimaryButton href="#contact" className="w-full sm:w-auto">
                <span>Start Your Transformation</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </PrimaryButton>
              <SecondaryButton to="/services" variant="light" className="w-full sm:w-auto">
                <span>Explore Capabilities</span>
              </SecondaryButton>
            </div>

            <div className="hero-actions-enter delay-4 mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-[#273444]/75">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Multi-Agent Orchestration
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#F07832]" aria-hidden="true" />
                MCP &amp; Tool Calling
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123B70]" aria-hidden="true" />
                Human-in-the-Loop Guardrails
              </span>
            </div>
          </div>

          {/* Center Column: Minimalist Dummy Robot Visual */}
          <div className="relative flex justify-center md:col-span-6 lg:col-span-4">
            <div
              aria-hidden="true"
              className="orbital-ring pointer-events-none absolute -top-2 right-2 h-52 w-52 rounded-full border border-[#123B70]/15 sm:-top-4 sm:-right-4 sm:h-64 sm:w-64 lg:h-72 lg:w-72"
            >
              <span className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-[#F07832]/75" />
            </div>
            <div className="w-full max-w-sm">
              <div className="group relative mx-auto overflow-hidden bg-white">
                <img
                  src={heroRobotImg}
                  alt="Minimalist humanoid AI robot bust representing intelligent software and automation"
                  className="hero-visual-reveal mx-auto aspect-square w-full object-contain transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white via-white/70 to-transparent"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Capability Prompt Stack & Editorial Callout */}
          <div className="flex flex-col gap-6 md:col-span-6 lg:col-span-3">
            <Reveal variant="up" delayIndex={2}>
              <div className="float-card rounded-2xl border border-[#123B70]/12 bg-white p-4 shadow-sm">
                <div className="mb-3 flex items-center justify-between px-1">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#273444]/60">
                    Agentic Runtime
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    Active
                  </span>
                </div>
                <Link
                  to="/services#ai-agents-agentic-development"
                  className="group flex items-center gap-3 rounded-xl border border-[#123B70]/10 bg-[#F1F5F9]/70 p-3 transition-all duration-300 hover:border-[#F07832]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#123B70] text-white transition-all duration-500 group-hover:rotate-[30deg] group-hover:scale-110 group-hover:bg-[#F07832]">
                    <Bot className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#273444]/65">
                      Core Practice
                    </p>
                    <p className="truncate text-xs font-bold text-[#123B70]">
                      AI Agents &amp; Multi-Agent Systems
                    </p>
                  </div>
                </Link>

                <ul className="mt-3 space-y-2 px-1 text-xs font-medium">
                  <li>
                    <Link
                      to="/services#agentic-transformation"
                      className="block text-[#273444]/85 transition-colors duration-200 hover:text-[#F07832]"
                    >
                      Agentic Transformation &amp; Strategy
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services#engineering-automation"
                      className="block text-[#273444]/65 transition-colors duration-200 hover:text-[#F07832]"
                    >
                      Engineering &amp; DevOps Automation
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/services#business-services"
                      className="block text-[#273444]/45 transition-colors duration-200 hover:text-[#F07832]"
                    >
                      Intelligent Business Services
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal variant="up" delayIndex={3}>
              <div className="float-card-delayed rounded-2xl border border-[#123B70]/12 bg-[#F1F5F9]/60 p-5 shadow-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#F07832]">
                  Powering Your Industry.
                </p>
                <p className="mt-2 font-display text-xl font-extrabold leading-snug text-[#123B70]">
                  Agentic Systems Built for Enterprise Scale.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <MarqueeStrip />

      {/* Section 2: About Preview */}
      <section className="bg-[#F1F5F9]/70 py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            <Reveal variant="scale" delayIndex={0} className="col-span-2">
              <div className="group overflow-hidden rounded-2xl border border-[#123B70]/10 bg-white shadow-sm">
                <img
                  src={engineeringImg}
                  alt="Modular engineering layers representing scalable web and software architecture"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover saturate-[0.85] transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110 group-hover:saturate-100"
                />
              </div>
            </Reveal>
            <Reveal variant="scale" delayIndex={1} className="col-span-2 sm:col-span-1">
              <div className="group overflow-hidden rounded-xl border border-[#123B70]/10 bg-white shadow-sm">
                <img
                  src={automationImg}
                  alt="Connected workflow nodes representing practical AI automation"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover saturate-[0.85] transition-all duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-110 group-hover:saturate-100"
                />
              </div>
            </Reveal>
            <Reveal variant="up" delayIndex={2} className="col-span-2 sm:col-span-1">
              <div className="flex h-full flex-col justify-between rounded-xl border border-[#123B70]/12 bg-[#123B70] p-6 text-white">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07832]">
                  Techwave Standard
                </span>
                <p className="mt-4 font-display text-lg font-bold leading-snug">
                  Clean engineering aligned with real business workflows.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="ABOUT TECHWAVE ENTERPRISES"
              title="From Manual Workflows to Autonomous Operations."
              description="We combine autonomous AI agents, agentic transformation strategy, engineering automation, and modern software architecture to scale your organization."
            />

            <ul className="mt-8 space-y-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => (
                <Reveal key={item.title} variant="slide-up" delayIndex={idx + 1} stepMs={70} as="li">
                  <div className="flex items-start gap-3.5 rounded-xl border border-[#123B70]/10 bg-white p-4 shadow-xs transition-colors duration-200 hover:border-[#F07832]/50">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F07832]/15 text-[#F07832]">
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#123B70]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#273444]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal variant="up" delayIndex={4} className="mt-8">
              <SecondaryButton to="/about" variant="light">
                <span>Learn More About Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SecondaryButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Section 3: Company Principles Strip */}
      <section aria-label="Company principles" className="border-y border-[#123B70]/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((principle, idx) => {
              const Icon = PRINCIPLE_ICONS[principle.icon] || Target;
              return (
                <Reveal key={principle.title} variant="slide-up" delayIndex={idx} stepMs={70}>
                  <div className="group flex items-start gap-3.5 rounded-xl p-3 transition-colors duration-200 hover:bg-[#F1F5F9]/70">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#123B70] transition-colors duration-200 group-hover:bg-[#F07832] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#123B70]">
                        {principle.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#273444]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3.5: Interactive Agentic Architecture Showcase */}
      <AgenticShowcase />

      {/* Section 3.75: Agentic Engineering Stack */}
      <AgentStackSection />

      {/* Section 4: Dark Navy Services Preview */}
      <section className="bg-[#123B70] py-18 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="CORE CAPABILITIES"
              title="AI Agents, Automation &amp; Enterprise Engineering."
              description="From autonomous multi-agent systems to engineering automation and intelligent business services, we build systems designed for measurable operational impact."
              dark
            />
            <Reveal variant="up" className="shrink-0">
              <SecondaryButton to="/services" variant="dark">
                <span>View All Services</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SecondaryButton>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.slice(0, 3).map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} dark />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Client Preview */}
      <section className="bg-white py-18 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="OUR CLIENTS"
              title="Organizations We Work With"
              description="We value the opportunity to collaborate with organizations across engineering, facilities management, and academic environments."
            />
            <Reveal variant="up" className="shrink-0">
              <SecondaryButton to="/clients" variant="light">
                <span>Explore Our Clients</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </SecondaryButton>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CLIENTS.map((client, idx) => (
              <ClientCard
                key={client.id}
                client={client}
                index={idx}
                featured={idx === 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Contact CTA */}
      <ContactSection />
    </div>
  );
}
