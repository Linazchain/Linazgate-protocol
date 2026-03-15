/**
 * Copies SVG icons from cryptocurrency-icons to /public/crypto-icons
 * Run once: node scripts/copy-crypto-icons.mjs
 */
import { existsSync, mkdirSync, readdirSync, copyFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname  = dirname(fileURLToPath(import.meta.url));
const srcDir     = join(__dirname, '../node_modules/cryptocurrency-icons/svg/color');
const destDir    = join(__dirname, '../public/crypto-icons');

if (!existsSync(destDir)) mkdirSync(destDir, { recursive: true });

const files = readdirSync(srcDir).filter(f => f.endsWith('.svg'));
files.forEach(f => copyFileSync(join(srcDir, f), join(destDir, f)));
console.log(`Copied ${files.length} crypto icons → public/crypto-icons/`);
