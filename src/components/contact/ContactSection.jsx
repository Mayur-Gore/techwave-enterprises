import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { COMPANY } from '../../data/siteConfig';
import Reveal from '../shared/Reveal';
import PrimaryButton from '../shared/PrimaryButton';
import SecondaryButton from '../shared/SecondaryButton';

export default function ContactSection({
  id = 'contact',
  heading = "Ready for Agentic Transformation? Let's Build.",
  description = 'Share your operational bottlenecks or automation goals and explore how our AI agents and engineering systems can scale your business.',
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-navy-animated relative overflow-hidden py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <Reveal variant="fade-up" className="lg:col-span-7">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#F07832]">
              Start a Conversation
            </p>
            <h2
              id={`${id}-heading`}
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              {heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <PrimaryButton href={COMPANY.emailHref} className="w-full sm:w-auto">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Us</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </PrimaryButton>

              <SecondaryButton href={COMPANY.whatsappHref} variant="dark" external className="w-full sm:w-auto">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </SecondaryButton>
            </div>
          </Reveal>

          <Reveal variant="slide-up" delayIndex={1} className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/8 p-6 backdrop-blur-xs sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F07832]">
                Direct Channels
              </p>
              <div className="mt-5 space-y-4">
                <a
                  href={COMPANY.phoneHref}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-all duration-200 hover:border-[#F07832] hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F07832]/15 text-[#F07832]">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white/65">Phone</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {COMPANY.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.emailHref}
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-all duration-200 hover:border-[#F07832] hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F07832]/15 text-[#F07832]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white/65">Email</p>
                    <p className="truncate text-sm font-semibold text-white">
                      {COMPANY.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-3.5 transition-all duration-200 hover:border-[#F07832] hover:bg-white/10"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F07832]/15 text-[#F07832]">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-white/65">WhatsApp</p>
                    <p className="text-sm font-semibold text-white">
                      Chat on WhatsApp
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
