const variants = {
  // Plain eyebrow label for light backgrounds
  eyebrow: 'inline-flex items-center text-brand-blue',
  // Plain eyebrow label for dark / brand-blue backgrounds
  'on-dark': 'inline-flex items-center text-brand-yellow',
};

const labelClasses =
  'uppercase whitespace-nowrap text-[12.5px] font-semibold leading-none tracking-[0.14em]';

export default function SectionBadge({ label, variant = 'eyebrow', className = '' }) {
  const variantClasses = variants[variant] || variants.eyebrow;

  return (
    <div className={`${variantClasses} ${labelClasses} cursor-default ${className}`}>
      <span>{label}</span>
    </div>
  );
}
