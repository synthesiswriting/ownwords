const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const pkg = require('../package.json');

test('help displays Synthesis OwnWords and keeps the ownwords command and version format', () => {
  const run = flag => execFileSync(process.execPath, [path.join(__dirname, '..', pkg.bin.ownwords), flag], { encoding: 'utf8' });
  const help = run('--help');
  assert.match(help, /Synthesis OwnWords/);
  assert.match(help, /Own your words\./);
  assert.match(help, /Usage: ownwords <command>/);
  assert.equal(run('--version').trim(), 'ownwords v' + pkg.version);
});
