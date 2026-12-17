// Exporta public/compartir.png y public/icono.png con el Chrome instalado. Solo hace falta si cambias el diseño.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const chrome = [process.env.CHROME_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find((p) => p && existsSync(p));
if (!chrome) throw new Error('No encontré Chrome. Define CHROME_PATH con su ubicación.');
// Todo se copia a una carpeta corta: Chrome en Windows no abre fuentes en rutas de más de 260 caracteres.
const perfil = mkdtempSync(join(tmpdir(), 'img-'));
const F = '../node_modules/@fontsource-variable/';
for (const f of ['imagen-compartir.html', 'icono.html', F + 'besley/files/besley-latin-wght-normal.woff2', F + 'atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-wght-normal.woff2'])
  copyFileSync(new URL(f, import.meta.url), join(perfil, f.split('/').pop()));
for (const [html, png, w, h] of [['imagen-compartir.html', 'compartir.png', 1200, 630], ['icono.html', 'icono.png', 512, 512]])
  execFileSync(chrome, ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--force-device-scale-factor=1', `--user-data-dir=${perfil}`,
    '--virtual-time-budget=3000', `--window-size=${w},${h}`, `--screenshot=${fileURLToPath(new URL('../public/' + png, import.meta.url))}`, pathToFileURL(join(perfil, html)).href], { stdio: 'ignore' });
