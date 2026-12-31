# Changelog

Notable changes per release of `bherila/ui` and `bwh-ui`, which always have the same version.
`bwh-auth` has [its own](packages/auth/CHANGELOG.md).

## v0.4.0 - 2026-12-31

New accents: Cobalt, Olive and Orchid. `ACCENTS` and `Accent::cases()` are now in the order of the
color wheel, so a picker shows the new ones between the others.

New colors in every accent: `--ui-solid` for a filled tile, bar or badge and `--ui-solid-alt` for a
second fill of the same color, with `--ui-solid-fg` and `--ui-solid-alt-fg` for the text on them.
All have a Tailwind utility. Ocean, Cobalt, Forest, Olive, Plum and Orchid can be told apart side by
side, also with red-green color blindness.

An application that switches over every accent needs a case for the new ones. The existing accents'
colors have not changed.

## v0.3.1 - 2026-12-28

`bwh-ui` declares `@types/react` as an optional peer. Without it, an application that keeps its
packages in pnpm's shared store lost the types of the components' props, which could fail its type
check. Nothing else changes.

## v0.3.0 - 2026-12-25

The optional `bwh-ui/pwa` module lets applications offer installation or show device instructions
using their own interface. It captures the browser's install prompt before rendering and shares
each offer across screens.

New, for a list beside the details of what is chosen in it: `Panel`, `SearchField`, `PickList`,
`PickRow` and `Pill`, in Blade and React, and `Tabs` with `tabIds` in React. The `ui-pick` class gives
anything else to choose the same colors. Chosen things take the site accent, with readable text in
every one.

New colors: `--ui-card` for a panel, and `--ui-warn` with `--ui-warn-tint`. All have a Tailwind utility.

## v0.2.1 - 2026-12-24

The components' own words come in English, Spanish, French, and Simplified and Traditional Chinese,
and counts are written as the language writes numbers. Blade follows the application's locale and
React follows `<html lang>`. An English page has the same words as before.

New: `Rows` for the list around `RowLink`, `SkipLink`, a count label that can be a function of the
number, and in React `LocaleProvider`, `useLocale`, `matchLocale` and `accentLabel`. PHP has
`BWH\Ui\Localization::match()`. Both have `LANGUAGES`, the names for a language menu, and
`bwh-ui/locale` has the parts that need no React.

Accessibility: each group of links in the navigation has a name, the current page and the counts
show in high contrast modes, the layout and the arrows turn around in right-to-left languages, and
a long page name wraps in the phone menu's bar instead of being cut off.

To upgrade:

- The sidebar's wrapper is a `<div class="ui-sidebar">`, no longer an `<aside>`.
- The shell's content has `id="ui-content"`. Put `<x-ui::skip-link />` first in the `<body>`.
- Replace `<ul class="ui-rows">` with `<x-ui::rows>` or `<Rows>`, or add `role="list"` to it.

## v0.2.0 - 2026-12-24

Do not use. It was tagged on v0.1.1's commit by mistake, so on Packagist it has the same code as
v0.1.1, and there is no `bwh-ui` for it.

## v0.1.1 - 2026-12-24

Adds the Jade accent, a bluer green than Forest. Nothing else changes.

## v0.1.0 - 2026-12-24

The first version: seven site accents, a sidebar with a phone menu, page headers, counts, icon
tiles, link rows and icons, as Blade components and as React components.
