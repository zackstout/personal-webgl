// Prints the #/resume/print view to public/resume.pdf.
//
//   npm run resume:pdf
//
// Builds the site into a throwaway folder (so the committed dist/ is untouched),
// serves it with `vite preview`, and has headless Chrome print the page.
// Set CHROME_PATH if Chrome isn't in the default macOS location.

import { spawn, spawnSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "node_modules/.cache/resume-pdf");
const pdfPath = path.join(root, "public/resume.pdf");
const port = 4319;
const url = `http://localhost:${port}/#/resume/print`;
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

if (!existsSync(chrome)) {
  console.error(`Chrome not found at ${chrome}. Set CHROME_PATH.`);
  process.exit(1);
}

const vite = path.join(root, "node_modules/.bin/vite");

console.log("Building…");
const build = spawnSync(vite, ["build", "--outDir", outDir, "--emptyOutDir", "--logLevel", "warn"], {
  cwd: root,
  stdio: "inherit",
});
if (build.status !== 0) process.exit(build.status ?? 1);

console.log("Serving…");
const server = spawn(vite, ["preview", "--outDir", outDir, "--port", String(port), "--strictPort"], {
  cwd: root,
  stdio: ["ignore", "pipe", "inherit"],
});

try {
  await waitFor(url, 15000);

  console.log("Printing…");
  const print = spawnSync(
    chrome,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      // Gives the web fonts time to load before printing
      "--virtual-time-budget=10000",
      `--print-to-pdf=${pdfPath}`,
      url,
    ],
    { encoding: "utf8" }
  );
  if (print.status !== 0 || !existsSync(pdfPath)) {
    console.error(print.stderr);
    throw new Error("Chrome failed to print the PDF");
  }
  console.log(`Wrote ${path.relative(root, pdfPath)} (${Math.round(statSync(pdfPath).size / 1024)} KB)`);
} finally {
  server.kill();
}

async function waitFor(target, timeoutMs) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(target);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Preview server didn't start on port ${port}`);
}
