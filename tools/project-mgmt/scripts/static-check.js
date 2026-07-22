#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const requiredFiles = [
  'index.html',
  'contact.html',
  'privacy.html',
  'terms.html',
  'assets/css/site.css',
  'assets/js/site.js',
];

function fail(message) {
  console.error(`[static-check] ${message}`);
  process.exit(1);
}

for (const relPath of requiredFiles) {
  if (!fs.existsSync(path.join(rootDir, relPath))) fail(`Missing ${relPath}.`);
}

const index = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
if (!index.includes('href="contact.html#start">Contact</a>')) fail('Primary nav Contact does not point to contact.html#start.');
if (!index.includes('href="https://portal.sorryneedboost.com/login">Team Portal</a>')) fail('Primary nav Team Portal link is missing.');

for (const relPath of ['privacy.html', 'terms.html']) {
  const html = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  if (!html.includes('class="legal-main"')) fail(`${relPath} is missing legal-main layout.`);
  if (!html.includes('class="legal-card legal-copy"')) fail(`${relPath} is missing legal-card layout.`);
}

const css = fs.readFileSync(path.join(rootDir, 'assets/css/site.css'), 'utf8');
if (!css.includes('.legal-card')) fail('Legal card CSS is missing.');

console.log('[static-check] Main website static checks passed.');
