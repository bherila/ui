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

function linear(channel: number): number {
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(color: string): number {
  const [r, g, b] = rgb(color).map(linear) as Rgb;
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
  ['ui-count-fg', 'ui-count'], ['ui-solid-fg', 'ui-solid'], ['ui-solid-alt-fg', 'ui-solid-alt'],
  ['ui-fg', 'ui-panel'], ['ui-fg-muted', 'ui-panel'], ['ui-fg', 'ui-panel-hover'], ['ui-fg-muted', 'ui-panel-hover'], ['ui-heading', 'ui-panel'],
  // Also the ring around a row that has focus.
  ['ui-tint-fg', 'ui-panel'], ['ui-tint-fg', 'ui-panel-hover'],
  ['ui-alert', 'ui-alert-tint'], ['ui-ok', 'ui-ok-tint'], ['ui-warn', 'ui-warn-tint'],
  ['ui-fg', 'ui-card'], ['ui-fg-muted', 'ui-card'], ['ui-title', 'ui-card'], ['ui-heading', 'ui-card'], ['ui-tint-fg', 'ui-card'],
] as const;

/** What a fill has to stand out from, at the 3:1 that a shape needs. */
const FILLS = ['ui-solid', 'ui-solid-alt'];
const BEHIND_FILLS = ['page', 'ui-card', 'ui-panel', 'ui-side'];

/** Accents to use beside each other: their solid fills differ with red-green color blindness too. The README names them. */
const SIDE_BY_SIDE = ['ocean', 'cobalt', 'forest', 'olive', 'plum', 'orchid'];

const PAGES = { light: ['#fcfcfc', '#f5f5f5'], dark: ['#0f0f0f'] };

function colorsOf(accent: string, mode: 'light' | 'dark'): Record<string, string> {
  return mode === 'light'
    ? { ...declarations(ui, ':root'), ...declarations(accents, `\n  [data-accent='${accent}']`) }
    : { ...declarations(ui, '.dark'), ...declarations(accents, `.dark [data-accent='${accent}']`) };
}

/** Red, green and blue as someone with full protanopia, deuteranopia or tritanopia sees them (Machado et al., 2009). */
const VISION: Record<string, [Rgb, Rgb, Rgb]> = {
  usual: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protanopia: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  deuteranopia: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopia: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};

function oklab(color: string, vision: [Rgb, Rgb, Rgb]): Rgb {
  const seen = rgb(color).map(linear) as Rgb;
  const [r, g, b] = vision.map((row) => Math.min(1, Math.max(0, row[0] * seen[0] + row[1] * seen[1] + row[2] * seen[2]))) as Rgb;
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** How far apart two colors look, for each kind of vision, where black and white are 100 apart. */
function difference(a: string, b: string): Record<string, number> {
  return Object.fromEntries(Object.entries(VISION).map(([name, vision]) => {
    const [from, to] = [oklab(a, vision), oklab(b, vision)];
    return [name, Math.round(1000 * Math.hypot(from[0] - to[0], from[1] - to[1], from[2] - to[2])) / 10];
  }));
}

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
      const colors = colorsOf(accent, mode);
      const low = PAGES[mode].flatMap((page) => PAIRS.map(([text, surface]) => {
        const background = surface === 'page' ? page : colors[surface]!;
        return { text, surface, ratio: Math.round(contrast(colors[text]!, background) * 100) / 100 };
      })).filter((pair) => pair.ratio < 4.5);

      expect(low).toEqual([]);
    });

    it.each(['light', 'dark'] as const)('has fills that stand out in %s', (mode) => {
      const colors = colorsOf(accent, mode);
      const faint = PAGES[mode].flatMap((page) => FILLS.flatMap((fill) => BEHIND_FILLS.map((surface) => {
        const background = surface === 'page' ? page : colors[surface]!;
        return { fill, surface, ratio: Math.round(contrast(colors[fill]!, background) * 100) / 100 };
      }))).filter((pair) => pair.ratio < 3);

      expect(faint).toEqual([]);
      expect(Math.min(...Object.values(difference(colors['ui-solid']!, colors['ui-solid-alt']!)))).toBeGreaterThanOrEqual(12);
    });
  });

  it.each(['light', 'dark'] as const)('have solid fills to tell apart side by side in %s', (mode) => {
    const close = SIDE_BY_SIDE.flatMap((one, index) => SIDE_BY_SIDE.slice(index + 1).map((other) => (
      { pair: `${one} and ${other}`, ...difference(colorsOf(one, mode)['ui-solid']!, colorsOf(other, mode)['ui-solid']!) } as Record<string, number | string>
    ))).filter(({ usual, protanopia, deuteranopia }) => Number(usual) < 15 || Number(protanopia) < 8 || Number(deuteranopia) < 8);

    expect(close).toEqual([]);
  });
});
