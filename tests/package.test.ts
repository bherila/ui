import { readdirSync, readFileSync } from 'node:fs';

import { expect, test } from 'vitest';

import manifest from '../package.json';

// Outside the application's folder, as in pnpm's shared store, a package finds only what it declares.
test('declares each package it imports, and that package\'s types', () => {
  const imported = new Set<string>();
  for (const file of readdirSync('react').filter((name) => /\.tsx?$/.test(name))) {
    for (const [, name] of readFileSync(`react/${file}`, 'utf8').matchAll(/from '([^./][^']*)'/g)) {
      imported.add(name!.split('/').slice(0, name!.startsWith('@') ? 2 : 1).join('/'));
    }
  }
  const types = [...imported].map((name) => `@types/${name}`).filter((name) => name in manifest.devDependencies);

  expect(imported).toContain('react');
  expect(Object.keys(manifest.peerDependencies)).toEqual(expect.arrayContaining([...imported, ...types]));
});
