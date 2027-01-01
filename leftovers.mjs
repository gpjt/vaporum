// What is left of the template in a site made from it:   npm run leftovers
// Run it after naming the site (README.md, "Name it"), and again before the site goes on the web. It reads every file that git
// knows of and lists two things:
//   - each line that still has one of the template's own words: its name (courtyard), its made-up address (example.org), and
//     the stand-in for a repository's address (<your-site>);
//   - each file under static/ that some line names and that is not there (the template's picture, after it has been replaced).
// It changes nothing. It cannot tell a leftover from a word you meant: a place that really has a courtyard will be shown lines
// that are right. So it is a list to read, not a test, and it exits 0 whatever it lists. If it could not run at all (no git,
// or not in the site's folder) it says so and exits 1: nothing listed is then no sign that nothing is left.
// A file under static/ that is named in the middle of a web address (https://elsewhere.org/static/map.png) is someone else's
// file, and is not looked for here.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

// The words are written in pieces so that naming the site with one sweeping replace across every file does not rename them here
// as well, after which this would look for the new name and find it everywhere.
const NAME = new RegExp(['court', 'yard'].join(''), 'i');
const WORDS = [NAME, new RegExp(['example', 'org'].join('\\.'), 'i'), /<your-site>/];
const SKIP = new Set(['leftovers.mjs', 'package-lock.json', 'LICENSE', 'TEMPLATE-NOTES.md', 'CHANGES.md']);       // this file; and four with nothing of the site's in them
const TEXT = /\.(md|js|mjs|cjs|json|html|css|conf|service|txt|svg)$|^\.[a-z]+$/;                    // files worth reading as text

let files;
try { files = execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n').filter(Boolean); }
catch (e) { console.error('Nothing was checked. This needs git, run in the site\'s folder: ' + e.message.split('\n')[0]); process.exit(1); }

let lines = 0; const within = new Set(), missing = new Map();
for (const file of files) {
  if (SKIP.has(file) || !TEXT.test(file) || !fs.existsSync(file)) continue;
  fs.readFileSync(file, 'utf8').split('\n').forEach((text, i) => {
    if (WORDS.some((w) => w.test(text))) { lines++; within.add(file); console.log(`${file}:${i + 1}: ${text.trim().slice(0, 150)}`); }
    // Each name under static/, with whatever is written straight before it: a name that follows "//" is part of an address.
    for (const m of text.matchAll(/(\S*?)(static\/[A-Za-z0-9_.\/-]*\.[A-Za-z0-9]+)/g)) if (!m[1].includes('//') && !fs.existsSync(m[2])) missing.set(m[2], [...(missing.get(m[2]) || []), `${file}:${i + 1}`]);
  });
}
for (const file of files.filter((f) => NAME.test(f))) console.log(`${file}: the file's own name`);
console.log(lines ? `\n${lines} line${lines === 1 ? '' : 's'} in ${within.size} file${within.size === 1 ? '' : 's'} still use the template's words.` : 'No line uses the template\'s words.');
for (const [name, where] of missing) console.log(`${name} is named and is not there: ${where.join(', ')}`);
if (!missing.size) console.log('Every file under static/ that is named is there.');
