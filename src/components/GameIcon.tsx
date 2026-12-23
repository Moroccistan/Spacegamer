import { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface GameIconProps {
  src?: string;
  alt: string;
  themeColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<GameIconProps['size']>, string> = {
  sm: 'h-12 w-12 rounded-xl',
  md: 'h-14 w-14 rounded-2xl',
  lg: 'h-16 w-16 rounded-2xl',
  xl: 'h-20 w-20 rounded-[22px]',
};

const ICON_SIZES: Record<NonNullable<GameIconProps['size']>, string> = {
  sm: 'h-5 w-5',
  md: 'h-6 w-6',
  lg: 'h-7 w-7',
  xl: 'h-9 w-9',
};

export function GameIcon({
  src,
  alt,
  themeColor = '#FF7A00',
  size = 'lg',
  className = '',
}: GameIconProps) {
  const [hasError, setHasError] = useState(false);
  const showFallback = !src || hasError;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex shrink-0 items-center justify-center bg-[#FFF7ED] text-[#FF7A00] border border-[#FF7A00]/20 ${SIZE_CLASSES[size]} ${className}`}
        style={{
          color: themeColor,
          backgroundColor: '#FFF7ED',
        }}
      >
        <Gamepad2 className={ICON_SIZES[size]} strokeWidth={1.8} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`shrink-0 object-contain bg-transparent ${SIZE_CLASSES[size]} ${className}`}
    />
  );
}
