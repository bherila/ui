# bwh-ui

Shared React UI primitives for BWH Laravel/Vite applications.

This package is intentionally project-neutral. Auth-specific flows live in
`bwh-auth`; this package owns reusable controls, theme helpers, and styling
utilities that should work in any app.

## Package

```sh
npm install bwh-ui
```

## Exports

- `Button`
- `Input`
- `Label`
- `Card`
- `Alert`
- `ThemeProvider`
- `ThemeToggle`
- `cn`

## Peer Dependencies

Apps provide React, Tailwind-compatible CSS variables, and icon dependencies.

## Styling

`bwh-ui` does not publish an application stylesheet. Components use Tailwind
classes and semantic CSS variables such as `--background`, `--foreground`,
`--primary`, `--border`, and `--ring`.

Consuming apps should define those tokens in their own app stylesheet, usually
`resources/css/app.css`, and ensure Tailwind scans the installed package. With
Tailwind CSS v4, add a source directive similar to:

```css
@source "../../node_modules/bwh-ui/dist";
```

During local development, point the source directive at the linked package
source or built output.
