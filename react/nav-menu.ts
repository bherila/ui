/**
 * Closes an open menu on Escape, a tap outside, or focus leaving it. The menu
 * is a <details>, so it opens, closes and links without this script.
 */
export function installNavMenu(menu: HTMLDetailsElement): () => void {
  const document = menu.ownerDocument;
  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key !== 'Escape' || event.defaultPrevented || !menu.open) return;
    const focused = menu.contains(document.activeElement);
    menu.open = false;
    if (focused) menu.querySelector('summary')?.focus();
  };
  const onLeave = (event: Event): void => {
    if (menu.open && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
  };

  document.addEventListener('keydown', onKeyDown);
  document.addEventListener('pointerdown', onLeave);
  document.addEventListener('focusin', onLeave);

  return () => {
    document.removeEventListener('keydown', onKeyDown);
    document.removeEventListener('pointerdown', onLeave);
    document.removeEventListener('focusin', onLeave);
  };
}

/** Scrolls a sidebar taller than the window, and only the sidebar, until its current page shows. */
export function revealCurrentPage(sidebar: Element): void {
  const scroller = sidebar.querySelector('.ui-sidebar-scroll');
  const current = scroller?.querySelector('[aria-current="page"]');
  if (!scroller || !current) return;
  const [view, link] = [scroller.getBoundingClientRect(), current.getBoundingClientRect()];
  if (link.top < view.top || link.bottom > view.bottom) {
    scroller.scrollTop += link.top - view.top - (view.height - link.height) / 2;
  }
}

/** Every sidebar and menu that Blade rendered on the page. */
export function installNavigation(root: ParentNode = document): () => void {
  root.querySelectorAll('.ui-sidebar').forEach(revealCurrentPage);
  const removers = Array.from(root.querySelectorAll<HTMLDetailsElement>('details[data-ui-nav-menu]'), installNavMenu);

  return () => removers.forEach((remove) => remove());
}
