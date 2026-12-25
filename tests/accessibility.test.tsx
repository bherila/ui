import { cleanup, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { afterEach, expect, it } from 'vitest';

import { type NavMenuProps, PageHeader, Panel, PickList, PickRow, Pill, RowLink, Rows, SearchField, Shell, SkipLink, tabIds, Tabs } from '../react';
import fixture from './fixtures/components.json';

afterEach(cleanup);

function page(): HTMLElement {
  return render(
    <>
      <SkipLink />
      <main>
        <Shell {...fixture.nav as NavMenuProps}>
          <PageHeader {...fixture.header} />
          <Rows label="Waiting"><RowLink {...fixture.row as Parameters<typeof RowLink>[0]} /></Rows>
          <Panel compact>
            <SearchField label="Search people" />
            <PickList label="People"><PickRow selected>Alex <Pill tone="ok">Active</Pill></PickRow></PickList>
          </Panel>
          <Tabs label="Alex" idPrefix="person" items={[{ id: 'access', label: 'Access' }, { id: 'profile', label: 'Profile' }]} value="access" onChange={() => undefined} />
          <div role="tabpanel" id={tabIds('person', 'access').panel} aria-labelledby={tabIds('person', 'access').tab}>Groups</div>
        </Shell>
      </main>
    </>,
  ).container;
}

/** Not contrast, which needs a browser: tests/accents.test.ts computes it. jsdom has no media queries, so both menus show. */
it('has no accessibility violations', async () => {
  document.documentElement.lang = 'en';
  document.title = 'Page';
  page();
  const { violations, passes } = await axe.run(document, { rules: { 'color-contrast': { enabled: false }, 'landmark-unique': { enabled: false } } });

  expect(violations.map(({ id, nodes }) => [id, nodes.map((node) => node.html)])).toEqual([]);
  expect(passes.length).toBeGreaterThan(10);
});

it('has a skip link to the content, which can take focus', () => {
  page();
  const target = document.querySelector<HTMLElement>(screen.getByText('Skip to main content').getAttribute('href')!)!;
  target.focus();

  expect(document.activeElement).toBe(target);
  expect(within(target).getByRole('heading', { level: 1 }).textContent).toBe('Work queue');
});

it('names each group of links', () => {
  const sidebar = page().querySelector<HTMLElement>('.ui-sidebar')!;
  expect(within(sidebar).getByRole('list', { name: 'Moderation & reports' })).toBeDefined();
});
