import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { addCommand, installLinks, problemOf, render } from './build.mjs';

const list = JSON.parse(readFileSync(new URL('servers.json', import.meta.url), 'utf8'));
const all = [...list.flisk.flatMap((g) => g.items), ...list.others];

test('every server has a name of its own, a way to add it and a known access', () => {
  assert.equal(new Set(all.map((s) => s.id)).size, all.length);
  for (const s of all) {
    assert.match(s.id, /^[a-z0-9-]+$/);
    assert.ok(Boolean(s.url) !== Boolean(s.command), `${s.id}: an address or a command`);
    assert.match(s.url ?? s.site, /^https:\/\//);
    assert.ok(['open', 'sign-in', 'key', 'local'].includes(s.access), s.id);
  }
});

test('Flisk comes first, and the official servers are in the order of the alphabet', () => {
  const text = render(list);
  assert.ok(text.indexOf('## Build and run') < text.indexOf('## Official servers'));
  const names = list.others.map((s) => s.name);
  assert.deepEqual(names, [...names].sort((a, b) => a.localeCompare(b)));
});

test('a key is a placeholder in the command, and there is no one-click link for it', () => {
  const s = { id: 'x', url: 'https://x.test/mcp', access: 'key' };
  assert.equal(addCommand(s), 'claude mcp add --transport http x https://x.test/mcp --header "Authorization: Bearer YOUR_KEY"');
  assert.equal(installLinks(s), '');
});

test('a local server gets its command, with a variable in quotes', () => {
  assert.equal(addCommand({ id: 'b', command: ['bun', '$PWD/a.ts'] }), 'claude mcp add b -- bun "$PWD/a.ts"');
});

test('the live check sees a dead server and changed tools, and accepts a sign-in', async () => {
  const open = { url: 'https://x.test', access: 'open', tools: ['a'] };
  const server = (names) => async (_, method) => ({ status: 200, body: { result: { tools: method === 'tools/list' ? names.map((name) => ({ name })) : [] } } });
  assert.equal(await problemOf(open, server(['a'])), undefined);
  assert.match(await problemOf(open, server(['a', 'b'])), /now: a, b/);
  assert.equal(await problemOf(open, async () => ({ status: 503 })), 'answered 503');
  assert.equal(await problemOf({ ...open, access: 'sign-in' }, async () => ({ status: 401 })), undefined);
  assert.equal(await problemOf({ ...open, access: 'sign-in' }, async () => ({ status: 404 })), 'answered 404');
});
