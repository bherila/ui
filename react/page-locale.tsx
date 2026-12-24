import { type Context, createContext, type ReactNode, useContext, useSyncExternalStore } from 'react';

import { canonical, pageLocale } from './match-locale';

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
