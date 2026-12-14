import { readFile, writeFile, mkdir, rename, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(root, 'scripts/image-manifest.json'), 'utf8'));
const target = path.join(root, 'public/images');
await mkdir(target, { recursive: true });

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
function format(bytes) {
  if (bytes.length >= 24 && bytes.subarray(0, 8).equals(pngSignature) && bytes.toString('ascii', 12, 16) === 'IHDR') return 'PNG';
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return 'JPEG';
  if (bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP') return 'WebP';
  if (['GIF87a', 'GIF89a'].includes(bytes.toString('ascii', 0, 6))) return 'GIF';
  if (bytes.toString('ascii', 4, 8) === 'ftyp' && /avif|avis|heic|heix|mif1/.test(bytes.toString('ascii', 8, 40))) return 'AVIF/HEIF';
  const prefix = bytes.subarray(0, 512).toString('utf8').trimStart();
  if (/^(?:<!doctype|<html|<head|<body|<\?xml|<Error)/i.test(prefix)) return 'HTML/XML';
  if (/^[{[]/.test(prefix)) return 'JSON';
  return 'unknown';
}

let sharp;
async function toPng(bytes, type) {
  if (type === 'PNG') return bytes; // Preserve original PNG bytes exactly.
  if (!['JPEG', 'WebP', 'GIF', 'AVIF/HEIF'].includes(type)) throw new Error(`Not a supported raster image (${type})`);
  try { sharp ??= (await import('sharp')).default; }
  catch { throw new Error(`Received ${type}; run npm install sharp and retry to convert it into PNG`); }
  const image = sharp(bytes, { failOn: 'error', limitInputPixels: 100_000_000 });
  const metadata = await image.metadata();
  if ((metadata.pages ?? 1) > 1) throw new Error('Animated/multipage image: refusing to silently discard frames');
  return image.autoOrient().png().toBuffer();
}

async function download(url) {
  const res = await fetch(url, {
    redirect: 'follow',
    signal: AbortSignal.timeout(30000),
    headers: { Accept: 'image/png,image/webp,image/jpeg,image/avif,image/*;q=0.8,*/*;q=0.1' }
  });
  const mime = res.headers.get('content-type') ?? 'missing';
  const bytes = Buffer.from(await res.arrayBuffer());
  const type = format(bytes);
  const detail = `HTTP ${res.status}; Content-Type: ${mime}; ${bytes.length} bytes; detected: ${type}${res.redirected ? '; redirected' : ''}`;
  if (!res.ok || !['PNG', 'JPEG', 'WebP', 'GIF', 'AVIF/HEIF'].includes(type)) {
    const hint = type === 'HTML/XML' || type === 'JSON' || /text\/html|application\/json/i.test(mime)
      ? 'The host returned a page or API response, not a photograph. Open the original URL in a browser where you are signed in and recover the original image.'
      : 'The response is not an accessible supported image.';
    throw new Error(`${detail}. ${hint}`);
  }
  return { bytes, type, detail };
}

let failed = 0;
let converted = 0;
for (const item of manifest) {
  if (path.basename(item.file) !== item.file || !item.file.endsWith('.png')) throw new Error('Invalid manifest filename');
  const file = path.join(target, item.file);
  try {
    const existing = await readFile(file);
    const type = format(existing);
    if (type === 'PNG') { console.log('Already present:', item.file); continue; }
    if (['JPEG', 'WebP', 'GIF', 'AVIF/HEIF'].includes(type)) {
      const output = await toPng(existing, type);
      await writeFile(file + '.part', output);
      await rename(file + '.part', file);
      converted++;
      console.log(`Converted local ${type} to PNG:`, item.file);
      continue;
    }
  } catch (err) {
    if (err.code !== 'ENOENT') console.warn('Local file not usable:', item.file, err.message);
  }
  try {
    const { bytes, type, detail } = await download(item.url);
    const output = await toPng(bytes, type);
    await writeFile(file + '.part', output);
    await rename(file + '.part', file);
    if (type !== 'PNG') converted++;
    console.log(`Saved ${type === 'PNG' ? 'original PNG' : `${type} converted to PNG`}:`, item.file, `(${detail})`);
  } catch (err) {
    failed++;
    await rm(file + '.part', { force: true });
    console.error('Unavailable:', item.file, err.message, err.cause?.message ?? '');
  }
}
console.log(`\n${manifest.length - failed}/${manifest.length} images available locally; ${converted} converted from other image formats in this run.`);
if (failed) {
  console.error('Missing images must be recovered from the original media library or browser. No substitute photos were downloaded.');
  process.exitCode = 1;
}