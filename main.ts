// Thursday 26 November 2026: one day of world news as a single 1024x1024 picture.
// The picture was drawn ahead of time by src/render.mjs (stories in src/stories.mjs, drawings in src/scenes.mjs,
// dot-matrix world in src/dotmap.mjs). This program only hands the finished entry.png to the grader, so it needs
// no network and writes identical bytes on every run.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const target = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(target, { recursive: true });
copyFileSync(new URL('./entry.png', import.meta.url), join(target, 'entry.png'));
