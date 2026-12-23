import { en, type Dict } from './en';
import { ru } from './ru';
import { es } from './es';

export type Locale = 'en' | 'ru' | 'es';

export const locales: Locale[] = ['en', 'ru', 'es'];
export const defaultLocale: Locale = 'en';

export const dicts: Record<Locale, Dict> = { en, ru, es };

export function getDict(locale: Locale): Dict {
  return dicts[locale];
}

/** Short label used by the language switcher. */
export function localeLabel(locale: Locale): string {
  return locale.toUpperCase();
}

/** Deploy base path ('' for the domain root, '/asrtech-web' on project Pages). */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Build a locale-prefixed path including the deploy base:
 * localePath('ru', 'products/lightrail') -> '/asrtech-web/ru/products/lightrail'
 */
export function localePath(locale: Locale, path = ''): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  const tail = path ? `/${path}` : '/';
  return `${base}${prefix}${tail}`;
}

/** Public asset URL including the deploy base: asset('icons/x.png'). */
export function asset(path: string): string {
  return `${base}/${path.replace(/^\//, '')}`;
}
