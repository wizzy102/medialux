// Fails if package.json depends on a UI kit or component library (plan, Section 3 and Phase 1).
// UI kits are the biggest "AI-made site" tell; every component here is built from our own tokens.
import { readFileSync } from 'node:fs';

const banned = [
  /^@shadcn\//,
  /^shadcn/,
  /^daisyui$/,
  /^flowbite/,
  /^@radix-ui\//,
  /^@headlessui\//,
  /^@mui\//,
  /^@chakra-ui\//,
  /^bootstrap$/,
  /^react-bootstrap$/,
  /^@mantine\//,
  /^antd$/,
  /^preline$/,
  /^@tailwindui\//,
  /^tailwindcss-animate$/,
  /^lucide/,
  /^@heroicons\//,
  /^react$/, // plan: no React
];

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies });
const found = deps.filter((d) => banned.some((re) => re.test(d)));

if (found.length) {
  console.error(`UI kit or banned dependency found: ${found.join(', ')}`);
  process.exit(1);
}
console.log(`No UI kit dependencies (${deps.length} packages checked).`);
