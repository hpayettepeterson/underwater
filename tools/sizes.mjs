import { readFile, stat, writeFile } from 'node:fs/promises';

const page = new URL('../index.html', import.meta.url);
const html = await readFile(page, 'utf8');
const slot = /(data-file="(downloads\/[\w.-]+)">)[^<]*/g;
const sizes = new Map();

function format(bytes) {
  if (!bytes) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let unit = 0;
  while (bytes >= 1000 && unit < units.length - 1) {
    bytes /= 1000;
    unit++;
  }
  return Number(bytes.toFixed(1)) + ' ' + units[unit];
}

// Read the actual link targets so a renamed download can't keep an old size.
const downloads = /<a\b[^>]*href="(downloads\/[\w.-]+)"[^>]*>([\s\S]*?)<\/a>/g;
for (const [, file, label] of html.matchAll(downloads)) {
  if (!label.includes(`data-file="${file}"`)) {
    throw new Error(`Missing or mismatched size label for ${file}`);
  }
  try {
    sizes.set(file, format((await stat(new URL(file, page))).size));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    sizes.set(file, '');
  }
  console.log(file, sizes.get(file) || '(missing or empty)');
}
const updated = html.replace(slot, (_, tag, file) => tag + (sizes.get(file) ?? ''));
if (updated !== html) await writeFile(page, updated);
