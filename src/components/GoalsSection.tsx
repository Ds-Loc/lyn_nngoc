import { CalendarClock, CheckCircle2, Target } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface GoalsSectionProps {
  goals: PortfolioData['goals'];
}

export function GoalsSection({ goals }: GoalsSectionProps) {
  return (
    <section id="goals" className="scroll-mt-24">
      <SectionHeader
        number="02"
        title="Mục Tiêu Phát Triển"
        subtitle="Lộ trình ngắn hạn theo mô hình SMART và định hướng nghề nghiệp dài hạn"
        icon={<Target className="h-5 w-5" />}
      />

      {/* Mục tiêu ngắn hạn */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#5B8EC9]" />
          <h3 className="text-base font-semibold text-[#1C354F]">
            Mục tiêu ngắn hạn (SMART)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {goals.shortTerm.map((goal) => (
            <div
              key={goal.id}
              className="rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
            >
              <div className="mb-4 border-b border-[#EDF4FC] pb-3">
                <span className="inline-block rounded-md bg-[#E6F0FB] px-2.5 py-1 text-xs font-semibold text-[#4373AA]">
                  {goal.label}
                </span>
                <h4 className="mt-2 text-base font-semibold text-[#1C354F]">
                  {goal.title}
                </h4>
              </div>

              <ul className="space-y-2.5">
                {goal.criteria.map((item) => (
                  <li
                    key={item.key}
                    className="rounded-lg bg-[#F7FAFE] px-3.5 py-2 text-sm border border-[#E7F0FA]"
                  >
                    <span className="font-semibold text-[#315B88]">
                      {item.key}:{' '}
                    </span>
                    <span className="text-[#3C546D]">{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Mục tiêu dài hạn */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <CalendarClock className="h-4 w-4 text-[#5B8EC9]" />
          <h3 className="text-base font-semibold text-[#1C354F]">
            Mục tiêu dài hạn
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {goals.longTerm.map((item) => (
            <div
              key={item.id}
              className="flex flex-col rounded-xl border border-[#D5E4F5] bg-white p-5 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="rounded-md bg-[#EDF4FC] px-2.5 py-1 text-xs font-semibold text-[#4373AA] border border-[#D5E4F5]">
                  {item.label}
                </span>
                <span className="text-xs font-medium text-[#678099]">
                  {item.timeframe}
                </span>
              </div>
              <h4 className="mb-2 text-base font-semibold text-[#1C354F]">
                {item.title}
              </h4>
              <p className="text-sm leading-relaxed text-[#3C546D]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
