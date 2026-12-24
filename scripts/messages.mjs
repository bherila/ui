// Writes the words in scripts/messages.json for both halves of the package:
// resources/lang/{locale}/ui.php for Blade and react/messages.ts for React.
// Locales are named as Laravel names them, such as zh_Hant, and listed in
// BWH\Ui\Localization::LANGUAGES and react/match-locale.ts too. Every one needs
// every message, and "waiting" has to read right after any number.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const catalog = JSON.parse(readFileSync(path.join(root, 'scripts/messages.json'), 'utf8'));

const flat = (messages, prefix = '') => Object.entries(messages).flatMap(([key, value]) => (
  typeof value === 'string' ? [[prefix + key, value]] : flat(value, `${prefix}${key}.`)
));
const keys = flat(catalog.en).map(([key]) => key).join();

const php = (messages, indent = '    ') => Object.entries(messages).map(([key, value]) => (
  typeof value === 'string'
    ? `${indent}'${key}' => '${value.replace(/[\\']/g, '\\$&')}',\n`
    : `${indent}'${key}' => [\n${php(value, `${indent}    `)}${indent}],\n`
)).join('');

rmSync(path.join(root, 'resources/lang'), { recursive: true, force: true });
for (const [locale, messages] of Object.entries(catalog)) {
  const found = flat(messages);
  if (found.map(([key]) => key).join() !== keys || found.some(([, value]) => !value.trim())) {
    throw new Error(`"${locale}" does not have the same messages as "en", in the same order`);
  }
  mkdirSync(path.join(root, 'resources/lang', locale), { recursive: true });
  writeFileSync(path.join(root, 'resources/lang', locale, 'ui.php'), `<?php\n\n// Written by scripts/messages.mjs. Do not edit.\nreturn [\n${php(messages)}];\n`);
}
writeFileSync(path.join(root, 'react/messages.ts'), `// Written by scripts/messages.mjs. Do not edit.\nexport const messages = ${JSON.stringify(catalog, null, 2)} as const;\n`);
