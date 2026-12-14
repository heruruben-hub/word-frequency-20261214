// SPDX-License-Identifier: MIT
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find((f) => f.endsWith('.in'));
const buf = readFileSync('/input/' + name);
const n = buf.length;

// Open-addressing hash table keyed by raw word bytes: no string is
// allocated per occurrence, only for the final top-10 words.
let cap = n > 65536 ? 8192 : 1024;
let mask = cap - 1;
let starts = new Int32Array(cap).fill(-1);
let lens = new Int32Array(cap);
let counts = new Int32Array(cap);
let hashes = new Int32Array(cap);
let used = 0;

function grow() {
  const oStarts = starts, oLens = lens, oCounts = counts, oHashes = hashes, oCap = cap;
  cap <<= 1; mask = cap - 1;
  starts = new Int32Array(cap).fill(-1);
  lens = new Int32Array(cap);
  counts = new Int32Array(cap);
  hashes = new Int32Array(cap);
  for (let i = 0; i < oCap; i++) {
    const s = oStarts[i];
    if (s === -1) continue;
    let idx = oHashes[i] & mask;
    while (starts[idx] !== -1) idx = (idx + 1) & mask;
    starts[idx] = s; lens[idx] = oLens[i];
    counts[idx] = oCounts[i]; hashes[idx] = oHashes[i];
  }
}

let i = 0;
while (i < n) {
  let c = buf[i];
  if (c < 97 || c > 122) { i++; continue; }
  const start = i;
  let h = 5381;
  do {
    h = ((h << 5) + h + c) | 0;
    i++;
    if (i >= n) break;
    c = buf[i];
  } while (c >= 97 && c <= 122);
  const len = i - start;
  h ^= len;
  let idx = h & mask;
  for (;;) {
    const s = starts[idx];
    if (s === -1) {
      if ((used + 1) * 2 > cap) { grow(); idx = h & mask; continue; }
      starts[idx] = start; lens[idx] = len; counts[idx] = 1; hashes[idx] = h;
      used++;
      break;
    }
    if (hashes[idx] === h && lens[idx] === len) {
      let j = 0;
      while (j < len && buf[s + j] === buf[start + j]) j++;
      if (j === len) { counts[idx]++; break; }
    }
    idx = (idx + 1) & mask;
  }
}

// Keep only the best 10: count descending, then word ascending (byte order).
const topWords = [];
const topCounts = [];
function cmpWord(start, len, word) {
  const m = len < word.length ? len : word.length;
  for (let j = 0; j < m; j++) {
    const d = buf[start + j] - word.charCodeAt(j);
    if (d !== 0) return d;
  }
  return len - word.length;
}
for (let k = 0; k < cap; k++) {
  const s = starts[k];
  if (s === -1) continue;
  const cnt = counts[k], len = lens[k];
  const size = topWords.length;
  if (size === 10) {
    if (cnt < topCounts[9]) continue;
    if (cnt === topCounts[9] && cmpWord(s, len, topWords[9]) >= 0) continue;
  }
  let pos = size < 10 ? size : 9;
  while (pos > 0) {
    const pc = topCounts[pos - 1];
    if (pc > cnt) break;
    if (pc === cnt && cmpWord(s, len, topWords[pos - 1]) > 0) break;
    pos--;
  }
  topWords.splice(pos, 0, buf.toString('latin1', s, s + len));
  topCounts.splice(pos, 0, cnt);
  if (topWords.length > 10) { topWords.length = 10; topCounts.length = 10; }
}

let out = '';
for (let k = 0; k < topWords.length; k++) out += topWords[k] + ' ' + topCounts[k] + '\n';
writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
