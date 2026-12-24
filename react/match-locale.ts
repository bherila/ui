/** The languages that the BWH applications come in, for a menu. Give each name its own `lang`. */
export const LANGUAGES = [
  { locale: 'en', name: 'English' },
  { locale: 'es', name: 'Español' },
  { locale: 'fr', name: 'Français' },
  { locale: 'zh-Hans', name: '简体中文' },
  { locale: 'zh-Hant', name: '繁體中文' },
] as const;

/** The locale in <html lang>, for code outside React. Components use useLocale(). */
export function pageLocale(): string {
  return canonical(document.documentElement.lang);
}

/** As a tag that Intl takes, since Laravel writes zh_Hant. English for an empty or malformed one. */
export function canonical(locale: string): string {
  try {
    return Intl.getCanonicalLocales(locale.replaceAll('_', '-'))[0] ?? 'en';
  } catch {
    return 'en';
  }
}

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
