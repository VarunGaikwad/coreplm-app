import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function takeScreenshots() {
  const referenceDir = path.join(__dirname, 'stitch_reference');
  const outputDir = path.join(__dirname, 'screenshots');
  
  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Find all HTML files
  const htmlFiles = [];
  function findHtmlFiles(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        findHtmlFiles(fullPath);
      } else if (entry.name.endsWith('.html') || entry.name === 'code.html') {
        htmlFiles.push(fullPath);
      }
    }
  }
  
  findHtmlFiles(referenceDir);
  
  console.log(`Found ${htmlFiles.length} HTML files`);

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  for (const htmlFile of htmlFiles) {
    const relativePath = path.relative(referenceDir, htmlFile);
    const outputName = relativePath.replace(/\//g, '_').replace('.html', '.png');
    const outputPath = path.join(outputDir, outputName);

    console.log(`Processing: ${relativePath}`);
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
    
    const fileUrl = 'file://' + htmlFile;
    await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 60000 });
    
    // Wait a bit for any animations or lazy loading
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    await page.screenshot({ path: outputPath, fullPage: true });
    console.log(`Saved: ${outputPath}`);
    
    await page.close();
  }

  await browser.close();
  console.log('All screenshots completed!');
}

takeScreenshots().catch(console.error);