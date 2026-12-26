// Regenerate after adding or replacing watch photography:
// node scripts/build-seo.mjs --previews (requires sharp 0.34).
// A normal site build uses checked-in previews or falls back to the original.
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';


export async function buildPreviews(watches, output, generate) {
  const sharp = generate && createRequire(import.meta.url)('sharp');
  const assets = new URL('../assets/', import.meta.url);
  if (generate) await mkdir(new URL('previews/', assets), { recursive: true });
  for (const watch of watches) {
    const photos = watch.thumbnail ? [watch.thumbnail, ...watch.photos] : watch.photos;
    for (const [index, [file]] of photos.entries()) {
      if (file.startsWith('https:')) continue;
      const source = new URL(file, assets);
      const bytes = await readFile(source);
      const height = index === 0 ? 720 : 216;
      if (bytes.length < (index === 0 ? 40000 : 14000)) continue;
      const hash = createHash('sha256').update(bytes).digest('hex').slice(0, 12);
      const path = 'previews/' + hash + '-' + height + '.webp';
      const target = new URL(path, assets);
      let preview = await readFile(target).catch(error => {
        if (error.code !== 'ENOENT') throw error;
      });
      if (!preview && generate) {
        const encoded = await sharp(bytes).autoOrient()
          .resize({ height, withoutEnlargement: true })
          .webp({ quality: index === 0 ? 86 : 80 }).toBuffer();
        if (encoded.length >= bytes.length * .9) continue;
        await writeFile(target, encoded);
        preview = encoded;
      }
      if (preview) output.set(file, '/assets/' + path);
    }
  }
}
