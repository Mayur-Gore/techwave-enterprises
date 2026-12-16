import { ArrowRight, CheckCircle2, Compass, Layers, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutBannerImg from '../assets/images/about-banner.jpg';
import automationImg from '../assets/images/automation-abstract.jpg';
import engineeringImg from '../assets/images/engineering-abstract.jpg';
import heroAiImg from '../assets/images/hero-ai.jpg';
import ContactSection from '../components/contact/ContactSection';
import ProcessStep from '../components/shared/ProcessStep';
import Reveal from '../components/shared/Reveal';
import SectionHeading from '../components/shared/SectionHeading';
import { CAPABILITY_STRIP, PROCESS_STEPS } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

const PILLARS = [
  {
    title: 'Our Mission',
    text: 'To help businesses solve meaningful problems through thoughtful software engineering, modern web technologies, and practical AI-driven solutions.',
    icon: Target,
  },
  {
    title: 'Our Vision',
    text: 'To create useful, dependable digital solutions that help organizations adapt, innovate, and grow.',
    icon: Compass,
  },
  {
    title: 'Our Approach',
    text: 'We begin by understanding business requirements and focus on usability, maintainability, and applying technology where it provides practical value.',
    icon: Layers,
  },
];

const EXPERTISE_CARDS = [
  {
    title: 'AI Agents & Agentic Systems',
    description:
      'Autonomous, tool-calling AI agents and multi-agent orchestrations grounded in your enterprise data.',
    image: automationImg,
    imageAlt: 'Connected workflow nodes representing AI agents and agentic systems',
    to: '/services#ai-agents-agentic-development',
  },
  {
    title: 'Engineering & DevOps Automation',
    description:
      'Automated CI/CD pipelines, AI-assisted QA verification, and resilient cloud-native delivery.',
    image: engineeringImg,
    imageAlt: 'Layered isometric blocks representing engineering automation',
    to: '/services#engineering-automation',
  },
  {
    title: 'Intelligent Business Services',
    description:
      'End-to-end automation for document intelligence, CRM/ERP workflows, and executive operations.',
    image: heroAiImg,
    imageAlt: 'Geometric architecture representing intelligent business services',
    to: '/services#business-services',
  },
];

export default function About() {
  usePageMeta({
    title: 'About Us | Techwave Enterprises',
    description:
      'Learn about Techwave Enterprises: our mission, vision, engineering approach, core capabilities, and five-step working process.',
    path: '/about',
  });

  return (
    <div className="page-transition-enter">
      {/* Section 1: Wide Visual Banner */}
      <section className="relative overflow-hidden bg-[#123B70] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <Reveal variant="scale">
            <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#123B70]">
              <img
                src={aboutBannerImg}
                alt="Architectural technology grid in deep navy blue with subtle orange highlights"
                className="studio-image-reveal absolute inset-0 h-full w-full object-cover opacity-55"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#123B70]/95 via-[#123B70]/80 to-[#123B70]/45"
              />
              <div className="relative z-10 flex min-h-[19rem] items-center px-5 py-10 sm:min-h-[22rem] sm:px-12 lg:min-h-[24rem] lg:px-14">
                <div className="max-w-2xl">
                  <Reveal variant="up" delayIndex={0}>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#F07832]">
                      ABOUT US
                    </p>
                  </Reveal>
                  <Reveal variant="up" delayIndex={1}>
                    <h1 className="font-display text-[clamp(1.65rem,5.5vw,3rem)] font-extrabold leading-tight tracking-tight text-white">
                      Engineering Autonomous Systems for Modern Business.
                    </h1>
                  </Reveal>
                  <Reveal variant="up" delayIndex={2}>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base lg:text-lg">
                      We partner with organizations to design AI agents, lead agentic
                      transformation, and automate engineering and business operations.
                    </p>
                  </Reveal>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: Company Introduction */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="WHO WE ARE"
              title="Building Technology That Moves Businesses Forward."
              description="Techwave Enterprises focuses on building web applications, software solutions, and AI-powered systems that address real business needs. Our approach combines modern development practices with practical problem-solving to create useful, maintainable digital solutions."
            />
          </div>

          <div className="grid gap-5 lg:col-span-7">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} variant="slide-up" delayIndex={idx} stepMs={80}>
                  <article className="group flex flex-col gap-3 rounded-xl border border-[#123B70]/12 bg-[#F1F5F9]/55 p-6 transition-all duration-200 hover:border-[#F07832]/60 hover:bg-white hover:shadow-sm sm:flex-row sm:items-start sm:gap-5">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#123B70] text-white transition-colors duration-200 group-hover:bg-[#F07832]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#123B70]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#273444] sm:text-base">
                        {pillar.text}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3: Capability Strip */}
      <section
        aria-label="Core capabilities"
        className="border-y border-[#123B70]/10 bg-[#F1F5F9]/75 py-8"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:justify-between">
            {CAPABILITY_STRIP.map((capability, idx) => (
              <Reveal
                key={capability}
                variant="fade"
                delayIndex={idx}
                stepMs={50}
                as="li"
                className="flex items-center gap-2.5 text-sm font-bold text-[#123B70]"
              >
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#F07832]"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 4: Areas of Expertise */}
      <section className="bg-white py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="AREAS OF EXPERTISE"
            title="Focused Capabilities Across Software, Web, and AI"
            description="We structure every engagement around clear deliverables and maintainable architecture."
          />

          <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE_CARDS.map((card, idx) => (
              <Reveal key={card.title} variant="slide-up" delayIndex={idx} stepMs={80} className="h-full">
                <Link
                  to={card.to}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#123B70]/12 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#F07832] hover:shadow-md"
                >
                  <div className="overflow-hidden bg-[#F1F5F9]">
                    <img
                      src={card.image}
                      alt={card.imageAlt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-[#123B70]">
                        {card.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#273444]">
                        {card.description}
                      </p>
                    </div>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F07832]">
                      <span>View Services</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: How We Work */}
      <section className="bg-[#F1F5F9]/60 py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="OUR PROCESS"
            title="How We Work"
            description="We focus on understanding the problem first, then selecting an appropriate design and development approach."
          />

          <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
            <Reveal variant="scale" className="lg:col-span-5">
              <div className="group overflow-hidden rounded-2xl border border-[#123B70]/12 bg-white shadow-sm">
                <img
                  src={engineeringImg}
                  alt="Structured architectural blocks representing Techwave's five-step engineering process"
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-[4/5]"
                />
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              {PROCESS_STEPS.map((step, idx) => (
                <ProcessStep
                  key={step.number}
                  step={step}
                  index={idx}
                  isLast={idx === PROCESS_STEPS.length - 1}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Contact CTA */}
      <ContactSection
        heading="Have a Business Challenge to Solve?"
        description="Let's discuss how the right software or automation approach could help."
      />
    </div>
  );
}
