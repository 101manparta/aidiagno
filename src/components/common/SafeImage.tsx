import { useState } from 'react';
import { Microscope } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`glass-panel-vivid flex flex-col items-center justify-center gap-2 text-[#0F2747]/80 p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-2xl glass-icon-tile flex items-center justify-center text-[#0756B8]">
          <Microscope className="w-6 h-6" strokeWidth={1.75} />
        </div>
        <span className="text-xs font-semibold text-center max-w-[200px]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
