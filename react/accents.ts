/** The accents a site can choose from, in the order to offer them. */
export const ACCENTS = [
  { value: 'ocean', label: 'Ocean' },
  { value: 'cobalt', label: 'Cobalt' },
  { value: 'forest', label: 'Forest' },
  { value: 'jade', label: 'Jade' },
  { value: 'olive', label: 'Olive' },
  { value: 'amber', label: 'Amber' },
  { value: 'rust', label: 'Rust' },
  { value: 'plum', label: 'Plum' },
  { value: 'orchid', label: 'Orchid' },
  { value: 'rose', label: 'Rose' },
  { value: 'mono', label: 'Mono' },
] as const;

export type Accent = (typeof ACCENTS)[number]['value'];

export const DEFAULT_ACCENT: Accent = 'ocean';

export function isAccent(value: unknown): value is Accent {
  return ACCENTS.some((accent) => accent.value === value);
}
