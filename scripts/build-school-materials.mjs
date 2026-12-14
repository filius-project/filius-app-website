// Renders the printable school materials in education/ to PDFs in public/downloads/.
// Run with: npm run build:school-materials
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url).pathname;
const outDir = join(root, "public", "downloads");

const documents = [
  {
    source: "education/schulen/datenschutz-infoblatt.html",
    output: "filius-ipad-datenschutz-infoblatt.pdf",
  },
  {
    source: "education/unterricht/01-webseite-dns/unterrichtspaket.html",
    output: "filius-ipad-unterrichtspaket-1-webseite-dns.pdf",
  },
  {
    source: "education/unterricht/02-lf3-subnetze/unterrichtspaket.html",
    output: "filius-ipad-unterrichtspaket-2-lf3-subnetze.pdf",
  },
];

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch(
  process.env.CHROMIUM_PATH
    ? { executablePath: process.env.CHROMIUM_PATH }
    : {},
);
try {
  const page = await browser.newPage();
  for (const doc of documents) {
    await page.goto(pathToFileURL(join(root, doc.source)).href);
    await page.pdf({
      path: join(outDir, doc.output),
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    console.log(`wrote public/downloads/${doc.output}`);
  }
} finally {
  await browser.close();
}
