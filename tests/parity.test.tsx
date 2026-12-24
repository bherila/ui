import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { accentLabel, ACCENTS, Count, LocaleProvider, type NavMenuProps, NavMenu, PageHeader, RowLink, Rows, Shell, SkipLink } from '../react';
import fixture from './fixtures/components.json';
import { messages } from '../react/messages';
import { normalized } from './normalized';

/** tests/Feature/ParityTest.php renders the Blade components against the same snapshots. */
describe('React components render the shared markup', () => {
  it.each([
    ['shell', <Shell {...fixture.nav as NavMenuProps}><p>Page</p></Shell>],
    ['page-header', <PageHeader {...fixture.header} actions={<a href="/admin">Refresh</a>} />],
    ['row-link', <RowLink {...fixture.row as Parameters<typeof RowLink>[0]} />],
    ['rows', <Rows label="Waiting"><RowLink href="/" label="Home" /></Rows>],
    ['locales', Object.keys(messages).map((locale) => (
      <LocaleProvider key={locale} locale={locale}>
        <section lang={locale.replace('_', '-')}>
          <SkipLink />
          <NavMenu label="Admin" sections={[]} />
          <Count value={1234} />
          <Count value={1234567} />
          {ACCENTS.map(({ value }) => <i key={value}>{accentLabel(value, locale)}</i>)}
        </section>
      </LocaleProvider>
    ))],
  ])('%s', async (name, element) => {
    const page = document.createElement('div');
    page.innerHTML = renderToStaticMarkup(element);
    await expect(normalized(page)).toMatchFileSnapshot(`fixtures/${name}.txt`);
  });
});
