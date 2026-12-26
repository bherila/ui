import { useLocale } from '../../../react/page-locale';
import { LANGUAGES, matchLocale, pageLocale } from '../../../react/match-locale';

export { LocaleProvider } from '../../../react/page-locale';

type Language = (typeof LANGUAGES)[number]['locale'];

/** The same words in every language, so a missing translation does not compile. */
export type Messages<Copy> = Record<Language, Copy>;

const languages = LANGUAGES.map(({ locale }) => locale);

/** The words for a locale: its own language's, or English. */
export function messagesFor<Copy>(messages: Messages<Copy>, locale: string): Copy {
  return messages[matchLocale(locale, languages) ?? 'en'];
}

/** A component's words in the page's language, with the application's own in front. */
export function useMessages<Copy extends object>(messages: Messages<Copy>, copy?: Partial<NoInfer<Copy>>): { locale: string; text: Copy } {
  const locale = useLocale();
  return { locale, text: { ...messagesFor(messages, locale), ...copy } };
}

/** The page's locale for code outside React, which may also run on a server. */
export function currentLocale(): string {
  return typeof document === 'undefined' ? 'en' : pageLocale();
}

function languageAndScript(tag: string): string | null {
  try {
    const { language, script } = new Intl.Locale(tag).maximize();
    return `${language}-${script}`;
  } catch {
    return null;
  }
}

/**
 * The locale to write dates and times in: the page's language, the way the person's own browser
 * writes it. A page in "en" has 24/12/2026 for a British reader and 12/24/2026 for an American one.
 */
export function dateLocale(locale: string): string {
  if (typeof navigator === 'undefined' || new Intl.Locale(locale).region !== undefined) return locale;
  const wanted = languageAndScript(locale);
  return navigator.languages?.find((tag) => languageAndScript(tag) === wanted) ?? locale;
}

export type DurationUnit = 'year' | 'month' | 'week' | 'day' | 'hour' | 'minute' | 'second';

/** "4 hours" in the locale's language. English where there are no words for the sentence around it. */
export function formatUnit(value: number, unit: DurationUnit, locale: string): string {
  return new Intl.NumberFormat(matchLocale(locale, languages) ?? 'en', { style: 'unit', unit, unitDisplay: 'long' }).format(value);
}

/** "1 year 6 months" in the locale's language. */
export function joinUnits(parts: string[], locale: string): string {
  return new Intl.ListFormat(matchLocale(locale, languages) ?? 'en', { type: 'unit', style: 'narrow' }).format(parts);
}
