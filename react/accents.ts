/** The accents a site can choose from, in the order to offer them. */
export const ACCENTS = [
  { value: 'ocean', label: 'Ocean' },
  { value: 'forest', label: 'Forest' },
  { value: 'jade', label: 'Jade' },
  { value: 'amber', label: 'Amber' },
  { value: 'rust', label: 'Rust' },
  { value: 'plum', label: 'Plum' },
  { value: 'rose', label: 'Rose' },
  { value: 'mono', label: 'Mono' },
] as const;

export type Accent = (typeof ACCENTS)[number]['value'];

export const DEFAULT_ACCENT: Accent = 'ocean';

export function isAccent(value: unknown): value is Accent {
  return ACCENTS.some((accent) => accent.value === value);
}
