import type { ReactNode } from 'react';

import { classes, Icon, type IconName } from './icon';

export type Tone = 'accent' | 'alert' | 'ok';

interface CountProps {
  /** Nothing is shown for 0, or when the number is not known. */
  value: number | null | undefined;
  /** Read out after the number. */
  label?: string;
}

/** A number that is waiting for someone. Not for totals or statistics. */
export function Count({ value, label = 'waiting' }: CountProps) {
  if (!value) return null;

  return <span className="ui-count">{value.toLocaleString('en-US')}<span className="ui-sr-only"> {label}</span></span>;
}

interface IconTileProps {
  name: IconName;
  tone?: Tone;
}

export function IconTile({ name, tone = 'accent' }: IconTileProps) {
  return <span className="ui-tile" data-tone={tone}><Icon name={name} /></span>;
}

interface PageHeaderProps {
  title: ReactNode;
  description?: ReactNode;
  /** Buttons or links for the whole page. */
  actions?: ReactNode;
  className?: string;
}

/** The page's h1. */
export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={classes('ui-page-header', className)}>
      <div className="ui-page-header-text">
        <h1 className="ui-page-title">{title}</h1>
        {description ? <p className="ui-page-description">{description}</p> : null}
      </div>
      {actions ? <div className="ui-page-actions">{actions}</div> : null}
    </div>
  );
}

interface RowLinkProps {
  href: string;
  label: string;
  description?: string;
  icon?: IconName;
  tone?: Tone;
  count?: number | null;
  countLabel?: string;
}

/** One link of a `<ul className="ui-rows">`. */
export function RowLink({ href, label, description, icon, tone, count, countLabel }: RowLinkProps) {
  return (
    <li>
      <a href={href} className="ui-row">
        {icon ? <IconTile name={icon} tone={tone} /> : null}
        <span className="ui-row-text">
          <span className="ui-row-label">{label}</span>
          {description ? <span className="ui-row-description">{description}</span> : null}
        </span>
        <Count value={count} label={countLabel} />
        <Icon name="chevron-right" />
      </a>
    </li>
  );
}
