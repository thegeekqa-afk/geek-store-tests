#!/usr/bin/env node
/**
 * Cross-browser matrix runner.
 *
 * Runs the suite once per (browser x device) combination, each with its own report
 * folder, and prints a summary table. Browsers not installed on the machine are skipped.
 *
 * Usage:
 *   node scripts/cross-browser.js
 *   node scripts/cross-browser.js --browsers chrome,firefox --devices laptop,iphone-14
 *   node scripts/cross-browser.js --spec "cypress/e2e/cross-browser/**" --tags @smoke
 */
const { spawnSync } = require('node:child_process');
const path = require('node:path');

const DEFAULT_BROWSERS = ['chrome', 'edge', 'firefox', 'electron'];
const DEFAULT_DEVICES = ['laptop', 'iphone-14'];

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const key = argv[i];
    if (key.startsWith('--')) {
      args[key.slice(2)] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

function npx(args, options = {}) {
  return spawnSync('npx', args, { shell: true, encoding: 'utf8', ...options });
}

function detectInstalledBrowsers() {
  const result = npx(['cypress', 'info']);
  const output = `${result.stdout}`;
  const names = [...output.matchAll(/- Name: (\S+)/g)].map((m) => m[1]);
  return new Set(['electron', ...names]);
}

const args = parseArgs(process.argv.slice(2));
const browsers = (args.browsers || DEFAULT_BROWSERS.join(',')).split(',').map((s) => s.trim());
const devices = (args.devices || DEFAULT_DEVICES.join(',')).split(',').map((s) => s.trim());
const spec = args.spec || 'cypress/e2e/**/*.cy.js';
const tags = args.tags || '@smoke+-@bug';

const installed = detectInstalledBrowsers();
const results = [];

for (const browser of browsers) {
  if (!installed.has(browser)) {
    console.warn(`\n[skip] ${browser} is not installed on this machine.`);
    results.push({ browser, device: '-', status: 'SKIPPED' });
    continue;
  }

  for (const device of devices) {
    const reportDir = path.join('cypress', 'reports', `${browser}-${device}`);
    console.log(`\n=== Running ${browser} @ ${device} (tags: ${tags}) ===`);

    const run = spawnSync(
      'npx',
      [
        'cypress',
        'run',
        '--browser',
        browser,
        '--spec',
        `"${spec}"`,
        '--expose',
        `device=${device},grepTags="${tags}",grepFilterSpecs=true,grepOmitFiltered=true`,
        '--reporter-options',
        `reportDir=${reportDir}`,
      ],
      { shell: true, stdio: 'inherit' },
    );

    results.push({ browser, device, status: run.status === 0 ? 'PASSED' : 'FAILED', reportDir });
  }
}

console.log('\nCross-browser summary');
console.table(results);

process.exit(results.some((r) => r.status === 'FAILED') ? 1 : 0);
