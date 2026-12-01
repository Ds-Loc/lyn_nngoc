import { Quote, UserRound } from 'lucide-react';
import type { PortfolioData } from '../data/portfolioData';
import { ImageSlot } from './ImageSlot';
import { SectionHeader } from './SectionHeader';

interface ProfileSectionProps {
  profile: PortfolioData['profile'];
}

export function ProfileSection({ profile }: ProfileSectionProps) {
  return (
    <section id="profile" className="scroll-mt-24">
      <SectionHeader
        number="01"
        title="Sơ Yếu Lý Lịch"
        subtitle="Thông tin cá nhân và giới thiệu định hướng nghề nghiệp"
        icon={<UserRound className="h-5 w-5" />}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Khung thông tin cá nhân */}
        <div className="rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)] lg:col-span-8">
          <div className="mb-5 border-b border-[#EDF4FC] pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5B8EC9]">
              Hồ sơ sinh viên
            </span>
            <h3 className="mt-1 text-2xl font-bold text-[#1C354F]">
              {profile.fullName}
            </h3>
          </div>

          <dl className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
            {profile.fields.map((field) => (
              <div
                key={field.label}
                className="flex flex-col rounded-lg bg-[#F7FAFE] px-3.5 py-2.5 border border-[#E5EFFA]"
              >
                <dt className="text-xs font-medium text-[#678099]">
                  {field.label}
                </dt>
                <dd className="mt-0.5 text-sm font-medium text-[#1C354F] break-words">
                  {field.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Châm ngôn sống */}
          <div className="mt-5 rounded-lg border border-[#D5E4F5] bg-[#EDF4FC]/70 px-4 py-3.5">
            <div className="flex items-start gap-2.5">
              <Quote className="mt-0.5 h-4 w-4 shrink-0 text-[#5B8EC9]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4373AA]">
                  Châm ngôn sống
                </p>
                <p className="font-serif-quote mt-1 text-sm italic leading-relaxed text-[#254363] sm:text-base">
                  {profile.motto}
                </p>
                {profile.mottoAuthor && (
                  <p className="mt-1 text-xs font-medium text-[#678099]">
                    — {profile.mottoAuthor}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Khung ảnh chân dung */}
        <div className="flex flex-col justify-between rounded-xl border border-[#D5E4F5] bg-white p-5 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)] lg:col-span-4">
          <div>
            <ImageSlot
              src={profile.avatarUrl}
              alt={`Ảnh chân dung ${profile.fullName}`}
              placeholderLabel={profile.avatarPlaceholder}
              aspectClassName="aspect-[3/4]"
            />
          </div>
          <div className="mt-4 rounded-lg bg-[#F7FAFE] px-3.5 py-2.5 text-center border border-[#E5EFFA]">
            <p className="text-sm font-semibold text-[#1C354F]">
              {profile.displayName}
            </p>
            <p className="text-xs text-[#678099]">Điều dưỡng Đa khoa</p>
          </div>
        </div>
      </div>

      {/* Giới thiệu ngắn */}
      <div className="mt-6 rounded-xl border border-[#D5E4F5] bg-white p-6 shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]">
        <h3 className="mb-2.5 text-sm font-semibold uppercase tracking-wider text-[#4373AA]">
          Giới thiệu ngắn về bản thân
        </h3>
        <p className="text-sm leading-7 text-[#3C546D] sm:text-[15px]">
          {profile.shortIntro}
        </p>
      </div>
    </section>
  );
}
