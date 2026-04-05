'use client';

import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/navigation';
import {Phone, Mail, MapPin, Clock, Facebook, Instagram} from 'lucide-react';

type RoutePath = '/' | '/about' | '/services' | '/moving' | '/transport' | '/pricing' | '/contact';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  const navLinks: {label: string; href: RoutePath}[] = [
    {label: nav('home'), href: '/'},
    {label: nav('about'), href: '/about'},
    {label: nav('services'), href: '/services'},
    {label: nav('moving'), href: '/moving'},
    {label: nav('transport'), href: '/transport'},
    {label: nav('pricing'), href: '/pricing'},
    {label: nav('contact'), href: '/contact'},
  ];

  const serviceLinks: {label: string; href: RoutePath}[] = [
    {label: nav('moving'), href: '/moving'},
    {label: nav('transport'), href: '/transport'},
    {label: nav('pricing'), href: '/pricing'},
    {label: nav('contact'), href: '/contact'},
  ];

  return (
    <footer className="bg-dark border-t border-white/5">
      {/* Red accent strip */}
      <div className="h-1 bg-accent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-bold tracking-tight text-white font-heading">
                PREMIERE
              </span>
              <span className="text-xs font-semibold tracking-[0.3em] text-accent -mt-0.5">
                LIGNE
              </span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed">
              {t('description')}
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="p-2 rounded-md border border-white/10 text-white/40 hover:text-accent hover:border-accent/30 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="p-2 rounded-md border border-white/10 text-white/40 hover:text-accent hover:border-accent/30 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('navigation')}
            </h3>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('ourServices')}
            </h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              {t('emailLabel')}
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/50">{t('address')}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span className="text-sm text-white/50">{t('warehouse')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-white/50">{t('phone1')}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <a href="mailto:contact@premiereligne.pro" className="text-sm text-white/50 hover:text-accent transition-colors">
                  contact@premiereligne.pro
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-accent shrink-0" />
                <span className="text-sm text-white/50">{t('hours')}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} {t('company')} &mdash; {t('copyright')}
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-white/30 hover:text-white/50 cursor-pointer transition-colors">
              {t('privacy')}
            </span>
            <span className="text-xs text-white/30 hover:text-white/50 cursor-pointer transition-colors">
              {t('terms')}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
