import { CheckCircle2, Code2, Compass, Layout, Search } from 'lucide-react';
import Reveal from './Reveal';

const ICON_MAP = {
  Search,
  Compass,
  Layout,
  Code2,
  CheckCircle2,
};

export default function ProcessStep({ step, index = 0, isLast = false }) {
  const Icon = ICON_MAP[step.icon] || CheckCircle2;

  return (
    <Reveal variant="slide-up" delayIndex={index} stepMs={70}>
      <div className="group flex gap-4 sm:gap-5">
        <div className="flex flex-col items-center">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#123B70]/15 bg-[#F1F5F9] text-[#123B70] transition-colors duration-200 group-hover:border-[#F07832] group-hover:bg-[#F07832] group-hover:text-white">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
          {!isLast && (
            <div
              aria-hidden="true"
              className="my-2 w-px flex-1 bg-[#123B70]/15 transition-colors duration-200 group-hover:bg-[#F07832]/50"
            />
          )}
        </div>

        <div className={isLast ? 'pb-1' : 'pb-7'}>
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold tracking-wider text-[#F07832]">
              {step.number}
            </span>
            <h3 className="font-display text-lg font-bold text-[#123B70]">
              {step.title}
            </h3>
          </div>
          <p className="mt-1.5 text-sm leading-relaxed text-[#273444]">
            {step.description}
          </p>
        </div>
      </div>
    </Reveal>
  );
}
