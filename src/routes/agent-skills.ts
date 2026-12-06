import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// The Driftless skills in plugin/skills, read at build time.
export function skills() {
  const dir = join(process.env.DRIFTLESS_ROOT ?? '.', 'plugin/skills');
  return readdirSync(dir).sort().map((name) => {
    const text = readFileSync(join(dir, name, 'SKILL.md'), 'utf8');
    const description = text.match(/^description:\s*(.+)$/m)?.[1].trim() ?? '';
    return { name, text, description, digest: `sha256:${createHash('sha256').update(text, 'utf8').digest('hex')}` };
  });
}
