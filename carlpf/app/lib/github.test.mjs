// Run: node --test app/lib/github.test.mjs
import assert from 'node:assert/strict';
import test from 'node:test';
import { parseContributions } from './github.ts';

test('sorts days by date and ignores the legend', () => {
  const html = `<h2>1,234
    contributions
    in the last year</h2>
    <td data-date="2026-01-11" data-level="4"></td>
    <td data-date="2026-01-04" data-level="1"></td>
    <div data-level="3"></div>`;
  assert.deepEqual(parseContributions(html), { total: '1,234', levels: [1, 4] });
});

test('returns null when the markup is not a calendar', () => {
  assert.equal(parseContributions('<html>Not found</html>'), null);
});
