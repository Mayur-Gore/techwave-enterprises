import { Link } from 'react-router-dom';

const VARIANT_STYLES = {
  light:
    'border border-[#123B70]/20 bg-white text-[#123B70] hover:border-[#123B70]/50 hover:bg-[#F1F5F9]',
  dark:
    'border border-white/25 bg-white/10 text-white hover:border-white/50 hover:bg-white/15',
};

export default function SecondaryButton({
  to,
  href,
  variant = 'light',
  children,
  className = '',
  external = false,
  ...props
}) {
  const classes = `group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-[3px] hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07832] sm:px-6 ${
    VARIANT_STYLES[variant] || VARIANT_STYLES.light
  } ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
