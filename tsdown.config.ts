import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: { index: 'react/index.ts', 'nav-menu': 'react/nav-menu.ts' },
  format: ['esm', 'cjs'],
  dts: true,
  platform: 'neutral',
  target: 'es2022',
});
