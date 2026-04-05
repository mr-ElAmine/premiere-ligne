'use client';

import {useState} from 'react';
import {useTranslations} from 'next-intl';
import {Link, usePathname} from '@/i18n/navigation';
import {LanguageSwitcher} from '@/components/layout/LanguageSwitcher';
import {Menu, X, Phone} from 'lucide-react';
import {cn} from '@/lib/utils';

const navLinks = [
  {key: 'home', href: '/'},
  {key: 'about', href: '/about'},
  {key: 'services', href: '/services'},
  {key: 'moving', href: '/moving'},
  {key: 'transport', href: '/transport'},
  {key: 'pricing', href: '/pricing'},
  {key: 'contact', href: '/contact'},
] as const;

export function Navbar() {
  const t = useTranslations('nav');
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-dark/95 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="flex flex-col leading-none">
              <span className="text-xl lg:text-2xl font-bold tracking-tight text-white font-heading">
                PREMIERE
              </span>
              <span className="text-[10px] lg:text-xs font-semibold tracking-[0.3em] text-accent -mt-0.5">
                LIGNE
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium transition-colors relative',
                    isActive
                      ? 'text-accent'
                      : 'text-white/70 hover:text-white'
                  )}
                >
                  {t(link.key)}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-accent rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="tel:+33953171214"
              className="flex items-center gap-1.5 text-sm text-white/60 hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>09 53 17 12 14</span>
            </a>
            <LanguageSwitcher />
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-accent hover:bg-accent-light text-white text-sm font-semibold rounded-md transition-colors"
            >
              {t('getQuote')}
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white"
            aria-label={t('menu')}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/5 bg-dark">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.key}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block px-4 py-3 rounded-md text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-white/5 text-accent'
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  )}
                >
                  {t(link.key)}
                </Link>
              );
            })}
            <div className="pt-4 mt-4 border-t border-white/10 flex items-center gap-3">
              <LanguageSwitcher />
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex-1 px-5 py-3 bg-accent hover:bg-accent-light text-white text-sm font-semibold rounded-md transition-colors text-center"
              >
                {t('getQuote')}
              </Link>
            </div>
            <a
              href="tel:+33953171214"
              className="flex items-center gap-2 px-4 py-3 text-sm text-white/60"
            >
              <Phone className="w-4 h-4" />
              09 53 17 12 14
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
