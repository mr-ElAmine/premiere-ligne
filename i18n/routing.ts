import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['fr', 'en', 'es'],
  defaultLocale: 'fr',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',
    '/about': {
      fr: '/a-propos',
      en: '/about',
      es: '/acerca'
    },
    '/services': {
      fr: '/services',
      en: '/services',
      es: '/servicios'
    },
    '/moving': {
      fr: '/demenagement',
      en: '/moving',
      es: '/mudanza'
    },
    '/transport': {
      fr: '/transport',
      en: '/transport',
      es: '/transporte'
    },
    '/pricing': {
      fr: '/tarifs',
      en: '/pricing',
      es: '/precios'
    },
    '/contact': {
      fr: '/contact',
      en: '/contact',
      es: '/contacto'
    }
  }
});
