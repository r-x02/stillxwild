// Downloads every photo, makes small WebP copies in site/images and updates site/photos.js.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import sharp from 'sharp';

const window = {};
eval(await readFile('site/photos.js', 'utf8'));
await mkdir('site/images/thumbs', { recursive: true });
await mkdir('site/images/full', { recursive: true });
const exists = (p) => access(p).then(() => true, () => false);
let failed = 0;

for (const [i, p] of window.PHOTOS.entries()) {
  if (!p.f.startsWith('http') && !p.f.startsWith('data:')) continue; // already done
  const id = p.f.startsWith('http') ? new URL(p.f).pathname.split('/')[1] : 'img' + i;
  const s = `images/thumbs/${id}.webp`, f = `images/full/${id}.webp`;
  try {
    if (!(await exists('site/' + s)) || !(await exists('site/' + f))) {
      const res = await fetch(p.f, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const input = Buffer.from(await res.arrayBuffer());
      const save = (size, quality, file) =>
        sharp(input).rotate().resize(size, size, { fit: 'inside', withoutEnlargement: true }).webp({ quality }).toFile('site/' + file);
      await save(600, 72, s);
      await save(1600, 80, f);
    }
    Object.assign(p, { s, f });
    console.log(`${i + 1}/${window.PHOTOS.length} done`);
  } catch (e) {
    failed++;
    console.log(`${i + 1} failed: ${e.message}`);
  }
}
await writeFile('site/photos.js', '// s = wall image, f = full-screen image\nwindow.PHOTOS=[\n' + window.PHOTOS.map((p) => JSON.stringify(p)).join(',\n') + '\n];\n');
console.log(failed ? `${failed} failed; they still load from ImgBB. Run again to retry.` : 'All photos optimised.');
