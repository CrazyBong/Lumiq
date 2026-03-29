import fs from 'fs';
import path from 'path';
import https from 'https';

const FONTS = [
  { name: 'ClashDisplay-Variable.woff2', family: 'clash-display' },
  { name: 'CabinetGrotesk-Variable.woff2', family: 'cabinet-grotesk' },
  { name: 'Satoshi-Variable.woff2', family: 'satoshi' }
];

const dir = path.join(process.cwd(), 'public', 'fonts');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

async function downloadFont(font) {
  return new Promise((resolve, reject) => {
    const url = `https://api.fontshare.com/v2/css?f[]=${font.family}@1`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // Find the woff2 URL in the CSS (protocol-relative)
        const match = data.match(/url\(['"]?(\/\/[^'"\)]+\.woff2)['"]?\)/i);
        if (match && match[1]) {
          const woff2Url = 'https:' + match[1];
          const dest = path.join(dir, font.name);
          const file = fs.createWriteStream(dest);
          https.get(woff2Url, (res2) => {
            res2.pipe(file);
            file.on('finish', () => {
              file.close();
              console.log(`Downloaded ${font.name}`);
              resolve();
            });
          }).on('error', reject);
        } else {
          reject(new Error(`Could not find woff2 URL for ${font.name}`));
        }
      });
    }).on('error', reject);
  });
}

Promise.all(FONTS.map(downloadFont))
  .then(() => console.log('All fonts downloaded successfully!'))
  .catch(err => console.error('Error downloading fonts:', err));
