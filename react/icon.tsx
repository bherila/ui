import { icons } from './icon-paths';

export type IconName = keyof typeof icons;

export const ICON_NAMES = Object.keys(icons) as IconName[];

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
      className={classes('ui-icon', className)}
    >
      {icons[name].map((path) => <path key={path} d={path} />)}
    </svg>
  );
}

export function classes(...names: (string | undefined)[]): string {
  return names.filter(Boolean).join(' ');
}
