import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { accentLabel, ACCENTS, Count, LANGUAGES, LocaleProvider, type NavMenuProps, NavMenu, PageHeader, Panel, PickList, PickRow, Pill, RowLink, Rows, SearchField, Shell, SkipLink } from '../react';
import fixture from './fixtures/components.json';
import { normalized } from './normalized';

/** tests/Feature/ParityTest.php renders the Blade components against the same snapshots. */
describe('React components render the shared markup', () => {
  it.each([
    ['shell', <Shell {...fixture.nav as NavMenuProps}><p>Page</p></Shell>],
    ['page-header', <PageHeader {...fixture.header} actions={<a href="/admin">Refresh</a>} />],
    ['row-link', <RowLink {...fixture.row as Parameters<typeof RowLink>[0]} />],
    ['rows', <Rows label="Waiting"><RowLink href="/" label="Home" /></Rows>],
    ['choosing', (
      <Panel compact>
        <SearchField label="Search people" placeholder="Name or email" name="q" defaultValue="Alex" />
        <SearchField label="Search groups" />
        <PickList label="People">
          <PickRow href="/people/1" selected id="person-1">Alex <Pill tone="ok">Active</Pill></PickRow>
          <PickRow href="/people/2">Blair <Pill>Admin</Pill></PickRow>
          <PickRow selected>Casey</PickRow>
          <PickRow disabled>Drew</PickRow>
        </PickList>
      </Panel>
    )],
    ['panel', <Panel className="details">Details</Panel>],
    ['locales', LANGUAGES.map(({ locale, name }) => (
      <LocaleProvider key={locale} locale={locale}>
        <section lang={locale}>
          <SkipLink />
          <NavMenu label="Admin" sections={[]} />
          <Count value={1234} />
          <Count value={1234567} />
          {ACCENTS.map(({ value }) => <i key={value}>{accentLabel(value, locale)}</i>)}
          <b>{name}</b>
        </section>
      </LocaleProvider>
    ))],
  ])('%s', async (name, element) => {
    const page = document.createElement('div');
    page.innerHTML = renderToStaticMarkup(element);
    await expect(normalized(page)).toMatchFileSnapshot(`fixtures/${name}.txt`);
  });
});
