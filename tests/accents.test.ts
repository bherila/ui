import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

import { ACCENTS, DIRECTIONAL_ICONS } from '../react';

type Rgb = [number, number, number];

const accents = readFileSync('css/accents.css', 'utf8');
const ui = readFileSync('css/ui.css', 'utf8');

function declarations(css: string, selector: string): Record<string, string> {
  const start = css.indexOf(`${selector} {`);
  if (start < 0) throw new Error(`No rule for ${selector}`);
  const body = css.slice(start, css.indexOf('}', start));
  return Object.fromEntries([...body.matchAll(/--([\w-]+):\s*([^;]+);/g)].map((match) => [match[1]!, match[2]!]));
}

function rgb(color: string): Rgb {
  const hsl = /^hsl\(([\d.]+) ([\d.]+)% ([\d.]+)%\)$/.exec(color);
  if (hsl) {
    const [h, s, l] = [Number(hsl[1]), Number(hsl[2]) / 100, Number(hsl[3]) / 100];
    const channel = (n: number): number => {
      const k = (n + h / 30) % 12;
      return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1));
    };
    return [channel(0), channel(8), channel(4)];
  }
  const hex = /^#([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(color);
  if (!hex) throw new Error(`Unreadable color ${color}`);
  return [hex[1]!, hex[2]!, hex[3]!].map((value) => parseInt(value, 16) / 255) as Rgb;
}

function luminance(color: string): number {
  const [r, g, b] = rgb(color).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)) as Rgb;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y) as [number, number];
  return (high + 0.05) / (low + 0.05);
}

/** Text and what it is drawn on. `page` is each application's own background. */
const PAIRS = [
  ['ui-title', 'page'], ['ui-heading', 'page'], ['ui-fg-muted', 'page'],
  ['ui-heading', 'ui-side'], ['ui-tint-fg', 'ui-side'], ['ui-fg', 'ui-side'], ['ui-fg-soft', 'ui-side'], ['ui-fg-muted', 'ui-side'],
  ['ui-fg', 'ui-bar'], ['ui-fg-muted', 'ui-bar'],
  ['ui-fg', 'ui-selected'], ['ui-title', 'ui-selected'], ['ui-tint-fg', 'ui-selected'],
  ['ui-fg', 'ui-tint'], ['ui-tint-fg', 'ui-tint'], ['ui-title', 'ui-tint'],
  ['ui-count-fg', 'ui-count'],
  ['ui-fg', 'ui-panel'], ['ui-fg-muted', 'ui-panel'], ['ui-fg', 'ui-panel-hover'], ['ui-fg-muted', 'ui-panel-hover'], ['ui-heading', 'ui-panel'],
  // Also the ring around a row that has focus.
  ['ui-tint-fg', 'ui-panel'], ['ui-tint-fg', 'ui-panel-hover'],
  ['ui-alert', 'ui-alert-tint'], ['ui-ok', 'ui-ok-tint'], ['ui-warn', 'ui-warn-tint'],
  ['ui-fg', 'ui-card'], ['ui-fg-muted', 'ui-card'], ['ui-title', 'ui-card'], ['ui-heading', 'ui-card'], ['ui-tint-fg', 'ui-card'],
] as const;

const PAGES = { light: ['#fcfcfc', '#f5f5f5'], dark: ['#0f0f0f'] };

it('mirrors the same icons in React and PHP', () => {
  const php = /DIRECTIONAL = \[(.*)\]/.exec(readFileSync('src/Icons.php', 'utf8'));
  expect(php![1]!.replaceAll("'", '').split(', ')).toEqual(DIRECTIONAL_ICONS);
});

describe('accents', () => {
  it('are the same list in CSS, React and PHP', () => {
    const values = ACCENTS.map((accent) => accent.value);
    const php = [...readFileSync('src/Accent.php', 'utf8').matchAll(/case (\w+) = '(\w+)';/g)];

    expect([...accents.matchAll(/^ {2}\[data-accent='(\w+)'\] \{/gm)].map((match) => match[1])).toEqual(values);
    expect(php.map((match) => ({ value: match[2], label: match[1] }))).toEqual([...ACCENTS]);
  });

  describe.each(ACCENTS.map((accent) => accent.value))('%s', (accent) => {
    it.each(['light', 'dark'] as const)('has readable text in %s', (mode) => {
      const colors = mode === 'light'
        ? { ...declarations(ui, ':root'), ...declarations(accents, `\n  [data-accent='${accent}']`) }
        : { ...declarations(ui, '.dark'), ...declarations(accents, `.dark [data-accent='${accent}']`) };
      const low = PAGES[mode].flatMap((page) => PAIRS.map(([text, surface]) => {
        const background = surface === 'page' ? page : colors[surface]!;
        return { text, surface, ratio: Math.round(contrast(colors[text]!, background) * 100) / 100 };
      })).filter((pair) => pair.ratio < 4.5);

      expect(low).toEqual([]);
    });
  });
});
