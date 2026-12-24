import { act, cleanup, render } from '@testing-library/react';
import { hydrateRoot } from 'react-dom/client';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { accentLabel, Count, LANGUAGES, LocaleProvider, matchLocale, NavMenu, pageLocale } from '../react';
import { messages } from '../react/messages';
import matches from './fixtures/match-locale.json';

afterEach(() => {
  cleanup();
  document.documentElement.lang = '';
  document.body.innerHTML = '';
});

const shown = (locale?: string): string | null => {
  const count = <Count value={1234567} />;
  return render(locale === undefined ? count : <LocaleProvider locale={locale}>{count}</LocaleProvider>).container.textContent;
};

describe('the locale', () => {
  it('is the page\'s own', () => {
    document.documentElement.lang = 'zh-Hant';
    expect(shown()).toBe('1,234,567 項待處理');
  });

  it('can be set for a part of the page, in either way of writing it', () => {
    document.documentElement.lang = 'fr';
    expect(shown('es-MX')).toBe('1,234,567 en espera');
    cleanup();
    expect(shown('es_MX')).toBe('1,234,567 en espera');
  });

  it.each(['', 'not a locale', 'en-GB'])('is English for "%s"', (locale) => {
    expect(shown(locale)).toBe('1,234,567 waiting');
  });

  it('has English words where there is no translation, and its own numbers', () => {
    expect(shown('da')).toBe('1.234.567 waiting');
  });

  it('reaches components from another copy of the module', async () => {
    vi.resetModules();
    const other = await import('../react/locale');
    expect(other.LocaleProvider).not.toBe(LocaleProvider);
    expect(render(<other.LocaleProvider locale="fr"><Count value={2} /></other.LocaleProvider>).container.textContent).toBe('2 en attente');
  });

  it('changes after a page from the server is hydrated in English', async () => {
    document.documentElement.lang = 'fr';
    const errors: unknown[] = [];
    const root = document.body.appendChild(document.createElement('div'));
    root.innerHTML = renderToString(<Count value={2} />);
    expect(root.textContent).toBe('2 waiting');
    const hydrated = await act(async () => hydrateRoot(root, <Count value={2} />, { onRecoverableError: (error) => errors.push(error) }));

    expect(root.textContent).toBe('2 en attente');
    expect(errors).toEqual([]);
    await act(async () => hydrated.unmount());
  });
});

it('takes words that change with the number', () => {
  const label = (count: number) => (count === 1 ? 'pendiente de revisión' : 'pendientes de revisión');
  const { container } = render(
    <NavMenu label="Admin" countLabel={label} sections={[{ items: [{ label: 'A', href: '/a', count: 1 }, { label: 'B', href: '/b', count: 2 }] }]} />,
  );
  expect(Array.from(container.querySelectorAll('.ui-sr-only'), (words) => words.textContent)).toEqual([' pendiente de revisión', ' pendientes de revisión']);
});

it.each(matches as [string, string[], string | null][])('matches %s against %s', (locale, available, expected) => {
  expect(matchLocale(locale, available)).toBe(expected);
});

it('has words for every language in the menu', () => {
  expect(LANGUAGES.map(({ locale }) => locale.replace('-', '_'))).toEqual(Object.keys(messages));
});

it('is known outside React', () => {
  expect(pageLocale()).toBe('en');
  document.documentElement.lang = 'zh_hant';
  expect(pageLocale()).toBe('zh-Hant');
});

it('names an accent in a language', () => {
  expect(accentLabel('rust', 'fr-CA')).toBe('Rouille');
  expect(accentLabel('rust', 'da')).toBe('Rust');
});
