import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const requiredFiles = [
  'src/index.css',
  'src/components/_shared/DesignSystem.css',
  'src/components/_shared/Button.jsx',
  'src/components/_shared/Badge.jsx',
  'src/components/_shared/Input.jsx',
  'docs/DESIGN_SYSTEM.md',
];

for (const file of requiredFiles) {
  assert.doesNotThrow(() => readFileSync(join(root, file), 'utf8'), `Missing ${file}`);
}

const tokens = readFileSync(join(root, 'src/index.css'), 'utf8');
for (const token of [
  '--ds-brand-navy',
  '--ds-brand-blue-bright',
  '--ds-brand-green',
  '--ds-font-display',
  '--ds-font-heading',
  '--ds-font-body',
  '--ds-space-1',
  '--ds-radius-md',
  '--ds-shadow-card',
  '--ds-info',
  '--ds-warning-soft',
  '--ds-danger-soft',
  '--ds-text-hero',
  '--ds-control-md',
  '--ds-avatar-md',
  '--ds-z-modal',
  '--ds-duration-normal',
]) {
  assert.ok(tokens.includes(token), `Missing design token ${token}`);
}

const primitives = readFileSync(join(root, 'src/components/_shared/DesignSystem.css'), 'utf8');
assert.ok(primitives.includes('.ds-skip-link'), 'Missing skip-link primitive');
assert.ok(primitives.includes('prefers-reduced-motion'), 'Missing reduced-motion rules');
assert.ok(primitives.includes('.ds-button:focus-visible'), 'Missing focus-visible button styles');

const app = readFileSync(join(root, 'src/App.jsx'), 'utf8');
assert.ok(app.includes('id="main-content"'), 'Main content skip target is missing');

console.log('Design-system structure checks passed.');
