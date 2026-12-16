import ContactSection from '../components/contact/ContactSection';
import ClientCard from '../components/shared/ClientCard';
import Reveal from '../components/shared/Reveal';
import { CLIENTS } from '../data/clients';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Clients() {
  usePageMeta({
    title: 'Our Clients | Techwave Enterprises',
    description:
      'Organizations associated with Techwave Enterprises across consulting engineering, facilities management, and academic environments.',
    path: '/clients',
  });

  return (
    <div className="page-transition-enter">
      {/* Section 1: Centered Introduction */}
      <section className="bg-white pt-16 pb-10 sm:pt-24 sm:pb-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal variant="up" delayIndex={0}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#F07832]">
              OUR CLIENTS
            </p>
          </Reveal>
          <Reveal variant="up" delayIndex={1}>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#123B70] sm:text-5xl">
              Organizations Associated With Techwave Enterprises
            </h1>
          </Reveal>
          <Reveal variant="up" delayIndex={2}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#273444] sm:text-lg">
              We value the opportunity to work with organizations across different
              professional and institutional environments.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Section 2 & 3: Spacious Three-Card Showcase */}
      <section aria-label="Client organizations" className="bg-white pt-4 pb-20 sm:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-9">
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

      {/* Section 4: Contact CTA */}
      <ContactSection
        heading="Partner With Our Agentic Engineering Team"
        description="Contact Techwave Enterprises to explore how autonomous AI agents and engineering automation can support your organization."
      />
    </div>
  );
}
