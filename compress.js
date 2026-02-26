const fs = require('fs');

const sharp = require('sharp');
const path = require('path');

async function processImages() {
  const dirs = ['.', './画像集', './トップ絵', './弁護士画像集'];
  for (const dir of dirs) {
    const fullDir = path.resolve(dir);
    if(fs.existsSync(fullDir)){
      const files = fs.readdirSync(fullDir);
      for(const file of files) {
         if (file.match(/\.(png|jpg|jpeg)$/i)) {
             try {
                 const inPath = path.join(fullDir, file);
                 const outPath = inPath.replace(/\.(png|jpg|jpeg)$/i, '.webp');
                 
                 // If the file is already a webp, skip
                 if(file.endsWith('.webp')) continue;

                 // Resize to max 1000px width keeping aspect ratio for extreme lightness
                 await sharp(inPath)
                    .resize({ width: 1000, withoutEnlargement: true })
                    .webp({ quality: 65, effort: 6 })
                    .toFile(outPath);
                 
                 // if new filesize is smaller, we can optionally delete the original, wait let's just delete the png/jpg
                 fs.unlinkSync(inPath);
                 console.log(`Converted ${file} to webp`);
             } catch(e) {
                 console.log(`Failed for ${file}`, e);
             }
         }
      }
    }
  }

  // update HTML and CSS
  const replaceExts = (fPath) => {
    let content = fs.readFileSync(fPath, 'utf8');
    content = content.replace(/\.png/g, '.webp');
    content = content.replace(/\.jpg/g, '.webp');
    content = content.replace(/\.jpeg/g, '.webp');
    fs.writeFileSync(fPath, content, 'utf8');
  };

  replaceExts('index.html');
  replaceExts('styles.css');
  console.log("Updated HTML and CSS references");
}
processImages();
