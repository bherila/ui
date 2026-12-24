// Draws the icons below from lucide-react for both halves of the package:
// resources/icons.json for Blade and react/icon-paths.ts for React.
// To add one, add its lucide name here and run `pnpm icons`.
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

const NAMES = [
  'app-window', 'arrow-left', 'bell', 'book-open', 'calendar-check', 'calendar-days', 'calendar-plus',
  'chart-column', 'chevron-down', 'chevron-right', 'circle-check', 'circle-user', 'copy', 'eye-off',
  'file-text', 'flag', 'heart', 'image', 'images', 'inbox', 'key-round', 'layout-grid', 'log-out', 'mail',
  'map-pin', 'menu', 'message-square-text', 'palette', 'plug', 'refresh-cw', 'rotate-ccw-clock', 'scroll-text',
  'search', 'share-2', 'ticket', 'toggle-right', 'trash', 'user-check', 'users', 'users-round', 'x',
];

const root = path.resolve(import.meta.dirname, '..');
const lucide = path.dirname(createRequire(import.meta.url).resolve('lucide-react/package.json'));

/** Every lucide shape as one path of its own, so a relative move never continues another shape. */
function toPath([tag, attributes]) {
  const n = Object.fromEntries(Object.entries(attributes).map(([key, value]) => [key, Number(value)]));
  switch (tag) {
    case 'path':
      return attributes.d;
    case 'line':
      return `M${n.x1} ${n.y1}L${n.x2} ${n.y2}`;
    case 'polyline':
      return `M${attributes.points.trim()}`;
    case 'polygon':
      return `M${attributes.points.trim()}z`;
    case 'circle':
      return `M${n.cx - n.r} ${n.cy}a${n.r} ${n.r} 0 1 0 ${2 * n.r} 0a${n.r} ${n.r} 0 1 0 ${-2 * n.r} 0`;
    case 'rect': {
      const r = n.rx || n.ry || 0;
      const w = n.width - 2 * r;
      const h = n.height - 2 * r;
      const corner = (x, y) => (r ? `a${r} ${r} 0 0 1 ${x} ${y}` : '');
      return `M${n.x + r} ${n.y}h${w}${corner(r, r)}v${h}${corner(-r, r)}h${-w}${corner(-r, -r)}v${-h}${corner(r, -r)}z`;
    }
    default:
      throw new Error(`Unsupported lucide shape <${tag}>`);
  }
}

const icons = {};
for (const name of NAMES) {
  const source = readFileSync(path.join(lucide, 'dist/esm/icons', `${name}.mjs`), 'utf8');
  const data = /__iconData = (\{[\s\S]*?\n\});/.exec(source);
  // lucide keeps old names as re-exports without data of their own.
  if (!data) throw new Error(`"${name}" is an alias in lucide; use the name it points to`);
  icons[name] = new Function(`return (${data[1]})`)().node.map(toPath);
}

const json = JSON.stringify(icons, null, 2);
writeFileSync(path.join(root, 'resources/icons.json'), `${json}\n`);
writeFileSync(path.join(root, 'react/icon-paths.ts'), `// Written by scripts/icons.mjs. Do not edit.\nexport const icons = ${json} as const;\n`);
