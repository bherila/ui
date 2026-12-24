import { type Context, createContext, type ReactNode, useContext, useSyncExternalStore } from 'react';

import { type Accent } from './accents';
import { canonical, matchLocale, pageLocale } from './match-locale';
import { messages } from './messages';

/**
 * One context for every copy of this module on a page, so a provider also reaches the components of
 * another package that bundles it, such as bwh-auth. Keep the key and the value's type as they are.
 */
const shared = globalThis as { [key: symbol]: Context<string | null> | undefined };
const LocaleContext = (shared[Symbol.for('bwh-ui.locale')] ??= createContext<string | null>(null));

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
const serverLocale = () => 'en';

/** The provider's locale, or else the page's own, which Laravel layouts set from the application's. */
export function useLocale(): string {
  const page = useSyncExternalStore(subscribe, pageLocale, serverLocale);
  return canonical(useContext(LocaleContext) ?? page);
}

type Messages = Omit<(typeof messages)['en'], 'accents'>;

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
