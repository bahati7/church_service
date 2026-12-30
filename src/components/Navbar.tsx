import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Moon, Settings2, Sun, X, CalendarCheck } from 'lucide-react';
import { Logo } from './Logo';
import { useTheme } from '../context/ThemeContext';
import { useChurch } from '../context/ChurchContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/sermons', label: 'Sermons' },
  { to: '/events', label: 'Events' },
  { to: '/media', label: 'Media' },
  { to: '/about', label: 'About' },
  { to: '/give', label: 'Give' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { openVisitModal, openAdmin } = useChurch();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const useTransparent = isHome && !scrolled;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          useTransparent
            ? 'bg-gradient-to-b from-slate-950/70 via-slate-950/35 to-transparent'
            : 'border-b border-slate-200/80 bg-[#FAF8F5]/95 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1120]/95'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-6 lg:px-8">
          <Link to="/" className="shrink-0" aria-label="Jehovah Nissi Church Home">
            <Logo inverted={useTransparent} />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    useTransparent
                      ? isActive
                        ? 'bg-white/15 text-amber-300'
                        : 'text-white/90 hover:bg-white/10 hover:text-white'
                      : isActive
                        ? 'bg-amber-500/10 text-[#B45309] dark:bg-amber-500/15 dark:text-amber-400'
                        : 'text-slate-700 hover:bg-slate-200/60 hover:text-[#0F172A] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openAdmin}
              title="Demo: Admin Preview"
              className={`hidden min-h-[40px] items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors xl:inline-flex ${
                useTransparent
                  ? 'border-white/25 bg-white/10 text-white hover:bg-white/20'
                  : 'border-amber-500/40 bg-amber-500/10 text-[#B45309] hover:bg-amber-500/20 dark:text-amber-300'
              }`}
            >
              <Settings2 className="h-3.5 w-3.5" />
              Admin Demo
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                useTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-slate-700 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              type="button"
              onClick={openVisitModal}
              className="hidden min-h-[44px] items-center gap-2 rounded-full bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#B45309] sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              Plan Your Visit
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors lg:hidden ${
                useTransparent
                  ? 'text-white hover:bg-white/15'
                  : 'text-[#0F172A] hover:bg-slate-200/70 dark:text-white dark:hover:bg-slate-800'
              }`}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
          <div
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[85%] max-w-xs animate-slide-in-right flex-col bg-[#FAF8F5] shadow-2xl dark:bg-[#0F172A]">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5 dark:border-slate-800">
              <Logo compact />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-4 py-5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex min-h-[48px] items-center rounded-xl px-4 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-500/15 text-[#B45309] dark:text-amber-400'
                        : 'text-slate-800 hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <div className="mt-4 border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openVisitModal();
                  }}
                  className="btn-primary w-full"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Plan Your Visit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAdmin();
                  }}
                  className="mt-2.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-[#B45309] dark:text-amber-300"
                >
                  <Settings2 className="h-4 w-4" />
                  Demo: Admin Preview
                </button>
              </div>
            </nav>

            <div className="border-t border-slate-200 px-5 py-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <p className="font-semibold text-[#0F172A] dark:text-slate-200">
                Sundays · 9:00 AM & 11:30 AM EAT
              </p>
              <p className="mt-1">Kilimani & Westlands, Nairobi</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
