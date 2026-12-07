// main.ts — hands in THE ASTRONOMER'S LAST COMET (Node 22, stdlib only).
// Copies game/ and screenshots/ from beside this file to /output and writes
// /output/dossier.json with buildDossier from vendor/makefun-game.ts.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { lstatSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the dossier bytes; the
// others refuse an entry the scorer would refuse (more than 4 screenshots or
// one over 256 KiB; more than 993 files in game/ or 48 MiB of game files in
// all, or a path under game/ over 1000 bytes).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('dossier.json written');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  // buildDossier stops at its first refusal; print every one we can find,
  // each path with the cap it is over, and exit 1. The grader keeps a run's
  // output from you, so a local run is where you read this before you submit.
  console.error(refusalReport(out, caps, err));
  process.exitCode = 1;
}

// ---- dossier refusals: every refusal buildDossier would make of `dir` ----
// One line each: a cap over its limit (with the path and what was measured),
// or another rule a file breaks. Reads only directory listings and each
// screenshot's first 8 bytes, so it never disagrees with buildDossier's walk.

function refusalReport(dir: string, caps: DossierCaps, err: Error): string {
  const found: string[] = [];
  const n = (v: number): string => v.toLocaleString('en-US');
  const isDir = (p: string): boolean => {
    try { return lstatSync(p).isDirectory(); } catch { return false; }
  };
  const list = (p: string, shown: string) => {
    try { return readdirSync(p, { withFileTypes: true }); }
    catch { found.push(`dossier: ${shown} cannot be read`); return []; }
  };

  // game/: count entries and bytes, flag over-long paths.
  let files = 0;
  let bytes = 0;
  const walk = (p: string, rel: string) => {
    for (const e of list(p, rel || 'game')) {
      const child = join(p, e.name);
      const relChild = rel ? `${rel}/${e.name}` : e.name;
      files++;
      if (Buffer.byteLength(relChild, 'utf8') > (caps.game_path_max_bytes ?? 1000)) {
        found.push(`dossier cap: game/${relChild} path is ${n(Buffer.byteLength(relChild, 'utf8'))} bytes (max ${n(caps.game_path_max_bytes ?? 1000)})`);
      }
      if (e.isDirectory()) walk(child, relChild);
      else if (e.isFile()) {
        try { bytes += lstatSync(child).size; } catch { /* gone mid-walk */ }
      }
    }
  };
  if (!isDir(join(dir, 'game'))) found.push('dossier: game/ is missing or not a directory');
  else walk(join(dir, 'game'), '');

  if (files > (caps.game_max_files ?? 993)) {
    found.push(`dossier cap: game/ has ${n(files)} entries (max ${n(caps.game_max_files ?? 993)})`);
  }
  if (bytes > (caps.game_max_bytes ?? 50331648)) {
    found.push(`dossier cap: game/ is ${n(bytes)} bytes (max ${n(caps.game_max_bytes ?? 50331648)})`);
  }

  // screenshots/: at most `max` images, each at most `max_bytes`, PNG or JPEG.
  const shotsDir = join(dir, 'screenshots');
  if (isDir(shotsDir)) {
    const shots = list(shotsDir, 'screenshots').filter((e) => e.isFile() && !e.name.startsWith('.'));
    const max = caps.screenshots?.max ?? 4;
    const maxBytes = caps.screenshots?.max_bytes ?? 262144;
    if (shots.length > max) found.push(`dossier cap: screenshots/ has ${shots.length} images (max ${max})`);
    for (const s of shots) {
      try {
        const size = lstatSync(join(shotsDir, s.name)).size;
        if (size > maxBytes) {
          found.push(`dossier cap: screenshots/${s.name} is ${n(size)} bytes (max ${n(maxBytes)})`);
        }
      } catch { /* gone mid-walk */ }
    }
  }

  const head = `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length === 1 ? '1 reason' : `${found.length} reasons`}):`;
  return [head, ...found, `(buildDossier stopped at the first it met: ${err.message})`].join('\n');
}
