import { parse } from 'csv-parse/sync';
import { stringify } from 'csv-stringify/sync';
import { readFileSync, writeFileSync } from 'fs';

function norm(s) {
  return (s||'').toString().toLowerCase()
    .replace(/\b(inc|incorporated|llc|ltd|limited|gmbh|corp|corporation|co|company|plc|ag|sa|bv|pty)\b\.?/g,'')
    .replace(/[^a-z0-9]+/g,' ').trim();
}

const [input='input.csv', output='output.csv', col='company'] = process.argv.slice(2);
const rows = parse(readFileSync(input), { columns: true, skip_empty_lines: true });
const groups = {};
for (const r of rows) { const k = norm(r[col]||''); if (!k) continue; (groups[k] ||= []).push(r); }
let totalDups = 0;
for (const r of rows) {
  const k = norm(r[col]||'');
  const g = groups[k] || [];
  r.duplicate_count = g.length;
  r.is_duplicate = g.length > 1 ? 'true' : 'false';
  if (g.length > 1) totalDups++;
}
writeFileSync(output, stringify(rows, { header: true }));
const dupGroups = Object.values(groups).filter(g => g.length > 1).length;
console.log(`OK ${rows.length} rows | ${dupGroups} duplicate groups | ${totalDups} duplicate rows`);