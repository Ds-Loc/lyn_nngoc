import type { ReactNode } from 'react';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  icon?: ReactNode;
}

export function SectionHeader({ number, title, subtitle, icon }: SectionHeaderProps) {
  return (
    <div className="mb-7 flex flex-col gap-2 border-b border-[#D5E4F5] pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-3">
        <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-md bg-[#E6F0FB] px-2 text-xs font-semibold tracking-wider text-[#4373AA] border border-[#CFE0F5]">
          {number}
        </span>
        <div>
          <h2 className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#1C354F] sm:text-2xl">
            {icon && <span className="text-[#5B8EC9]">{icon}</span>}
            <span>{title}</span>
          </h2>
          {subtitle && (
            <p className="mt-0.5 text-sm text-[#678099]">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
}
