import { ImagePlus } from 'lucide-react';

interface ImageSlotProps {
  src: string;
  alt: string;
  placeholderLabel: string;
  aspectClassName?: string;
  className?: string;
}

/**
 * Hiển thị ảnh tĩnh nếu đã điền đường dẫn trong `portfolioData.ts`,
 * hoặc hiển thị khung chờ mềm mại để người dùng biết vị trí chèn ảnh.
 */
export function ImageSlot({
  src,
  alt,
  placeholderLabel,
  aspectClassName = 'aspect-[4/3]',
  className = '',
}: ImageSlotProps) {
  const hasImage = src.trim().length > 0;

  if (hasImage) {
    return (
      <div
        className={`overflow-hidden rounded-lg border border-[#D5E4F5] bg-[#EDF4FC] ${aspectClassName} ${className}`}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-[#A8C6E8] bg-[#F2F7FD] p-4 text-center ${aspectClassName} ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-[#5B8EC9] shadow-xs border border-[#DCE8F7]">
        <ImagePlus className="h-5 w-5" strokeWidth={1.75} />
      </div>
      <p className="max-w-[220px] text-xs font-medium leading-relaxed text-[#52708E]">
        {placeholderLabel}
      </p>
      <span className="rounded bg-white/80 px-2 py-0.5 text-[11px] text-[#7A94AE] border border-[#DCE8F7]">
        Điền đường dẫn ảnh trong portfolioData.ts
      </span>
    </div>
  );
}
