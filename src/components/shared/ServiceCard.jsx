import { Link } from 'react-router-dom';
import {
  AppWindow,
  ArrowRight,
  Bot,
  Briefcase,
  Building2,
  CloudCog,
  Code2,
  GitBranch,
  Globe,
  Sparkles,
  Workflow,
} from 'lucide-react';
import Reveal from './Reveal';

const ICON_MAP = {
  AppWindow,
  Globe,
  Code2,
  Bot,
  Workflow,
  CloudCog,
  Building2,
  Sparkles,
  GitBranch,
  Briefcase,
};

export default function ServiceCard({ service, index = 0, dark = true }) {
  const Icon = ICON_MAP[service.icon] || Code2;

  return (
    <Reveal variant="slide-up" delayIndex={index} stepMs={70} className="h-full">
      <Link
        to={`/services#${service.id}`}
        className={`group flex h-full flex-col justify-between rounded-xl border p-6 transition-all duration-350 hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07832] ${
          dark
            ? 'border-white/12 bg-white/5 hover:border-[#F07832]/70 hover:bg-white/10 hover:shadow-[0_15px_30px_rgba(0,0,0,0.22)]'
            : 'border-[#123B70]/12 bg-white shadow-sm hover:border-[#F07832] hover:shadow-[0_15px_30px_rgba(18,59,112,0.12)]'
        }`}
      >
        <div>
          <div className="mb-5 flex items-center justify-between">
            <div
              className={`flex h-11 w-11 items-center justify-center rounded-lg transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:rotate-[30deg] group-hover:scale-120 ${
                dark
                  ? 'bg-[#F07832]/15 text-[#F07832]'
                  : 'bg-[#F1F5F9] text-[#123B70] group-hover:bg-[#F07832]/10 group-hover:text-[#F07832]'
              }`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <span
              className={`text-xs font-semibold tracking-wider ${
                dark ? 'text-white/40' : 'text-[#273444]/50'
              }`}
            >
              {service.number}
            </span>
          </div>

          <h3
            className={`font-display text-lg font-bold tracking-tight ${
              dark ? 'text-white' : 'text-[#123B70]'
            }`}
          >
            {service.title}
          </h3>
          <p
            className={`mt-2.5 text-sm leading-relaxed ${
              dark ? 'text-white/75' : 'text-[#273444]'
            }`}
          >
            {service.shortDescription}
          </p>
        </div>

        <div
          className={`mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-200 ${
            dark
              ? 'text-[#F07832] group-hover:text-white'
              : 'text-[#123B70] group-hover:text-[#F07832]'
          }`}
        >
          <span>Explore Service</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </Link>
    </Reveal>
  );
}
