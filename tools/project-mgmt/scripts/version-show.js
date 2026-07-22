#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();

function readText(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), 'utf8');
}

function readJsonVersion(relPath) {
  try {
    const json = JSON.parse(readText(relPath));
    return String(json.version ?? '').trim() || '(missing)';
  } catch {
    return '(unreadable)';
  }
}

function readPlainVersion(relPath) {
  try {
    return readText(relPath).trim() || '(empty)';
  } catch {
    return '(unreadable)';
  }
}

const values = [
  ['package.json', readJsonVersion('package.json')],
  ['version.txt', readPlainVersion('version.txt')],
];

console.log('[version]');
for (const [label, value] of values) {
  console.log(` - ${label}: ${value}`);
}
