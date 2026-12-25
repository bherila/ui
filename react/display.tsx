import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import { classes, Icon, type IconName } from './icon';
import { formatCount, text, useLocale } from './locale';

export type Tone = 'accent' | 'alert' | 'ok';

/** Words that are the same for every number, or a function of it for a language where they are not. */
export type CountLabel = string | ((count: number) => string);

interface CountProps {
  /** Nothing is shown for 0, or when the number is not known. */
  value: number | null | undefined;
  /** Read out after the number. "waiting", in the page's language, if left out. */
  label?: CountLabel;
}

/** A number that is waiting for someone. Not for totals or statistics. */
export function Count({ value, label }: CountProps) {
  const locale = useLocale();
  if (!value) return null;

  const words = typeof label === 'function' ? label(value) : label ?? text('waiting', locale);

  return <span className="ui-count">{formatCount(value, locale)}<span className="ui-sr-only"> {words}</span></span>;
}

interface IconTileProps {
  name: IconName;
  tone?: Tone;
}

export function IconTile({ name, tone = 'accent' }: IconTileProps) {
  return <span className="ui-tile" data-tone={tone}><Icon name={name} /></span>;
}

export type PillTone = Tone | 'neutral' | 'warn';

interface PillProps extends ComponentPropsWithoutRef<'span'> {
  tone?: PillTone;
  /** The state in words: the color alone tells nobody. */
  children: ReactNode;
}

/** A short state, such as "Active". */
export function Pill({ tone = 'neutral', className, ...props }: PillProps) {
  return <span {...props} className={classes('ui-pill', className)} data-tone={tone} />;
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
  countLabel?: CountLabel;
}

interface RowsProps {
  /** Names the list, where no heading above it does. */
  label?: string;
  children?: ReactNode;
  className?: string;
}

/** A list of links. `role` keeps it a list in Safari, which drops one without markers. */
export function Rows({ label, children, className }: RowsProps) {
  return <ul role="list" aria-label={label} className={classes('ui-rows', className)}>{children}</ul>;
}

/** One link of `<Rows>`. */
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
