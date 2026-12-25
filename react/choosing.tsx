import type { ComponentPropsWithoutRef, KeyboardEvent, ReactNode } from 'react';

import { classes, Icon } from './icon';

interface PanelProps {
  /** Less room at the edges, for a list to choose from. */
  compact?: boolean;
  children?: ReactNode;
  className?: string;
}

/** An outlined box on the page, such as a list to choose from or the details of the choice. */
export function Panel({ compact = false, children, className }: PanelProps) {
  return <div className={classes('ui-panel', className)} data-compact={compact ? '' : undefined}>{children}</div>;
}

interface SearchFieldProps extends Omit<ComponentPropsWithoutRef<'input'>, 'type' | 'aria-label'> {
  /** What it searches, such as "Search people". It also stands in the empty field, unless `placeholder` says more. */
  label: string;
}

export function SearchField({ label, placeholder = label, className, ...input }: SearchFieldProps) {
  return (
    <div className={classes('ui-search', className)}>
      <Icon name="search" />
      <input {...input} type="search" className="ui-search-input" aria-label={label} placeholder={placeholder} />
    </div>
  );
}

interface PickListProps {
  /** Names the list, where no heading above it does. */
  label?: string;
  children?: ReactNode;
  className?: string;
}

/** A list to choose one thing from. `role` keeps it a list in Safari, which drops one without markers. */
export function PickList({ label, children, className }: PickListProps) {
  return <ul role="list" aria-label={label} className={classes('ui-pick-list', className)}>{children}</ul>;
}

type PickRowProps = { selected?: boolean; children?: ReactNode } & (
  | ({ href: string } & Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'aria-current'>)
  | ({ href?: undefined } & Omit<ComponentPropsWithoutRef<'button'>, 'type' | 'aria-current'>)
);

/** One choice of `<PickList>`: a link with `href`, otherwise a button. */
export function PickRow({ selected = false, className, ...props }: PickRowProps) {
  const shared = { className: classes('ui-pick ui-pick-row', className), 'aria-current': selected ? 'true' as const : undefined };

  return <li>{props.href === undefined ? <button {...props} {...shared} type="button" /> : <a {...props} {...shared} />}</li>;
}

export interface TabItem<T extends string = string> {
  id: T;
  label: string;
}

interface TabsProps<T extends string> {
  /** Names the row of tabs. */
  label: string;
  /** Starts the ids that `tabIds` gives. */
  idPrefix: string;
  items: readonly TabItem<T>[];
  value: T;
  onChange: (next: T) => void;
}

/** The id of a tab, and of the element that the application shows for it. */
export function tabIds(idPrefix: string, id: string): { tab: string; panel: string } {
  return { tab: `${idPrefix}-tab-${id}`, panel: `${idPrefix}-panel-${id}` };
}

/**
 * A row of tabs with one tab stop: the arrow keys move and select, Home and End go to the ends.
 * The application shows the panel: `role="tabpanel"`, with its `id` and `aria-labelledby` from `tabIds`.
 */
export function Tabs<T extends string>({ label, idPrefix, items, value, onChange }: TabsProps<T>) {
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>): void {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const last = items.length - 1;
    const index = items.findIndex((item) => item.id === value);
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    let next: number;
    if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = last;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') next = (index + (event.key === forward ? 1 : last)) % items.length;
    else return;
    event.preventDefault();
    onChange(items[next]!.id);
    (event.currentTarget.children[next] as HTMLElement).focus();
  }

  return (
    <div role="tablist" aria-label={label} className="ui-tabs" onKeyDown={onKeyDown}>
      {items.map((item) => {
        const ids = tabIds(idPrefix, item.id);
        const selected = item.id === value;

        return (
          <button key={item.id} type="button" role="tab" id={ids.tab} aria-controls={selected ? ids.panel : undefined}
            aria-selected={selected} tabIndex={selected ? 0 : -1} className="ui-tab" onClick={() => onChange(item.id)}>
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
