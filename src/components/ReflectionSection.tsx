import { BookOpenText, Sparkles } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { ImageSlot } from './ImageSlot';
import { SectionHeader } from './SectionHeader';

interface ReflectionSectionProps {
  reflection: PortfolioData['reflection'];
}

export function ReflectionSection({ reflection }: ReflectionSectionProps) {
  return (
    <section id="reflection" className="scroll-mt-24">
      <SectionHeader
        number="06"
        title="Bài Cảm Nghĩ"
        subtitle="Nhìn lại hành trình học tập, đối chiếu chuẩn năng lực đầu ra và mong đợi tương lai"
        icon={<BookOpenText className="h-5 w-5" />}
      />

      <div className="space-y-6">
        {/* Tổng quan + ảnh kỷ niệm */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)] lg:col-span-7">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[#4373AA]">
              Cảm nhận hành trình học tập
            </h3>
            <p className="text-sm leading-7 text-[#3C546D] sm:text-[15px]">
              {reflection.overview}
            </p>

            <div className="mt-5 border-t border-[#EDF4FC] pt-5">
              <h4 className="mb-2 text-sm font-semibold text-[#1C354F]">
                Sự phù hợp với giá trị cốt lõi
              </h4>
              <p className="text-sm leading-7 text-[#3C546D] sm:text-[15px]">
                {reflection.schoolValuesParagraph}
              </p>
            </div>
          </div>

          {/* 2 khung ảnh kỷ niệm học tập & lâm sàng */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {reflection.photos.map((photo) => (
              <div
                key={photo.id}
                className="rounded-xl border border-[#D5E4F5] bg-white p-4 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
              >
                <ImageSlot
                  src={photo.imageUrl}
                  alt={photo.caption}
                  placeholderLabel={photo.imagePlaceholder}
                  aspectClassName="aspect-[16/9]"
                />
                <p className="mt-2.5 text-xs font-medium text-[#678099]">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Đối chiếu chuẩn năng lực đầu ra */}
        <div className="rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]">
          <h3 className="mb-4 text-base font-semibold text-[#1C354F]">
            {reflection.coreCompetenciesHeading}
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {reflection.coreCompetencies.map((item) => (
              <div
                key={item.title}
                className="rounded-lg border border-[#E1ECF8] bg-[#F7FAFE] p-4"
              >
                <h4 className="text-sm font-semibold text-[#2E5B8C]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#3C546D]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Mong đợi tương lai */}
        <div className="rounded-xl border border-[#CFE0F5] bg-[#EDF4FC] p-6">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#5B8EC9] border border-[#D5E4F5]">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#1C354F]">
                {reflection.futureExpectationHeading}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#34506C] sm:text-[15px]">
                {reflection.futureExpectation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
