// LOWTIDE: The Cartographer's Last Map — the hand-in program.
// Node 22, standard library only. It copies this repository's game/ and
// screenshots/ into the output directory and writes dossier.json with
// buildDossier from vendor/makefun-game.ts, the summary the judge reads.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output.

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps, so a local run fails exactly where the grader would.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Every plain file under a directory, as paths relative to it, in a
// stable order. Symlinks and special files are refused, not followed.
function listPlainFiles(dir: string, rel = ''): string[] {
  const found: string[] = [];
  let entries;
  try {
    entries = readdirSync(join(dir, rel), { withFileTypes: true });
  } catch {
    fail(`cannot read ${rel === '' ? dir : join(dir, rel)}`);
  }
  for (const entry of entries!) {
    const path = rel === '' ? entry.name : `${rel}/${entry.name}`;
    const st = lstatSync(join(dir, path));
    if (st.isSymbolicLink() || (!st.isFile() && !st.isDirectory())) {
      fail(`game/${path} is a link or special file; game/ holds plain files only`);
    }
    if (st.isDirectory()) found.push(...listPlainFiles(dir, path));
    else found.push(path);
  }
  return found.sort();
}

// A small pre-flight of the dossier rules, so the failure message names
// the file and the cap instead of only buildDossier's first refusal.
function preflight(out: string): string[] {
  const problems: string[] = [];
  const gameDir = join(out, 'game');
  const files = existsSync(gameDir) ? listPlainFiles(gameDir) : [];
  if (files.length > CAPS.game_max_files) {
    problems.push(`game/ has ${files.length} entries (max ${CAPS.game_max_files})`);
  }
  const totalBytes = files.reduce((sum, f) => sum + lstatSync(join(gameDir, f)).size, 0);
  if (totalBytes > CAPS.game_max_bytes) {
    problems.push(`game/ is ${totalBytes} bytes (max ${CAPS.game_max_bytes})`);
  }
  for (const f of files) {
    if (Buffer.byteLength(f) > GAME_PATH_MAX_BYTES) problems.push(`game/${f} has a path over ${GAME_PATH_MAX_BYTES} bytes`);
  }
  const index = files.find((f) => f === 'index.html');
  if (!index) problems.push('game/index.html is missing');
  else if (lstatSync(join(gameDir, 'index.html')).size > INDEX_HTML_MAX_BYTES) {
    problems.push(`game/index.html is over ${INDEX_HTML_MAX_BYTES} bytes`);
  }
  const shotsDir = join(out, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir, { withFileTypes: true }).filter((e) => e.isFile() && !e.name.startsWith('.')).map((e) => e.name).sort()
    : [];
  if (shots.length === 0) problems.push('screenshots/ holds no image');
  if (shots.length > Math.min(CAPS.screenshots.max, DOSSIER_MAX_IMAGES)) {
    problems.push(`screenshots/ has ${shots.length} images (max ${DOSSIER_MAX_IMAGES})`);
  }
  for (const name of shots) {
    const bytes = lstatSync(join(shotsDir, name)).size;
    const max = Math.min(CAPS.screenshots.max_bytes, DOSSIER_MAX_BYTES);
    if (bytes > max) problems.push(`screenshots/${name} is ${bytes} bytes (max ${max})`);
    if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) problems.push(`screenshots/${name}: bad name`);
  }
  return problems;
}

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outDir, 'game'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

const problems = preflight(outDir);
if (problems.length > 0) {
  fail(`entry refused before the dossier (${problems.length} problem${problems.length === 1 ? '' : 's'}):\n  - ${problems.join('\n  - ')}`);
}

try {
  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  const shotNames = readdirSync(join(outDir, 'screenshots'), { withFileTypes: true })
    .filter((e) => e.isFile() && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();
  console.log(`LOWTIDE handed in: ${outDir}/dossier.json written (${dossier.length} bytes, ${shotNames.length} screenshots: ${shotNames.join(', ')}).`);
} catch (err) {
  if (err instanceof DossierError) fail(`no dossier.json written: ${err.message}`);
  throw err;
}
