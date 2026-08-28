const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const imgDir = path.join(__dirname, '..', 'public', 'images');

async function optimizeImages() {
  const files = fs.readdirSync(imgDir);
  for (const file of files) {
    if (file.endsWith('.jpg') || file.endsWith('.png')) {
      const fullPath = path.join(imgDir, file);
      const backupPath = path.join(imgDir, file + '.orig');
      if (!fs.existsSync(backupPath)) {
        fs.copyFileSync(fullPath, backupPath);
      }
      
      console.log(`Optimizing ${file}...`);
      await sharp(backupPath)
        .resize(1200, 800, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 82, progressive: true, mozjpeg: true })
        .toFile(fullPath + '.tmp');
      
      fs.renameSync(fullPath + '.tmp', fullPath);
      const newStat = fs.statSync(fullPath);
      console.log(`Optimized ${file}: ${Math.round(newStat.size / 1024)} KB`);
    }
  }
}

optimizeImages().catch(console.error);
