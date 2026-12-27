import { Link } from 'react-router-dom';

const base =
  'inline-flex items-center justify-center font-bold uppercase tracking-widest rounded-lg transition-all duration-200 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none disabled:scale-100 disabled:hover:scale-100';

const sizes = {
  sm: 'px-5 py-2 text-xs',
  md: 'px-8 py-4 text-sm',
  lg: 'px-10 py-5 text-base',
};

const variants = {
  primary:
    'bg-brand-blue text-white hover:bg-brand-blue-dark hover:scale-105 active:scale-100 btn-texture',
  secondary:
    'bg-brand-yellow text-brand-blue-dark hover:bg-brand-yellow-dark hover:scale-105 active:scale-100',
  outline:
    'bg-transparent border-2 border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white hover:scale-105 active:scale-100',
  // Outline button sitting on a dark / brand-blue surface.
  // Kept as its own variant (instead of utility overrides at the call site) so the
  // hover background and hover text can never resolve out of sync.
  'outline-on-dark':
    'bg-transparent border-2 border-white/40 text-white hover:bg-white hover:text-brand-blue-dark hover:border-white hover:scale-105 active:scale-100',
};

export default function Button({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  onClick,
  className = '',
  ...props
}) {
  const classes = `${base} ${sizes[size] || sizes.md} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick} {...props}>
      {children}
    </button>
  );
}
