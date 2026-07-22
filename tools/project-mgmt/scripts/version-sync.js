#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const pkgPath = path.join(rootDir, 'package.json');
const versionPath = path.join(rootDir, 'version.txt');

function fail(message) {
  console.error(`[version-sync] ${message}`);
  process.exit(1);
}

function parseSemver(input) {
  const v = String(input || '').trim();
  return /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(v) ? v : null;
}

function main() {
  const setIndex = process.argv.indexOf('--set');
  const explicit = setIndex >= 0 ? process.argv[setIndex + 1] : null;
  if (!fs.existsSync(pkgPath)) fail('package.json not found.');

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  const source = explicit ?? pkg.version;
  const version = parseSemver(source);
  if (!version) fail(`Invalid semver "${source}".`);

  pkg.version = version;
  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
  fs.writeFileSync(versionPath, `${version}\n`);
  console.log(`[version-sync] Synced website version ${version}.`);
}

main();
