import { forwardRef } from 'react';

const sizeClasses = {
  xs: 'w-8 h-8',
  sm: 'w-10 h-10',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20',
  xxl: 'w-24 h-24',
};

const variantClasses = {
  premium: `
    relative flex items-center justify-center
    rounded-2xl
    bg-gradient-to-br from-white to-brand-bg
    border border-brand-border
    shadow-brand-card
    transition-all duration-500 ease-out
    group overflow-hidden
  `,
  premiumHover: `
    hover:-translate-y-1 hover:scale-[1.03]
    hover:border-brand-blue/30
    hover:shadow-brand-card-hover
  `,
  gradient: `
    relative flex items-center justify-center
    rounded-2xl
    bg-gradient-to-br from-brand-blue via-brand-blue to-brand-blue-dark
    shadow-brand-card-hover
    transition-all duration-500 ease-out
    group overflow-hidden
  `,
  gradientHover: `
    hover:-translate-y-1 hover:scale-[1.03]
    hover:shadow-[0_16px_40px_rgba(37,117,213,0.3),0_8px_24px_rgba(37,117,213,0.15)]
  `,
  glass: `
    relative flex items-center justify-center
    rounded-2xl
    bg-white/80 backdrop-blur-xl
    border border-brand-blue/10
    shadow-brand-soft
    transition-all duration-500 ease-out
    group overflow-hidden
  `,
  glassHover: `
    hover:-translate-y-1 hover:scale-[1.03]
    hover:bg-white/95
    hover:border-brand-blue/20
    hover:shadow-brand-card-hover
  `,
  minimal: `
    relative flex items-center justify-center
    rounded-xl
    transition-all duration-300 ease-out
    group
  `,
  minimalHover: `
    hover:scale-110
    hover:text-brand-blue
  `,
  contact: `
    relative flex items-center justify-center
    w-14 h-14
    rounded-2xl
    bg-brand-yellow/15
    border border-brand-yellow/20
    transition-all duration-300 ease-out
    group overflow-hidden
  `,
  contactHover: `
    group-hover:bg-brand-yellow group-hover:scale-110
    group-hover:border-brand-yellow/40
  `,
  social: `
    relative flex items-center justify-center
    w-14 h-14
    rounded-2xl
    bg-brand-bg
    border border-brand-border
    text-brand-blue
    transition-all duration-300 ease-out
  `,
  socialHover: `
    hover:bg-brand-blue hover:text-white
    hover:border-brand-blue hover:scale-110
  `,
};

const IconWrapper = forwardRef((
  {
    children,
    size = 'md',
    variant = 'premium',
    className = '',
    onClick,
    ariaLabel,
    ...props
  },
  ref
) => {
  const baseClasses = `inline-flex ${sizeClasses[size]} ${variantClasses[variant] || variantClasses.premium}`;
  const hoverClasses = variantClasses[`${variant}Hover`] || variantClasses.premiumHover;

  const combinedClasses = `${baseClasses} ${hoverClasses} ${className}`;

  return (
    <div
      ref={ref}
      className={combinedClasses}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={(e) => onClick && (e.key === 'Enter' || e.key === ' ') && onClick(e)}
      aria-label={ariaLabel}
      {...props}
    >
      {variant !== 'minimal' && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-brand-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </>
      )}
      <div className="relative z-10 transition-all duration-500 ease-out group-hover:scale-110">
        {children}
      </div>
      {onClick && (
        <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      )}
    </div>
  );
});

IconWrapper.displayName = 'IconWrapper';

export default IconWrapper;