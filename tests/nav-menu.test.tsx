import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Count, NavMenu } from '../react';
import { installNavigation, revealCurrentPage } from '../react/nav-menu';

afterEach(cleanup);

function openMenu(): HTMLDetailsElement {
  const { container } = render(
    <>
      <NavMenu label="Admin" menuLabel="Admin menu" sections={[{ items: [{ label: 'Users', href: '/admin/users', active: true }] }]} />
      <button type="button">Outside</button>
    </>,
  );
  const menu = container.querySelector('details')!;
  menu.open = true;
  return menu;
}

describe('the phone menu', () => {
  it('closes on Escape and gives focus back to its button', () => {
    const menu = openMenu();
    menu.querySelector('a')!.focus();
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(menu.open).toBe(false);
    expect(document.activeElement).toBe(menu.querySelector('summary'));
  });

  it('closes on a tap outside, not on one inside', () => {
    const menu = openMenu();
    fireEvent.pointerDown(menu.querySelector('a')!);
    expect(menu.open).toBe(true);
    fireEvent.pointerDown(screen.getByText('Outside'));
    expect(menu.open).toBe(false);
  });

  it('is installed on menus that Blade rendered, until removed', () => {
    document.body.innerHTML = '<details data-ui-nav-menu open><summary>Menu</summary></details>';
    const menu = document.querySelector('details')!;
    const remove = installNavigation();
    fireEvent.pointerDown(document.body);
    expect(menu.open).toBe(false);

    remove();
    menu.open = true;
    fireEvent.pointerDown(document.body);
    expect(menu.open).toBe(true);
  });
});

it('shows no count for zero or an unknown number', () => {
  const { container } = render(<><Count value={0} /><Count value={null} /><Count value={undefined} /></>);
  expect(container.innerHTML).toBe('');
});

describe('a sidebar taller than the window', () => {
  const box = (top: number, height: number) => ({ top, height, bottom: top + height }) as DOMRect;

  function sidebar(linkTop: number): HTMLElement {
    document.body.innerHTML = '<aside class="ui-sidebar"><div class="ui-sidebar-scroll"><a aria-current="page">Page</a></div></aside>';
    const scroller = document.querySelector<HTMLElement>('.ui-sidebar-scroll')!;
    scroller.getBoundingClientRect = () => box(50, 500);
    scroller.querySelector('a')!.getBoundingClientRect = () => box(linkTop, 34);
    return scroller;
  }

  it('scrolls to the current page only when it is out of view', () => {
    const below = sidebar(700);
    revealCurrentPage(document.querySelector('.ui-sidebar')!);
    expect(below.scrollTop).toBe(700 - 50 - (500 - 34) / 2);

    const shown = sidebar(100);
    revealCurrentPage(document.querySelector('.ui-sidebar')!);
    expect(shown.scrollTop).toBe(0);
  });
});
