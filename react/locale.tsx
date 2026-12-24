import { createContext, type ReactNode, useContext, useSyncExternalStore } from 'react';

import { type Accent } from './accents';
import { messages } from './messages';

const LocaleContext = createContext<string | null>(null);

interface LocaleProviderProps {
  /** A language tag, such as "fr" or "zh-Hant". */
  locale: string;
  children?: ReactNode;
}

/** Only where <html lang> is not the locale to use, or is not known: rendering on a server, or a test. */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

const subscribe = () => () => {};
const pageLocale = () => document.documentElement.lang;
const serverLocale = () => 'en';

/** The provider's locale, or else the page's own, which Laravel layouts set from the application's. */
export function useLocale(): string {
  const page = useSyncExternalStore(subscribe, pageLocale, serverLocale);
  return supported(useContext(LocaleContext) ?? page);
}

/** As a tag that Intl takes, since Laravel writes zh_Hant. English for an empty or malformed one. */
function supported(locale: string): string {
  try {
    return Intl.getCanonicalLocales(locale.replaceAll('_', '-'))[0] ?? 'en';
  } catch {
    return 'en';
  }
}

type Messages = Omit<(typeof messages)['en'], 'accents'>;

/**
 * The one of an application's own languages to use for a locale, or null when none fits: the locale
 * itself, then a shorter form of it, such as fr for fr-CA. Chinese goes by script, so zh-TW and zh-HK
 * find zh-Hant, and zh and zh-SG find zh-Hans. BWH\Ui\Localization::match() has the same rules.
 */
export function matchLocale<T extends string>(locale: string, available: readonly T[]): T | null {
  const tag = (name: string) => name.replaceAll('_', '-').toLowerCase();
  const wanted = tag(locale);
  const parts = wanted.split('-');
  const candidates = parts[0] !== 'zh'
    ? parts.map((_, index) => parts.slice(0, parts.length - index).join('-'))
    : parts.includes('hant') || (!parts.includes('hans') && parts.some((part) => ['tw', 'hk', 'mo'].includes(part)))
      ? [wanted, 'zh-hant', 'zh-tw', 'zh']
      : [wanted, 'zh-hans', 'zh-cn', 'zh'];

  for (const candidate of candidates) {
    const found = available.find((name) => tag(name) === candidate);
    if (found !== undefined) return found;
  }
  return null;
}

const LOCALES = Object.keys(messages) as (keyof typeof messages)[];

function catalog(locale: string) {
  return messages[matchLocale(locale, LOCALES) ?? 'en'];
}

/** One of the components' own words. BWH\Ui\Localization does the same for the Blade components. */
export function text(key: keyof Messages, locale: string): string {
  return catalog(locale)[key];
}

/** The accent's name for a picker, in the locale from useLocale(). */
export function accentLabel(accent: Accent, locale: string): string {
  return catalog(locale).accents[accent];
}

/** `useGrouping: true` groups 1.234 in Spanish as PHP does; the default leaves four digits alone. */
export function formatCount(value: number, locale: string): string {
  return value.toLocaleString(locale, { useGrouping: true });
}
