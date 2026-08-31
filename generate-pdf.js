import fs from 'fs/promises';
import { marked } from 'marked';
import puppeteer from 'puppeteer';

async function generatePDF() {
  try {
    const markdown = await fs.readFile('DarkWeb_Drishti_Architecture.md', 'utf-8');
    const htmlContent = marked.parse(markdown);

    const fullHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>DarkWeb Drishti Architecture</title>
        <style>
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
          }
          h1 { color: #1e3a8a; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px; }
          h2 { color: #2563eb; margin-top: 30px; }
          h3 { color: #3b82f6; }
          p, li { font-size: 14px; }
          code { background-color: #f3f4f6; padding: 2px 4px; border-radius: 4px; font-family: monospace; }
        </style>
      </head>
      <body>
        ${htmlContent}
      </body>
      </html>
    `;

    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: 'networkidle0' });
    await page.pdf({ path: 'DarkWeb_Drishti_Architecture.pdf', format: 'A4', margin: { top: '20px', right: '20px', bottom: '20px', left: '20px' } });
    await browser.close();
    console.log('PDF generated successfully');
  } catch (error) {
    console.error('Error generating PDF:', error);
  }
}

generatePDF();
