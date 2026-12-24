import { type Accent } from './accents';
import { matchLocale } from './match-locale';
import { messages } from './messages';

// In a file of their own, so that bwh-auth takes them without this package's words.
export { LocaleProvider, useLocale } from './page-locale';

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
