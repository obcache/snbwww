#!/usr/bin/env node
const path = require('path');
const cp = require('child_process');

const rootDir = process.cwd();
const EXCLUDED_PATHS = [
  'node_modules/',
  'wp-config.php',
  '.env',
];

function run(bin, args) {
  const res = cp.spawnSync(bin, args, {
    cwd: rootDir,
    stdio: 'inherit',
    shell: false,
  });
  if (res.status !== 0) process.exit(res.status || 1);
}

function output(bin, args) {
  const res = cp.spawnSync(bin, args, {
    cwd: rootDir,
    encoding: 'utf8',
    shell: false,
  });
  if (res.status !== 0) {
    process.stderr.write(res.stderr || '');
    process.exit(res.status || 1);
  }
  return res.stdout;
}

function unstageExcludedPaths() {
  const staged = output('git', ['diff', '--cached', '--name-only', '-z'])
    .split('\0')
    .filter(Boolean);
  const excluded = staged.filter((file) =>
    EXCLUDED_PATHS.some((excludedPath) =>
      excludedPath.endsWith('/') ? file.startsWith(excludedPath) : file === excludedPath,
    ),
  );
  if (excluded.length > 0) run('git', ['restore', '--staged', '--', ...excluded]);
}

function main() {
  const rawArgs = process.argv.slice(2);
  const includeAll = rawArgs.includes('--all');
  const noBump = rawArgs.includes('--no-bump');
  const commitArgs = rawArgs.filter((arg) => arg !== '--all' && arg !== '--no-bump');
  const hasMessage = commitArgs.includes('-m') || commitArgs.includes('--message') || commitArgs.includes('-F') || commitArgs.includes('--file');

  if (!hasMessage) {
    console.error('[commit-patch] Provide a non-interactive commit message, e.g. npm run commit:patch -- -m "chore: baseline main website"');
    process.exit(1);
  }

  if (!noBump) {
    run(process.execPath, [path.join(rootDir, 'tools', 'project-mgmt', 'scripts', 'version-bump.js'), 'patch']);
  }

  run('git', ['add', '-A']);
  if (!includeAll) unstageExcludedPaths();
  run('git', ['commit', ...commitArgs]);
}

main();
