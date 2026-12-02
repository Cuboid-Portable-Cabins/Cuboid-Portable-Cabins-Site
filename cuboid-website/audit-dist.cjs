const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, 'dist');
const configText = fs.readFileSync(path.resolve(__dirname, 'astro.config.mjs'), 'utf8');
const envBase = process.env.SITE_BASE;
const baseMatch = configText.match(/SITE_BASE\s*\?\?\s*['"]([^'"]+)['"]/);
const rawBase = envBase !== undefined ? envBase : (baseMatch ? baseMatch[1] : '/');
const basePrefix = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

function stripBase(urlPath) {
  if (!basePrefix) return urlPath;
  if (urlPath === basePrefix || urlPath === `${basePrefix}/`) return '/';
  if (urlPath.startsWith(`${basePrefix}/`)) {
    return urlPath.slice(basePrefix.length);
  }
  return null; // Missing expected GitHub Pages base prefix
}

const allHtmlFiles = [];
function findHtml(dir) {
  for (const f of fs.readdirSync(dir)) {
    const full = path.join(dir, f);
    if (fs.statSync(full).isDirectory()) findHtml(full);
    else if (f.endsWith('.html')) allHtmlFiles.push(full);
  }
}
findHtml(distDir);
console.log('Total HTML files found in dist:', allHtmlFiles.length);
console.log('Auditing with base prefix:', basePrefix || '/');

let brokenAssets = [];
let brokenLinks = [];

function checkAsset(relHtml, type, ref) {
  const cleanRef = ref.split(/[?#]/)[0];
  const localRef = stripBase(cleanRef);
  if (localRef === null) {
    brokenAssets.push({ file: relHtml, type, ref, reason: `Missing base prefix ${basePrefix}` });
    return;
  }
  const assetPath = path.join(distDir, localRef);
  if (!fs.existsSync(assetPath)) {
    brokenAssets.push({ file: relHtml, type, ref });
  }
}

for (const htmlFile of allHtmlFiles) {
  const content = fs.readFileSync(htmlFile, 'utf8');
  const relHtml = path.relative(distDir, htmlFile).replace(/\\/g, '/');

  for (const m of content.matchAll(/<link[^>]+href=["'](\/[^"']+\.css)["']/g)) {
    checkAsset(relHtml, 'css', m[1]);
  }
  for (const m of content.matchAll(/<link[^>]+rel=["'](?:icon|shortcut icon|apple-touch-icon)["'][^>]+href=["'](\/[^"']+)["']/g)) {
    checkAsset(relHtml, 'icon', m[1]);
  }
  for (const m of content.matchAll(/<script[^>]+src=["'](\/[^"']+\.js)["']/g)) {
    checkAsset(relHtml, 'js', m[1]);
  }
  for (const m of content.matchAll(/<img[^>]+src=["'](\/(?!\/)[^"']+)["']/g)) {
    checkAsset(relHtml, 'img', m[1]);
  }
  for (const m of content.matchAll(/<video[^>]+src=["'](\/(?!\/)[^"']+)["']/g)) {
    checkAsset(relHtml, 'video', m[1]);
  }
  for (const m of content.matchAll(/<video[^>]+poster=["'](\/(?!\/)[^"']+)["']/g)) {
    checkAsset(relHtml, 'poster', m[1]);
  }

  for (const m of content.matchAll(/<a[^>]+href=["'](\/[^"'#?]*)/g)) {
    const linkPath = m[1];
    if (linkPath.startsWith('//')) continue;
    const localPath = stripBase(linkPath);
    if (localPath === null) {
      brokenLinks.push({ file: relHtml, link: linkPath, reason: `Missing base prefix ${basePrefix}` });
      continue;
    }
    const candidate1 = path.join(distDir, localPath, 'index.html');
    const candidate2 = path.join(distDir, localPath + '.html');
    const candidate3 = path.join(distDir, localPath);
    if (!fs.existsSync(candidate1) && !fs.existsSync(candidate2) && !fs.existsSync(candidate3)) {
      brokenLinks.push({ file: relHtml, link: linkPath });
    }
  }
}

console.log('Asset verification complete. Total broken assets:', brokenAssets.length);
console.log('Internal link verification complete. Total broken links:', brokenLinks.length);

if (brokenAssets.length > 0 || brokenLinks.length > 0) {
  if (brokenAssets.length > 0) {
    console.log('Broken assets:');
    brokenAssets.slice(0, 10).forEach(b => console.log(b));
  }
  if (brokenLinks.length > 0) {
    console.log('Broken links:');
    brokenLinks.slice(0, 10).forEach(l => console.log(l));
  }
  process.exit(1);
} else {
  console.log(`SUCCESS: All ${allHtmlFiles.length} pages have 100% valid assets and zero broken internal links!`);
  process.exit(0);
}
