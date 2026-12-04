import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const iconsDir = join(root, 'public', 'icons');
const sizes = [16, 32, 48, 128];

for (const size of sizes) {
  const path = join(iconsDir, `icon-${size}.png`);
  if (!existsSync(path)) throw new Error(`Missing branded extension icon: ${path}`);
  const png = readFileSync(path);
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== size || height !== size) {
    throw new Error(`Expected icon-${size}.png to be ${size}x${size}; found ${width}x${height}`);
  }
}

console.log('Verified branded LeetGitSync icons in public/icons/.');
