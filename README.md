# BWH UI

The look shared by the BWH applications: site accents, a sidebar with a phone menu, page headers,
counts and icons. Everything comes as Blade components and as React components, with the same
markup and the same stylesheet, so a page can use either.

This repository holds two packages, always released with the same version:

- **`bherila/ui`** (Composer): the Blade components.
- **`bwh-ui`** (pnpm): the stylesheet and the React components.

Applications keep their own buttons, dialogs and form controls. `bwh-auth` stays headless and does
not depend on this.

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

## Accents

Ocean (the default), Forest, Jade, Amber, Rust, Plum, Rose and Mono. Set one on the page:

```blade
<html data-accent="{{ \BWH\Ui\Accent::fromOrDefault($stored)->value }}">
```

An accent colors the bars, the sidebar, headings, icon tiles and counts. The page background stays
the application's own. `data-accent` also works on any element inside the page, so a color picker
can show `<span class="ui-swatch" data-accent="forest"></span>`. The list for a picker is
`Accent::cases()` in PHP and `ACCENTS` in React.

`.ui-bar` gives a site's own top bar the accent's tint, and `.ui-heading` colors a section heading.

## Components

| Blade | React | |
| --- | --- | --- |
| `<x-ui::shell>` | `<Shell>` | A page with the sidebar, or the menu bar below 64rem |
| `<x-ui::sidebar>` | `<Sidebar>` | The sidebar alone, from 64rem |
| `<x-ui::nav-menu>` | `<NavMenu>` | The bar with the page's name that opens the links, below 64rem |
| `<x-ui::nav>` | `<Nav>` | The links alone |
| `<x-ui::page-header>` | `<PageHeader>` | The page's `h1`, a description and actions |
| `<x-ui::row-link>` | `<RowLink>` | One link of a `<ul class="ui-rows">`, such as a work queue |
| `<x-ui::count>` | `<Count>` | A number that is waiting for someone; nothing for 0 or null |
| `<x-ui::icon-tile>` | `<IconTile>` | An icon on a tint; `tone` is `accent`, `alert` or `ok` |
| `<x-ui::icon>` | `<Icon>` | An outline from `resources/icons.json` |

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

## Development

```sh
pnpm install && pnpm typecheck && pnpm test
composer update && composer lint && composer test
```

- `tests/fixtures/*.txt` is the markup both halves must render. The React tests write it
  (`pnpm test -u`) and the Blade tests compare against it, so change both together.
- `tests/accents.test.ts` checks every accent's text for 4.5:1 contrast, in light and dark.
- To add an icon, add its Lucide name to `scripts/icons.mjs` and run `pnpm icons`.

[RELEASING.md](RELEASING.md) covers releases. Icons are from Lucide ([NOTICE.md](NOTICE.md)).
