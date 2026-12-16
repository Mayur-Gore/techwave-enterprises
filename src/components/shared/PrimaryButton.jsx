import { Link } from 'react-router-dom';

const BASE_CLASSES =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#F07832] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#F07832]/90 hover:shadow-[0_10px_25px_rgba(240,120,50,0.35)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F07832] sm:px-6';

export default function PrimaryButton({
  to,
  href,
  children,
  className = '',
  external = false,
  ...props
}) {
  const classes = `${BASE_CLASSES} ${className}`;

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
