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

/** Every menu that Blade rendered on the page. */
export function installNavMenus(root: ParentNode = document): () => void {
  const removers = Array.from(root.querySelectorAll<HTMLDetailsElement>('details[data-ui-nav-menu]'), installNavMenu);

  return () => removers.forEach((remove) => remove());
}
