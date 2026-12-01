// Rebuild Consolidated 01 from its exact frozen parent and manifest.
// node r10s_consolidated_01_rebuild.js parent.txt manifest.json new.txt
'use strict';
const fs = require('node:fs');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const [parent, manifestPath, destination] = process.argv.slice(2);
assert(parent && manifestPath && destination, 'expected parent, manifest, output');
const m = JSON.parse(fs.readFileSync(manifestPath,'utf8'));
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const raw = fs.readFileSync(parent);
assert.equal(sha(raw),m.parent_sha256);
const s = raw.toString('utf8');
assert(Buffer.from(s,'utf8').equals(raw));
const old = s.split('\n'), next = old.slice(), seen = new Set();
const counts = {};
for (const c of m.changes) {
  assert(!seen.has(c.line)); seen.add(c.line);
  assert.equal(old[c.line-1],c.before);
  const token = c.group === 'A' ? 'f$hand_MPBP' : 'f$hand_HighMP';
  assert.equal(c.after,c.before.replace(token,token+' && !f$hand_TopPairOrBetter'));
  next[c.line-1]=c.after;
  counts[c.group]=(counts[c.group]||0)+1;
}
assert.equal(counts.A,5);
assert.equal(counts['B-flop'],3);
assert.equal(counts['B-turn'],3);
assert.equal(next.filter((v,i)=>v!==old[i]).length,11);
const output = Buffer.from(next.join('\n'),'utf8');
assert.equal(sha(output),m.sha256);
fs.writeFileSync(destination,output,{flag:'wx'});
console.log('PASS exact parent and output SHA256, 11 guarded edits; native validation not performed.');
