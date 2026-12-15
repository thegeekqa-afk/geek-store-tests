const { defineConfig } = require('cypress');
const { plugin: cypressGrepPlugin } = require('@cypress/grep/plugin');
const devices = require('./cypress/fixtures/devices.json');

/**
 * Applies a device profile (viewport + userAgent) when the run is launched with
 * `--expose device=<name>`. Profiles live in cypress/fixtures/devices.json so the
 * same source of truth feeds both the runner config and the responsive specs.
 */
function applyDeviceProfile(config) {
  const deviceName = config.expose && config.expose.device;
  if (!deviceName) return config;

  const device = devices[deviceName];
  if (!device) {
    throw new Error(
      `Unknown device "${deviceName}". Available: ${Object.keys(devices).join(', ')}`,
    );
  }

  config.viewportWidth = device.viewport.width;
  config.viewportHeight = device.viewport.height;
  if (device.userAgent) config.userAgent = device.userAgent;
  return config;
}

module.exports = defineConfig({
  projectId: null,
  reporter: 'cypress-mochawesome-reporter',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportPageTitle: 'GeekQA Automation - Cypress Report',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    saveAllAttempts: false,
  },
  viewportWidth: 1366,
  viewportHeight: 768,
  defaultCommandTimeout: 8000,
  video: false,
  screenshotOnRunFailure: true,
  // Required to inspect the cross-origin iframe (example.com) in Chromium-based browsers.
  chromeWebSecurity: false,
  retries: { runMode: 2, openMode: 0 },
  expose: {
    // Known-defect tests are excluded from the default run. Use `npm run test:bugs` to execute them.
    grepTags: '-@bug',
    grepFilterSpecs: true,
    grepOmitFiltered: true,
  },
  e2e: {
    baseUrl: 'https://automation.geekqa.net',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      applyDeviceProfile(config);
      cypressGrepPlugin(config);
      return config;
    },
  },
});
