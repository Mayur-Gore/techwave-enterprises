import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logoImg from '../../assets/images/techwave-logo.png';
import { COMPANY, NAV_LINKS } from '../../data/siteConfig';

export default function Navbar() {
  const { pathname } = useLocation();
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const mobileOpen = menuState.open && menuState.path === pathname;
  const menuButtonRef = useRef(null);
  const firstMobileLinkRef = useRef(null);

  // Close on Escape and manage focus
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuState({ open: false, path: pathname });
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, pathname]);

  return (
    <header className="nav-enter sticky top-0 z-50 border-b border-[#123B70]/10 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo (Original, uncropped, un-distorted) */}
        <Link
          to="/"
          className="logo-fade-in flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F07832]"
          aria-label={`${COMPANY.name} — Home`}
        >
          <img
            src={logoImg}
            alt="Techwave Enterprises — Powering Your Industry"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
          <ul className="flex items-center gap-5 lg:gap-7">
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `group relative py-2 text-sm font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'text-[#123B70]'
                        : 'text-[#273444] hover:text-[#123B70]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-left rounded-full bg-[#F07832] transition-all duration-300 ${
                          isActive
                            ? 'scale-x-100 opacity-100'
                            : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-65'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link
            to="/#contact"
            className="inline-flex items-center justify-center rounded-lg bg-[#F07832] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-[3px] hover:bg-[#F07832]/90 hover:shadow-[0_10px_25px_rgba(240,120,50,0.35)] active:translate-y-0"
          >
            Let&apos;s Talk
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() =>
            setMenuState((prev) => ({
              open: !(prev.open && prev.path === pathname),
              path: pathname,
            }))
          }
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#123B70]/15 text-[#123B70] transition-colors duration-200 hover:bg-[#F1F5F9] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5 transition-transform duration-200" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5 transition-transform duration-200" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Accessible Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        className={`overflow-y-auto border-t border-[#123B70]/10 bg-white transition-all duration-250 md:hidden ${
          mobileOpen ? 'max-h-[calc(100dvh-4.5rem)] opacity-100' : 'max-h-0 overflow-hidden border-t-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav aria-label="Mobile navigation" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <ul className="space-y-1">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.to}>
                <NavLink
                  ref={idx === 0 ? firstMobileLinkRef : undefined}
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center justify-between rounded-lg px-3.5 py-3 text-sm font-semibold transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#F1F5F9] text-[#123B70]'
                        : 'text-[#273444] hover:bg-[#F1F5F9]/70 hover:text-[#123B70]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#F07832]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-4 border-t border-[#F1F5F9] pt-4">
            <Link
              to="/#contact"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex w-full items-center justify-center rounded-lg bg-[#F07832] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-[#F07832]/90"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
