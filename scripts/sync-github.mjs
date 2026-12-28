// Refreshes src/data/github.json from the public GitHub contribution calendar.
// Needs no token. If anything goes wrong, the last good snapshot is kept so a build never breaks.
import { writeFile } from 'node:fs/promises';

const USER = 'AhmedFrikhaa';
const OUT = new URL('../src/data/github.json', import.meta.url);

const get = async () => {
  const res = await fetch(`https://github.com/users/${USER}/contributions`, {
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return res.text();
};

const parseDays = (html) => {
  const dates = new Map();
  for (const [, date, id] of html.matchAll(/data-date="([\d-]+)" id="([^"]+)"/g)) dates.set(id, date);
  const days = [];
  for (const [, id, n] of html.matchAll(/for="([^"]+)"[^>]*>(\w+) contributions?/g)) {
    if (dates.has(id)) days.push([dates.get(id), Number(n) || 0]);
  }
  return days.sort((a, b) => a[0].localeCompare(b[0]));
};

const sum = (days) => days.reduce((total, [, n]) => total + n, 0);

try {
  const days = parseDays(await get());
  if (days.length < 360 || sum(days) === 0) throw new Error('calendar markup not recognised');

  await writeFile(OUT, JSON.stringify({ syncedAt: new Date().toISOString().slice(0, 10), days }) + '\n');
  console.log(`GitHub: ${sum(days)} contributions over ${days.length} days`);
} catch (err) {
  console.warn(`GitHub sync skipped, keeping the last snapshot (${err.message})`);
}
