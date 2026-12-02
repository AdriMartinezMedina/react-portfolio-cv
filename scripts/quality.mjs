/**
 * Mide la calidad de la web y guarda el resultado en src/data/quality.json (se muestra en "Cómo está hecha").
 *
 *   npm run quality
 *
 * 1. Pasa los tests y cuenta cuántos hay.
 * 2. Compila la web, la arranca en local y la analiza con Lighthouse en móvil y escritorio
 *    (3 veces cada uno; se guarda la mediana, porque los resultados varían entre ejecuciones).
 * 3. Anota el tamaño de los archivos que descarga el navegador (comprimidos con gzip).
 *
 * Lighthouse necesita Chrome o Edge. Si no lo encuentra solo, indica la ruta con CHROME_PATH.
 */
import { execSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const PORT = 4179;
const URL = `http://localhost:${PORT}/react-portfolio-cv/?lang=es`;
const tmp = mkdtempSync(join(tmpdir(), 'quality-'));
const run = (cmd) => execSync(cmd, { stdio: 'inherit', shell: true });

function findBrowser() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const candidates = [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
  ];
  return candidates.find((p) => existsSync(p));
}

// 1. Tests
const testsFile = join(tmp, 'tests.json');
run(`npx vitest run --reporter=json --outputFile="${testsFile}"`);
const tests = JSON.parse(readFileSync(testsFile, 'utf8'));

// 2. Compilación y tamaño de lo que se descarga
run('npm run build');
const assets = readdirSync('dist/assets');
const gzipKb = (ext) =>
  Math.round(
    assets
      .filter((f) => f.endsWith(ext))
      .reduce((n, f) => n + gzipSync(readFileSync(join('dist/assets', f))).length, 0) / 1024,
  );

// 3. Lighthouse
const preview = spawn(`npx vite preview --port ${PORT} --strictPort`, { shell: true, stdio: 'inherit' });
// Espera a que el servidor responda (hasta 30 s)
for (let i = 0; i < 60; i++) {
  const ok = await fetch(URL).then((r) => r.ok).catch(() => false);
  if (ok) break;
  await new Promise((resolve) => setTimeout(resolve, 500));
}
const browser = findBrowser();
const lighthouse = (preset) => {
  const out = join(tmp, `lh-${preset}.json`);
  execSync(
    `npx -y lighthouse@13 "${URL}" --quiet --output=json --output-path="${out}" ` +
      `--chrome-flags="--headless=new --no-sandbox" ${preset === 'desktop' ? '--preset=desktop' : ''}`,
    { stdio: 'inherit', shell: true, env: { ...process.env, ...(browser ? { CHROME_PATH: browser } : {}) } },
  );
  const report = JSON.parse(readFileSync(out, 'utf8'));
  const score = (id) => Math.round(report.categories[id].score * 100);
  return {
    performance: score('performance'),
    accessibility: score('accessibility'),
    bestPractices: score('best-practices'),
    seo: score('seo'),
  };
};
let mobile;
let desktop;
// Lighthouse varía entre ejecuciones: se mide 3 veces y se guarda la mediana de cada categoría
const median = (runs) =>
  Object.fromEntries(
    Object.keys(runs[0]).map((k) => [k, runs.map((r) => r[k]).sort((a, b) => a - b)[Math.floor(runs.length / 2)]]),
  );
try {
  mobile = median([1, 2, 3].map(() => lighthouse('mobile')));
  desktop = median([1, 2, 3].map(() => lighthouse('desktop')));
} finally {
  // En Windows el servidor corre bajo una consola intermedia: se cierra el árbol de procesos entero
  try {
    if (process.platform === 'win32') execSync(`taskkill /pid ${preview.pid} /T /F`, { stdio: 'ignore' });
    else preview.kill();
  } catch {
    /* el servidor ya se había cerrado */
  }
}

const quality = {
  measuredAt: new Date().toISOString().slice(0, 10),
  tests: tests.numTotalTests,
  testsPassed: tests.numPassedTests,
  lighthouse: { mobile, desktop },
  bundleKb: { js: gzipKb('.js'), css: gzipKb('.css') },
};
writeFileSync('src/data/quality.json', JSON.stringify(quality, null, 2) + '\n');
console.log('\nGuardado en src/data/quality.json:\n', quality);
