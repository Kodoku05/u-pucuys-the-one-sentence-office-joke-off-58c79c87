// Entry gate: UTF-8 text, 1-199 characters, exactly one sentence.
// Judged on humor, then originality, then clarity.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const joke = 'When the CEO asked why the office plant was dying, HR issued it a badge, a desk by the window, and a performance improvement plan, which it is failing.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), joke, 'utf8');
