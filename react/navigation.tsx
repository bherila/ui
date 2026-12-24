import { type ReactNode, useEffect, useRef } from 'react';

import { Count, type CountLabel } from './display';
import { Icon, type IconName } from './icon';
import { text, useLocale } from './locale';
import { installNavMenu, revealCurrentPage } from './nav-menu';

/** The same shape as the arrays the Blade components take. */
export interface NavItem {
  label: string;
  /** Rendered as is: check a URL that did not come from the application's own code. */
  href: string;
  /** Marks the link with data-nav, for scripts and tests. */
  id?: string;
  icon?: IconName;
  active?: boolean;
  count?: number | null;
}

export interface NavSection {
  /** Left out for links that stand above the named groups. */
  label?: string | null;
  items: NavItem[];
}

export interface NavProps {
  /** Names the landmark, such as "Admin". */
  label: string;
  sections: NavSection[];
  /** Read out after each count. */
  countLabel?: CountLabel;
  /** Anything that comes before the links. */
  before?: ReactNode;
}

export function Nav({ label, sections, countLabel, before }: NavProps) {
  return (
    <nav aria-label={label} className="ui-nav">
      {before}
      {sections.filter((section) => section.items.length > 0).map((section, index) => (
        <div key={section.label ?? index}>
          {section.label ? <p className="ui-nav-heading">{section.label}</p> : null}
          <ul role="list" aria-label={section.label || undefined} className="ui-nav-list">
            {section.items.map((item) => (
              <li key={item.id ?? item.href}>
                <a href={item.href} data-nav={item.id} aria-current={item.active ? 'page' : undefined} className="ui-nav-link">
                  {item.icon ? <Icon name={item.icon} /> : null}
                  <span className="ui-nav-label">{item.label}</span>
                  <Count value={item.count} label={countLabel} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** From 64rem wide. It scrolls by itself when it is taller than the window. */
export function Sidebar(props: NavProps) {
  const sidebar = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sidebar.current) revealCurrentPage(sidebar.current); }, []);

  return (
    <div ref={sidebar} className="ui-sidebar">
      <div className="ui-sidebar-scroll"><Nav {...props} /></div>
    </div>
  );
}

export interface NavMenuProps extends NavProps {
  /** On the bar that opens the links, such as "Admin menu". "Menu", in the page's language, if left out. */
  menuLabel?: string;
}

/** Below 64rem: a bar with the current page's name, which opens the same links. */
export function NavMenu({ menuLabel, ...nav }: NavMenuProps) {
  const locale = useLocale();
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => (menu.current ? installNavMenu(menu.current) : undefined), []);
  const current = nav.sections.flatMap((section) => section.items).find((item) => item.active)?.label ?? nav.label;

  return (
    <details ref={menu} data-ui-nav-menu="" className="ui-nav-menu">
      <summary>
        <span className="ui-nav-menu-current">{current}</span>
        <span className="ui-nav-menu-button">{menuLabel ?? text('menu', locale)}<Icon name="chevron-down" /></span>
      </summary>
      <div className="ui-nav-menu-panel"><Nav {...nav} /></div>
    </details>
  );
}

/** What the skip link points at: the content of a Shell, unless a page has its own. */
export const CONTENT_ID = 'ui-content';

interface SkipLinkProps {
  href?: string;
  children?: ReactNode;
}

/** The first thing in the body: takes a keyboard past the bars and the sidebar. It shows when it has focus. */
export function SkipLink({ href = `#${CONTENT_ID}`, children }: SkipLinkProps) {
  const locale = useLocale();

  return <a href={href} className="ui-skip-link">{children ?? text('skip', locale)}</a>;
}

interface ShellProps extends NavMenuProps {
  children: ReactNode;
}

/** A page with the sidebar, or the menu bar where there is no room for one. */
export function Shell({ children, ...nav }: ShellProps) {
  const { menuLabel: _menuLabel, ...sidebar } = nav;

  return (
    <div className="ui-shell">
      <NavMenu {...nav} />
      <Sidebar {...sidebar} />
      <div id={CONTENT_ID} tabIndex={-1} className="ui-shell-content">{children}</div>
    </div>
  );
}
