import React from 'react';

interface MajaLogoProps {
  variant?: 'dark' | 'light';
  showWordmark?: boolean;
  layout?: 'horizontal' | 'stacked';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Renders the 100% authentic official Maja World Wide brand logo
 * extracted losslessly from LOGO NUEVO-01.png (transparent 32-bit PNG)
 * in horizontal (Navbar) or stacked (Footer/Hero) lockups for light & dark surfaces.
 */
export const MajaLogo: React.FC<MajaLogoProps> = ({
  variant = 'dark',
  showWordmark = true,
  layout = 'horizontal',
  size = 'md',
}) => {
  const isLightOnDark = variant === 'light';

  if (layout === 'stacked') {
    const stackedSrc = isLightOnDark
      ? '/maja-logo-real-stacked-light.png'
      : '/maja-logo-real-stacked.png';
    const heightClass = size === 'sm' ? 'h-12' : size === 'lg' ? 'h-20' : 'h-16';
    return (
      <img
        src={stackedSrc}
        alt="Maja World Wide"
        className={`${heightClass} w-auto object-contain select-none`}
      />
    );
  }

  const iconSrc = isLightOnDark ? '/maja-icon-real-light.png' : '/maja-icon-real.png';
  const wordmarkSrc = isLightOnDark
    ? '/maja-wordmark-real-light.png'
    : '/maja-wordmark-real.png';

  const iconH =
    size === 'sm' ? 'h-8' : size === 'lg' ? 'h-11' : 'max-sm:h-7 h-9';
  const wordH =
    size === 'sm' ? 'h-[13px]' : size === 'lg' ? 'h-[18px]' : 'max-sm:h-[10.5px] h-[15px]';

  return (
    <span className="inline-flex items-center max-sm:gap-2 gap-2.5 select-none group">
      <img
        src={iconSrc}
        alt="Maja World Wide Emblem"
        className={`${iconH} w-auto object-contain shrink-0 transition-transform duration-500 ease-out group-hover:scale-105`}
      />
      {showWordmark && (
        <img
          src={wordmarkSrc}
          alt="MAJA WORLD WIDE"
          className={`${wordH} w-auto object-contain shrink-0`}
        />
      )}
    </span>
  );
};
