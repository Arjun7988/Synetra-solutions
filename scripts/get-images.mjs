/**
 * Downloads the website photos from free stock libraries (Pexels, Unsplash, Pixabay)
 * into public/images, replacing the placeholder graphics.
 *
 *   npm run images
 *   npm run images -- --only=banner-retail.jpg --skip=1   (re-fetch one file, skipping its first candidate)
 *
 * Each entry is a URL or a list of candidate URLs, tried in order; the first that
 * downloads as a real JPEG over 20 KB is kept.
 * All photos are free for commercial use under the Pexels / Unsplash / Pixabay licences
 * (no attribution required). See IMAGE-CREDITS.md for the source of each file.
 * If a download fails, the existing placeholder is kept and the file is listed at the end.
 */
import { writeFile, rename, mkdir } from 'node:fs/promises';
import path from 'node:path';

const pexels = (id, w = 1920) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const unsplash = (id, w = 1600) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;

const IMAGES = {
  // Home slider
  'banner-1.jpg': pexels(3183126),           // team planning strategy with analytics on a laptop
  'banner-2.jpg': pexels(1181406),           // diverse team collaborating in a modern meeting room
  'banner-3.jpg': pexels(4508751),           // server cabinets in a modern data centre
  // Inner-page banner, stats strip, CTA band
  'page-banner.jpg': pexels(1181673),        // developer working across multiple screens
  // Home / About
  'about.jpg': pexels(3182773, 1200),        // team discussing strategy with laptops and tablets
  'about-team.jpg': pexels(6476260, 1200),   // team collaborating at a desk with laptops
  // Industries
  'industry-1.jpg': [pexels(45111, 1200), pexels(210607, 1200)],    // finance card
  'industry-2.jpg': [unsplash('DEaDXCO7ErA', 1200), pexels(264507, 1200), pexels(1005638, 1200)], // retail card
  'industry-3.jpg': pexels(4266943, 1200),               // doctor using a tablet with a patient
  'industry-4.jpg': pexels(7734611, 1200),               // insurance policy documents
  'industry-5.jpg': unsplash('xjBjvEiVN8c', 1200),       // telecom cell tower
  // Industry detail pages: hero banner + Overview image
  'banner-finance.jpg': [unsplash('twz_GExsfmQ', 1920), pexels(210607, 1920), pexels(259027, 1920)],
  'finance-detail.jpg': [pexels(45111, 1200), pexels(210607, 1200)],
  'banner-retail.jpg': [unsplash('421nTYTZLSI', 1920), pexels(264636, 1920), pexels(3962285, 1920)],
  'retail-detail.jpg': [unsplash('DEaDXCO7ErA', 1200), pexels(264507, 1200), pexels(1005638, 1200)],
  // Services
  'service-ai-solutions.jpg': 'https://cdn.pixabay.com/photo/2017/03/23/09/34/artificial-intelligence-2167835_1280.jpg',
  'service-project-solutions.jpg': pexels(5480781, 1200),  // networking equipment in a data centre
  'service-staffing-solutions.jpg': pexels(1181396, 1200), // team meeting in a conference room
  'service-executive-search.jpg': pexels(1181395, 1200),   // boardroom presentation
  'service-data-intelligence.jpg': pexels(3183131, 1200),  // coworkers analysing data charts
  'service-environmental-data-science.jpg': pexels(243138, 1200), // wind turbines, renewable energy
};

const arg = (name) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const only = arg('only')?.split(',');
const skip = Number(arg('skip') ?? 0);

const dir = path.join(process.cwd(), 'public', 'images');
await mkdir(dir, { recursive: true });
const failed = [];

async function download(url) {
  const res = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0 (synetra-website image fetch)' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const type = res.headers.get('content-type') || '';
  if (!type.startsWith('image/')) throw new Error(`not an image (${type})`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) throw new Error('not a JPEG');
  if (buf.length < 20_000) throw new Error('file too small');
  return buf;
}

for (const [file, entry] of Object.entries(IMAGES)) {
  if (only && !only.includes(file)) continue;
  const candidates = (Array.isArray(entry) ? entry : [entry]).slice(only ? skip : 0);
  let done = false;
  for (const [i, url] of candidates.entries()) {
    try {
      const buf = await download(url);
      const tmp = path.join(dir, `.${file}.tmp`);
      await writeFile(tmp, buf);
      await rename(tmp, path.join(dir, file));
      console.log(`✓ ${file}  (${Math.round(buf.length / 1024)} KB)  ← candidate ${i + 1 + (only ? skip : 0)}: ${url}`);
      done = true;
      break;
    } catch (e) {
      console.log(`  ✗ ${file} candidate ${i + 1 + (only ? skip : 0)} — ${e.message}: ${url}`);
    }
  }
  if (!done) {
    failed.push(file);
    console.log(`✗ ${file}  — all candidates failed (existing file kept)`);
  }
}

console.log(failed.length ? `\nDone with ${failed.length} failed: ${failed.join(', ')}` : '\nAll images downloaded.');
