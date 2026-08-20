const fs = require('fs');
const path = require('path');
const https = require('https');

const images = [
  { url: 'https://images.unsplash.com/photo-1611558709798-f009c8fd7706?w=800&q=80&fmt=webp', path: 'public/images/instagram/extensiones/ext-01.webp' },
  { url: 'https://images.unsplash.com/photo-1599733594230-6b823276abce?w=800&q=80&fmt=webp', path: 'public/images/instagram/extensiones/ext-02.webp' },
  { url: 'https://images.unsplash.com/photo-1512496015851-a1dc8a477d34?w=800&q=80&fmt=webp', path: 'public/images/instagram/extensiones/ext-03.webp' },
  { url: 'https://images.unsplash.com/photo-1583394838285-f55a159938b8?w=800&q=80&fmt=webp', path: 'public/images/instagram/lifting/lift-01.webp' },
  { url: 'https://images.unsplash.com/photo-1516975080661-460d3fc351dc?w=800&q=80&fmt=webp', path: 'public/images/instagram/lifting/lift-02.webp' },
  { url: 'https://images.unsplash.com/photo-1519014816548-bf5fe059c98b?w=800&q=80&fmt=webp', path: 'public/images/instagram/cejas/cej-01.webp' },
  { url: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=800&q=80&fmt=webp', path: 'public/images/instagram/cejas/cej-02.webp' },
  { url: 'https://images.unsplash.com/photo-1620052731885-3031024de13a?w=800&q=80&fmt=webp', path: 'public/images/instagram/depilacion/depil-01.webp' },
  { url: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80&fmt=webp', path: 'public/images/instagram/general/gen-01.webp' },
  { url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80&fmt=webp', path: 'public/images/instagram/general/gen-02.webp' },
  { url: 'https://images.unsplash.com/photo-1588514109159-d83090885e3a?w=800&q=80&fmt=webp', path: 'public/images/instagram/before-after/antes-01.webp' },
  { url: 'https://images.unsplash.com/photo-1599733594230-6b823276abce?w=800&q=80&fmt=webp', path: 'public/images/instagram/before-after/despues-01.webp' }
];

async function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    const fullPath = path.join(__dirname, filepath);
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)){
        fs.mkdirSync(dir, { recursive: true });
    }
    const file = fs.createWriteStream(fullPath);
    
    // Configurar timeout y manejador de redirecciones (importante para Unsplash)
    const options = new URL(url);
    
    const request = https.get(options, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        // Handle redirect
        https.get(response.headers.location, (redirectResponse) => {
            redirectResponse.pipe(file);
            file.on('finish', () => {
              file.close();
              resolve();
            });
        }).on('error', reject);
      } else {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
      }
    }).on('error', (err) => {
      fs.unlink(fullPath, () => {});
      reject(err);
    });
  });
}

async function run() {
  for (const img of images) {
    try {
      await downloadImage(img.url, img.path);
      console.log(`Downloaded ${img.path}`);
    } catch (err) {
      console.error(`Failed to download ${img.path}:`, err);
    }
  }
}

run();
