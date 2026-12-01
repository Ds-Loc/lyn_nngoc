import { Award, GraduationCap, HeartHandshake } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { ImageSlot } from './ImageSlot';
import { SectionHeader } from './SectionHeader';

interface AchievementsSectionProps {
  achievements: PortfolioData['achievements'];
}

export function AchievementsSection({ achievements }: AchievementsSectionProps) {
  return (
    <section id="achievements" className="scroll-mt-24">
      <SectionHeader
        number="04"
        title="Hoạt Động Ngoại Khóa & Thành Tích Nổi Bật"
        subtitle="Bằng cấp, giấy chứng nhận và các hoạt động phong trào, cộng đồng"
        icon={<Award className="h-5 w-5" />}
      />

      {/* Bằng cấp */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <GraduationCap className="h-4 w-4 text-[#5B8EC9]" />
          <h3 className="text-base font-semibold text-[#1C354F]">
            Bằng cấp & Chứng chỉ học tập
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {achievements.diplomas.map((diploma) => (
            <div
              key={diploma.id}
              className="rounded-xl border border-[#D5E4F5] bg-white p-5 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
            >
              <ImageSlot
                src={diploma.imageUrl}
                alt={diploma.title}
                placeholderLabel={diploma.imagePlaceholder}
                aspectClassName="aspect-[16/10]"
              />
              <div className="mt-4">
                <h4 className="text-base font-semibold text-[#1C354F]">
                  {diploma.title}
                </h4>
                <p className="mt-1 text-sm text-[#678099]">
                  {diploma.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chứng nhận và hoạt động phong trào */}
      <div>
        <div className="mb-4 flex items-center gap-2">
          <HeartHandshake className="h-4 w-4 text-[#5B8EC9]" />
          <h3 className="text-base font-semibold text-[#1C354F]">
            Chứng nhận và hoạt động phong trào
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {achievements.activities.map((activity) => (
            <div
              key={activity.id}
              className="flex flex-col rounded-xl border border-[#D5E4F5] bg-white p-5 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]"
            >
              <ImageSlot
                src={activity.imageUrl}
                alt={activity.title}
                placeholderLabel={activity.imagePlaceholder}
                aspectClassName="aspect-[16/10]"
              />

              <div className="mt-4 flex flex-1 flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-[#E6F0FB] px-2.5 py-0.5 text-xs font-medium text-[#4373AA]">
                    {activity.category}
                  </span>
                  <span className="text-xs text-[#678099]">
                    {activity.timeOrOrg}
                  </span>
                </div>

                <h4 className="mt-2.5 text-base font-semibold text-[#1C354F]">
                  {activity.title}
                </h4>

                <p className="mt-1.5 text-sm leading-relaxed text-[#3C546D]">
                  {activity.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
