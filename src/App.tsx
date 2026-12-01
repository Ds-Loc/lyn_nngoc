import { HeartPulse, Mail, MapPin, Phone } from 'lucide-react';
import { AchievementsSection } from './components/AchievementsSection';
import { CompetenciesSection } from './components/CompetenciesSection';
import { GoalsSection } from './components/GoalsSection';
import { ProfileSection } from './components/ProfileSection';
import { ReflectionSection } from './components/ReflectionSection';
import { SwotSection } from './components/SwotSection';
import { portfolioData } from './data/portfolioData';

const NAV_ITEMS = [
  { href: '#profile', label: 'Sơ yếu lý lịch' },
  { href: '#goals', label: 'Mục tiêu' },
  { href: '#competencies', label: 'Chuyên môn' },
  { href: '#achievements', label: 'Hoạt động & Thành tích' },
  { href: '#swot', label: 'SWOT' },
  { href: '#reflection', label: 'Bài cảm nghĩ' },
];

export function App() {
  const { header, profile, goals, competencies, achievements, swot, reflection, contact } =
    portfolioData;

  return (
    <div className="min-h-screen bg-[#F6FAFE] text-[#3C546D]">
      {/* Thanh điều hướng tĩnh */}
      <header className="sticky top-0 z-30 border-b border-[#D5E4F5] bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="flex shrink-0 items-center gap-2 text-sm font-bold text-[#1C354F]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E6F0FB] text-[#4373AA] border border-[#CFE0F5]">
              <HeartPulse className="h-4 w-4" />
            </span>
            <span>{header.brandText}</span>
          </a>

          <nav
            aria-label="Điều hướng chính"
            className="flex items-center gap-1 overflow-x-auto py-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-md px-2.5 py-1.5 text-xs font-medium text-[#4D6985] transition-colors hover:bg-[#EDF4FC] hover:text-[#1C354F] sm:text-[13px]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Khối bìa mở đầu */}
      <main id="top" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-12 rounded-xl border border-[#D5E4F5] bg-gradient-to-br from-white via-[#F4F9FE] to-[#E9F2FC] px-6 py-10 text-center shadow-[0_2px_12px_-3px_rgba(67,115,170,0.08)] sm:px-10 sm:py-12">
          <span className="inline-flex items-center gap-1.5 rounded-md border border-[#CFE0F5] bg-white px-3 py-1 text-xs font-semibold tracking-wide text-[#4373AA]">
            {header.majorBadge}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1C354F] sm:text-4xl">
            {header.portfolioTitle}
          </h1>

          <p className="mx-auto mt-2 max-w-xl text-sm font-medium text-[#547393] sm:text-base">
            {header.subtitle}
          </p>

          <p className="mt-4 text-sm text-[#678099]">
            Thực hiện bởi:{' '}
            <span className="font-semibold text-[#1C354F]">{profile.fullName}</span>
          </p>
        </div>

        {/* 6 nội dung chính */}
        <div className="space-y-14 sm:space-y-16">
          <ProfileSection profile={profile} />
          <GoalsSection goals={goals} />
          <CompetenciesSection competencies={competencies} />
          <AchievementsSection achievements={achievements} />
          <SwotSection swot={swot} />
          <ReflectionSection reflection={reflection} />
        </div>

        {/* Phần liên hệ & kết thúc */}
        <footer className="mt-16 rounded-xl border border-[#D5E4F5] bg-white px-6 py-8 text-center shadow-[0_2px_10px_-3px_rgba(67,115,170,0.08)]">
          <h2 className="font-serif-quote text-xl font-semibold text-[#1C354F]">
            {contact.thankYouTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#678099]">
            {contact.thankYouNote}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E1ECF8] bg-[#F7FAFE] px-4 py-2 text-sm text-[#2F4B69]">
              <Mail className="h-4 w-4 text-[#5B8EC9]" />
              <span>{contact.email}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E1ECF8] bg-[#F7FAFE] px-4 py-2 text-sm text-[#2F4B69]">
              <Phone className="h-4 w-4 text-[#5B8EC9]" />
              <span>{contact.phone}</span>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E1ECF8] bg-[#F7FAFE] px-4 py-2 text-sm text-[#2F4B69]">
              <MapPin className="h-4 w-4 text-[#5B8EC9]" />
              <span>{contact.location}</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

export default App;
