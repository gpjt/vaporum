// Codex loaded only the first 32,768 bytes of Vaporum's instructions.
// Warn while there is still room to move detail to docs/DEVELOPMENT.md.
import fs from 'node:fs';
const LIMIT = 32768, ROOM = 26000, size = fs.statSync(new URL('AGENTS.md', import.meta.url)).size;
if (size > LIMIT) {
  console.error('AGENTS.md is ' + size + ' bytes. Some coding agents load only its first ' + LIMIT + ' and never see the rest. Move a part of it ' +
    'to a guide under docs/ and leave a line in AGENTS.md that points there.');
  process.exit(1);
}
if (size > ROOM) console.log('AGENTS.md is ' + size + ' bytes, and some coding agents load only its first ' + LIMIT + ': it is nearly full. Move a part of it to a guide under docs/.');
