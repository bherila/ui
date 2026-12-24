import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { PageHeader, RowLink, Shell, type NavMenuProps } from '../react';
import fixture from './fixtures/components.json';
import { normalized } from './normalized';

/** tests/Feature/ParityTest.php renders the Blade components against the same snapshots. */
describe('React components render the shared markup', () => {
  it.each([
    ['shell', <Shell {...fixture.nav as NavMenuProps}><p>Page</p></Shell>],
    ['page-header', <PageHeader {...fixture.header} actions={<a href="/admin">Refresh</a>} />],
    ['row-link', <RowLink {...fixture.row as Parameters<typeof RowLink>[0]} />],
  ])('%s', async (name, element) => {
    const page = document.createElement('div');
    page.innerHTML = renderToStaticMarkup(element);
    await expect(normalized(page)).toMatchFileSnapshot(`fixtures/${name}.txt`);
  });
});
