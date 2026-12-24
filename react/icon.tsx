import { icons } from './icon-paths';

export type IconName = keyof typeof icons;

export const ICON_NAMES = Object.keys(icons) as IconName[];

/** Outlines that point along the text, so they are mirrored where it runs from right to left. */
export const DIRECTIONAL_ICONS: readonly IconName[] = ['arrow-left', 'chevron-right', 'log-out'];

interface IconProps {
  name: IconName;
  className?: string;
}

/** One of the outlines in resources/icons.json. Decorative: give the control its own label. */
export function Icon({ name, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-directional={DIRECTIONAL_ICONS.includes(name) ? '' : undefined}
      className={classes('ui-icon', className)}
    >
      {icons[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

export function classes(...names: (string | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}
