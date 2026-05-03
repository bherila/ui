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
