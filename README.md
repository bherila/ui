# BWH UI

The look shared by the BWH applications: site accents, a sidebar with a phone menu, page headers,
lists to choose from, tabs, counts and icons. Everything comes as Blade components and as React components, with the same
markup and the same stylesheet, so a page can use either.

This repository holds three packages. The first two are always released with the same version:

- **`bherila/ui`** (Composer): the Blade components.
- **`bwh-ui`** (pnpm): the stylesheet and the React components.
- **[`bwh-auth`](https://github.com/bherila/ui/tree/main/packages/auth)** (npm): sign-in, passkeys, API tokens and other account pages in
  React. It has its own version and stays headless: it does not depend on the other two, and an
  application gives it its own buttons and fields.

Applications keep their own buttons, dialogs and form controls, other than the search field. The rest
of this page is about `bherila/ui` and `bwh-ui`.

## Install

```sh
composer require bherila/ui
pnpm add https://github.com/bherila/ui/releases/download/vX.Y.Z/bwh-ui-X.Y.Z.tgz
```

Import the stylesheet after Tailwind. The second import is optional and adds the colors as
utilities, such as `text-ui-title` and `bg-ui-tint`.

```css
@import 'tailwindcss';
@import 'bwh-ui/ui.css';
@import 'bwh-ui/tailwind.css';
```

The styles are plain CSS in Tailwind's `base` and `components` layers, so your utilities win. Dark
colors apply under a `dark` class. Nothing uses inline styles or a script, so a strict content
security policy needs no exception.

## Web app installation

`bwh-ui/pwa` lets the page offer installation with its own buttons and text. Start listening once
before rendering so the page can capture a browser offer even before the button mounts.

```tsx
import { useSyncExternalStore } from 'react';
import { installOffer, watchInstall } from 'bwh-ui/pwa';

const stop = watchInstall(); // Call stop() when the app shuts down.

function Install() {
  const offer = useSyncExternalStore(installOffer.subscribe, installOffer.get);
  if (offer.kind === 'button') return <button type="button" onClick={offer.install}>Install</button>;
  if (offer.kind === 'help') return <a href="/install">How to install</a>;
  return null;
}
```

Only a click opens the browser prompt. Each offer works once. While the dialog is open the state
is `pending`. Acceptance or an `appinstalled` event sets `installed`, which also covers a standalone
window. Dismissal or an error restores `help` until a new offer arrives. `isInstalled()` checks
the current window's standalone mode. `isAppleMobile()` helps choose instructions for iPhones
and iPads. The application supplies the manifest, service worker and any dismissal preferences.

## Accents

Ocean (the default), Cobalt, Forest, Jade, Olive, Amber, Rust, Plum, Orchid, Rose and Mono. Set one
on the page:

```blade
<html data-accent="{{ \BWH\Ui\Accent::fromOrDefault($stored)->value }}">
```

An accent colors the bars, the sidebar, headings, icon tiles and counts. The page background stays
the application's own. `data-accent` also works on any element inside the page, so a color picker
can show `<span class="ui-swatch" data-accent="forest"></span>`. The list for a picker is
`Accent::cases()` in PHP and `ACCENTS` in React.

`.ui-bar` gives a site's own top bar the accent's tint, and `.ui-heading` colors a section heading.

Each accent also has two fills, for something that has to stand out from the page, such as a
calendar day, a bar or a badge. Always use the text color that belongs to the fill:

| Fill | Text on it | |
| --- | --- | --- |
| `--ui-solid` | `--ui-solid-fg` | The main fill, also for a dot or an outline |
| `--ui-solid-alt` | `--ui-solid-alt-fg` | A second fill of the same color, for a second kind of the same thing |

With `bwh-ui/tailwind.css` they are utilities too, such as `bg-ui-solid text-ui-solid-fg`.

To give things on one page a color each, choose from Ocean, Cobalt, Forest, Olive, Plum and Orchid.
Their `--ui-solid` fills can be told apart in light and dark, also with red-green color blindness.
Headings, tints and second fills of two accents can still look alike, so always name the thing in
words too. A popover or a dialog that is rendered at the end of the page is outside the element with
the accent, so it needs its own `data-accent`.

## Components

| Blade | React | |
| --- | --- | --- |
| `<x-ui::shell>` | `<Shell>` | A page with the sidebar, or the menu bar below 64rem |
| `<x-ui::sidebar>` | `<Sidebar>` | The sidebar alone, from 64rem |
| `<x-ui::nav-menu>` | `<NavMenu>` | The bar with the page's name that opens the links, below 64rem |
| `<x-ui::nav>` | `<Nav>` | The links alone |
| `<x-ui::page-header>` | `<PageHeader>` | The page's `h1`, a description and actions |
| `<x-ui::rows>` | `<Rows>` | A list of links, such as a work queue |
| `<x-ui::row-link>` | `<RowLink>` | One link of that list |
| `<x-ui::panel>` | `<Panel>` | An outlined box; `compact` is for a list to choose from |
| `<x-ui::search-field>` | `<SearchField>` | A search field with its icon; `label` says what it searches |
| `<x-ui::pick-list>` | `<PickList>` | A list to choose one thing from |
| `<x-ui::pick-row>` | `<PickRow>` | One choice: a link with `href`, otherwise a button; `selected` marks the current one |
| `<x-ui::pill>` | `<Pill>` | A short state; `tone` is `neutral`, `accent`, `ok`, `warn` or `alert` |
| | `<Tabs>` | A row of tabs, with arrow keys; `tabIds` has the ids for the panels |
| `<x-ui::count>` | `<Count>` | A number that is waiting for someone; nothing for 0 or null |
| `<x-ui::icon-tile>` | `<IconTile>` | An icon on a tint; `tone` is `accent`, `alert` or `ok` |
| `<x-ui::icon>` | `<Icon>` | An outline from `resources/icons.json` |
| `<x-ui::skip-link>` | `<SkipLink>` | Takes a keyboard past the bars and the sidebar |

A list beside the details of what is chosen in it:

```tsx
<Panel compact>
  <SearchField label="Search people" value={search} onChange={(event) => setSearch(event.target.value)} />
  <PickList label="People">
    {people.map((person) => (
      <PickRow key={person.id} selected={person.id === chosen} onClick={() => setChosen(person.id)}>
        <span className="ui-row-text">{person.name}</span>
        <Pill tone="ok">Active</Pill>
      </PickRow>
    ))}
  </PickList>
</Panel>
```

These parts only draw: searching, loading and what a choice does stay in the application.

Something else to choose, such as an `option`, a table row or a checkbox's label, gets the same
colors from the `ui-pick` class. It follows `aria-current` and `aria-selected`. Muted text is too
faint on some accents, so in a chosen row `--ui-fg-muted` is the text color. An application with a
muted color of its own points it there, as in `.ui-pick { --color-muted-foreground: var(--ui-fg-muted) }`.

`ui-tabs` and `ui-tab` also draw a `<nav>` of links as tabs, with `aria-current="page"` on one.
`--ui-card` is the background of a panel, white or `#171717`; set it to match an application's own cards.

Navigation takes the same data in both:

```blade
<x-ui::shell label="Admin" menu-label="Admin menu" count-label="waiting for review" :sections="[
    ['items' => [['label' => 'Work queue', 'href' => '/admin', 'icon' => 'inbox', 'count' => 15]]],
    ['label' => 'People', 'items' => [['label' => 'Users', 'href' => '/admin/users', 'icon' => 'users', 'active' => true]]],
]">
    …the page…
</x-ui::shell>
```

An item's `id` becomes `data-nav`, for scripts and tests. `before` puts something above the links,
as a slot in Blade and a prop in React.

The phone menu is a `<details>`, so it works without a script. On a Blade page, also load this once
to close it on Escape or a tap outside, and to scroll a long sidebar to the current page. The React
components do it by themselves.

```ts
import { installNavigation } from 'bwh-ui/nav-menu';

installNavigation();
```

If something sticky stands above the sidebar, give its height: `--ui-shell-top: 3.5rem`. If it
scrolls away with the page instead, use `--ui-shell-above: 3.5rem`, so the end of a long sidebar
is reachable before the page is scrolled.
`--ui-sidebar-width` is 17rem.

## Languages

The few words of the components' own, such as "Menu" and "waiting", come in English (`en`), Spanish
(`es`), French (`fr`), and Simplified (`zh_Hans`) and Traditional (`zh_Hant`) Chinese. Counts are
written as the language writes numbers, which needs the `intl` extension in PHP. Everything else on
a page is the application's own, already translated.

Blade follows `app()->getLocale()` and React follows `<html lang>`, so the usual layout is enough:

```blade
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
```

For a right-to-left language, also set `dir="rtl"` there. `<LocaleProvider locale="fr">` sets
another locale for the React components inside it, such as when they render on a server.

A locale without words of its own takes the closest: `fr_CA` has French, `zh_TW` and `zh_HK` have
Traditional Chinese, `zh` and `zh_CN` have Simplified, and the rest have English. An application can
use the same rules for its own languages, with `Localization::match($locale, ['en', 'fr'])` in PHP
and `matchLocale(locale, ['en', 'fr'])` in React. `useLocale()` is the locale of the page.

Code outside React has `matchLocale`, `pageLocale()` and `LANGUAGES` in `bwh-ui/locale`, which loads no
components. `LANGUAGES` has each language's own name for a menu, as `Localization::LANGUAGES` does in PHP.

- `count-label` can change with the number: `:count-label="fn ($count) => trans_choice('admin.waiting', $count)"`,
  or `countLabel={(count) => …}` in React.
- An application can replace a word in `lang/vendor/ui/{locale}/ui.php`, or with a prop in React.
- An accent's name for a picker is `$accent->label()`, or `accentLabel(accent, useLocale())`.

## Accessibility

The components take care of landmarks, names, focus, contrast (4.5:1 in every accent), high
contrast modes and right-to-left layout. An application still has to:

- Put `<x-ui::skip-link />` first in the `<body>`. It leads to the shell's content; on a page
  without a shell, give it the `href` of an element with `tabindex="-1"`.
- Say in words what an icon, a tone or a swatch shows. Icons are hidden from screen readers, so an
  icon alone in a button needs an `aria-label` on the button.
- Give two navigations on one page different labels.

## Development

```sh
pnpm install && pnpm typecheck && pnpm test
composer update && composer lint && composer test
```

- `tests/fixtures/*.txt` is the markup both halves must render. The React tests write it
  (`pnpm test -u`) and the Blade tests compare against it, so change both together.
- `tests/accents.test.ts` checks every accent in light and dark: 4.5:1 contrast for text, 3:1 for the
  fills, and that the fills to use side by side can be told apart.
- To add an accent, add it to `css/accents.css`, `react/accents.ts`, `src/Accent.php` and
  `scripts/messages.json`, then run `pnpm messages` and `pnpm test -u`.
- To add a language or change a word, edit `scripts/messages.json` and run `pnpm messages`. A new
  language also goes in `Localization::LANGUAGES` and `react/match-locale.ts`.
- To add an icon, add its Lucide name to `scripts/icons.mjs` and run `pnpm icons`.

[RELEASING.md](RELEASING.md) covers releases. Icons are from Lucide ([NOTICE.md](NOTICE.md)).
