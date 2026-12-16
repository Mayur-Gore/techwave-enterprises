import { Building2 } from 'lucide-react';
import Reveal from './Reveal';

export default function ClientCard({ client, index = 0, featured = false }) {
  return (
    <Reveal variant="slide-up" delayIndex={index} stepMs={90} className="h-full">
      <div className="group relative h-full pt-2 pl-2">
        {/* Decorative orange offset outline inspired by the reference card composition */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl border-2 transition-transform duration-200 group-hover:translate-x-2.5 group-hover:translate-y-2.5 ${
            featured
              ? 'border-[#F07832]'
              : 'border-[#F07832]/75 group-hover:border-[#F07832]'
          }`}
        />

        {/* Main card surface */}
        <article className="relative flex h-full flex-col justify-between rounded-2xl border border-[#123B70]/12 bg-white p-7 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#123B70]/25 group-hover:shadow-[0_15px_30px_rgba(18,59,112,0.1)] sm:p-8">
          <div>
            <div className="mb-5 flex items-center justify-between">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#123B70] transition-colors duration-200 group-hover:bg-[#F07832]/10 group-hover:text-[#F07832]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="h-1.5 w-8 rounded-full bg-[#F07832]/80 transition-all duration-200 group-hover:w-12 group-hover:bg-[#F07832]" />
            </div>

            <h3 className="font-display text-xl font-bold leading-snug text-[#123B70] break-words">
              {client.name}
            </h3>
          </div>

          <p className="mt-5 border-t border-[#F1F5F9] pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#273444]/75">
            {client.shortTag}
          </p>
        </article>
      </div>
    </Reveal>
  );
}
