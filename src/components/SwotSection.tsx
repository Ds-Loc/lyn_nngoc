import { Compass, LayoutGrid } from 'lucide-react';
import type { PortfolioData, SwotItem } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

interface SwotSectionProps {
  swot: PortfolioData['swot'];
}

const swotBadgeStyles: Record<SwotItem['id'], string> = {
  strengths: 'bg-[#E3EFFC] text-[#2F639D] border-[#C9DDF4]',
  weaknesses: 'bg-[#EDF3FA] text-[#4B6B8F] border-[#D3E0EE]',
  opportunities: 'bg-[#E6F2FA] text-[#2D6E9E] border-[#C7E0F1]',
  threats: 'bg-[#EEF3F8] text-[#4C647D] border-[#D5DFE9]',
};

export function SwotSection({ swot }: SwotSectionProps) {
  return (
    <section id="swot" className="scroll-mt-24">
      <SectionHeader
        number="05"
        title="SWOT & Phân Tích SWOT"
        subtitle="Đánh giá điểm mạnh, điểm hạn chế, cơ hội, thách thức và định hướng cải thiện"
        icon={<LayoutGrid className="h-5 w-5" />}
      />

      {/* Lưới 4 ô SWOT */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {swot.items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
          >
            <div className="mb-3 flex items-center gap-3">
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border text-base font-bold ${swotBadgeStyles[item.id]}`}
              >
                {item.code}
              </span>
              <div>
                <h3 className="text-base font-bold text-[#1C354F]">
                  {item.title}{' '}
                  <span className="font-medium text-[#5B8EC9]">
                    ({item.vietnameseTitle})
                  </span>
                </h3>
                <p className="text-xs text-[#678099]">{item.summary}</p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-[#EDF4FC] pt-4">
              {item.points.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3C546D]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6BA0D6]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Phân tích SWOT */}
      <div className="mt-6 rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]">
        <div className="mb-4 flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#5B8EC9]" />
          <h3 className="text-base font-semibold text-[#1C354F]">
            {swot.analysisHeading}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {swot.analysisPoints.map((analysis) => (
            <div
              key={analysis.title}
              className="rounded-lg border border-[#E1ECF8] bg-[#F5F9FE] p-4"
            >
              <h4 className="text-sm font-semibold text-[#2E5B8C]">
                {analysis.title}
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3C546D]">
                {analysis.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
