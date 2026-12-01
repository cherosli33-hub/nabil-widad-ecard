import { createHash } from 'node:crypto';
import { cp, readFile, rm, writeFile } from 'node:fs/promises';

const configured = process.env.SITE_URL;
if (configured && !configured.startsWith('https://')) throw new Error('SITE_URL must be a public HTTPS URL.');
const siteUrl = configured ? new URL(configured.endsWith('/') ? configured : configured + '/') : null;
const output = new URL('./dist/', import.meta.url);
await rm(output, {recursive:true,force:true});
await cp(new URL('./site/',import.meta.url),output,{recursive:true});
const html = new URL('index.html',output);
const source = await readFile(html,'utf8');
const ogPath = 'assets/og-nabil-widad.jpg';
const ogVersion = createHash('sha256').update(await readFile(new URL(ogPath,output))).digest('hex').slice(0,12);
const imageUrl = siteUrl ? new URL(ogPath + '?v=' + ogVersion,siteUrl).href : '';
const tags = siteUrl ? [
  `<link rel="canonical" href="${siteUrl.href}">`,
  `<meta property="og:url" content="${siteUrl.href}">`,
  `<meta property="og:image" content="${imageUrl}">`,
  `<meta property="og:image:secure_url" content="${imageUrl}">`,
  `<meta name="twitter:image" content="${imageUrl}">`
].join('\n') : '';
await writeFile(html, source.replace('<!-- PUBLIC_URL_METADATA -->', tags));
