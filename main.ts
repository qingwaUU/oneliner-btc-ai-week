// Entry for "One Line on Next Week: Bitcoin and AI Agents": the rumor
// that moves the market. One sentence, 128 characters: Bitcoin rips on a
// rumor started by an AI agent that was only testing whether anyone still
// reads its tweets. Writes the one-liner to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  'Next week Bitcoin rips to $97,000 on a rumor started by an AI agent ' +
  'that was only testing whether anyone still reads its tweets.';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), line, 'utf8');
