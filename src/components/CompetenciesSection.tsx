import { Stethoscope } from 'lucide-react';
import type { CompetencyItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface CompetenciesSectionProps {
  competencies: CompetencyItem[];
}

function SemiCircleGauge({ percentage }: { percentage: number }) {
  const clamped = Math.max(0, Math.min(100, percentage));
  const radius = 58;
  const circumference = Math.PI * radius;
  const strokeDashoffset = circumference * (1 - clamped / 100);

  return (
    <div className="relative mx-auto flex w-40 flex-col items-center">
      <svg
        viewBox="0 0 140 80"
        className="w-full overflow-visible"
        aria-label={`Mức độ đánh giá ${clamped}%`}
      >
        {/* Đường nền bán nguyệt */}
        <path
          d="M 12 72 A 58 58 0 0 1 128 72"
          fill="none"
          stroke="#E3EEF9"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Đường tiến độ pastel blue */}
        <path
          d="M 12 72 A 58 58 0 0 1 128 72"
          fill="none"
          stroke="#5B8EC9"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <span className="-mt-7 text-xl font-bold text-[#1C354F]">
        {clamped}%
      </span>
    </div>
  );
}

export function CompetenciesSection({ competencies }: CompetenciesSectionProps) {
  return (
    <section id="competencies" className="scroll-mt-24">
      <SectionHeader
        number="03"
        title="Khả Năng Chuyên Môn"
        subtitle="Tự đánh giá theo 3 trụ cột: Kiến thức — Kỹ năng — Thái độ nghề nghiệp"
        icon={<Stethoscope className="h-5 w-5" />}
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {competencies.map((item) => (
          <div
            key={item.id}
            className="flex flex-col rounded-xl border border-[#D5E4F5] bg-white p-6 text-center shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
          >
            <SemiCircleGauge percentage={item.percentage} />

            <h3 className="mt-4 text-lg font-bold text-[#1C354F]">
              {item.title}
            </h3>

            <div className="mx-auto my-3 h-0.5 w-10 rounded bg-[#CFE0F5]" />

            <p className="text-left text-sm leading-relaxed text-[#3C546D]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
