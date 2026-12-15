# GeekQA – Cypress E2E suite (POM)

Functional and cross-browser test suite for
[automation.geekqa.net](https://automation.geekqa.net), written with Cypress + JavaScript
following the **Page Object Model** pattern.

## Requirements
- Node.js 20+
- Optional browsers for cross-browser runs: Chrome, Edge and Firefox. Electron ships with Cypress.

```bash
npm ci
npm run cy:open      # interactive mode
npm test             # whole suite (excluding @bug) in Electron
```

## Project structure

```
cypress/
├── e2e/
│   ├── navigation/       # layout, sidebar
│   ├── components/       # one spec per component
│   ├── forms/            # simple, multi-step and advanced forms
│   └── cross-browser/    # browser compatibility + device emulation
├── fixtures/             # test data (sections, forms, devices, upload files)
├── pages/
│   ├── BasePage.js       # base class: open(), section, find(), heading
│   ├── components/       # Sidebar, Layout (shared pieces)
│   ├── sections/         # one page object per section
│   └── index.js          # single import entry point
└── support/
    ├── commands.js       # visitApp, stubThirdPartyImages, assertNoHorizontalScroll
    └── e2e.js
scripts/cross-browser.js  # browser x device matrix runner
.github/workflows/        # CI with a browser matrix
BUGS.md                   # defects found on the site
```

## Design decisions
- **Layered POM.** `BasePage` holds the shared behaviour. Each section only declares its
  `sectionId` and a static `selectors` map, so a DOM change means editing a single file.
  Methods return `this` for chaining (`page.fillForm(user).submit()`).
- **Data outside the code.** Users, messages, UI copy and device profiles live in `fixtures/`.
  Data-driven tests are generated from them. The UI copy stays in Spanish because it mirrors
  the application under test.
- **Determinism, no `cy.wait(ms)`:**
  - `picsum.photos` images are stubbed with `cy.intercept`;
  - CSS animations are disabled in `cy.visitApp()`;
  - carousel autoplay is paused through the Bootstrap API;
  - `window.alert` and page unloads are captured with `cy.on(...)` stubs.
- **Selectors:** ids and semantic attributes are used. The site has no `data-cy` attributes;
  adding them is recommended in `BUGS.md`.
- **Tags with `@cypress/grep`:** `@smoke`, `@regression`, `@components`, `@forms`,
  `@navigation`, `@cross-browser`, `@responsive`, `@a11y`, `@visual`, `@slow`, `@external` and
  `@bug`.
- **Known defects** are tagged `@bug` and excluded by default (`expose.grepTags: '-@bug'`). The
  pipeline stays green while they are being fixed, and the tests that describe them are kept.
- **Retries** only in `cypress run` (2), Mochawesome HTML report, and ESLint with
  `eslint-plugin-cypress`.

## Scripts

| Script | Description |
|--------|-------------|
| `npm test` | Whole suite, without `@bug` |
| `npm run test:smoke` | `@smoke` only |
| `npm run test:regression` | Regression |
| `npm run test:forms` / `test:components` | By folder |
| `npm run test:bugs` | Known defects only (expected to fail) |
| `npm run test:chrome` / `test:edge` / `test:firefox` / `test:electron` | Suite in one browser |
| `npm run test:tablet` | Whole suite emulating an iPad Pro |
| `npm run test:mobile` | Whole suite emulating an iPhone 14 (blocked by BUG-07, expect failures) |
| `npm run test:responsive` | Every profile in `devices.json` in the current browser |
| `npm run test:cross-browser` | `@smoke` matrix: Chrome, Edge, Firefox and Electron × laptop, iPad Pro |
| `npm run test:cross-browser:full` | Full matrix: every test × 3 device profiles |
| `npm run lint` | ESLint |

Ad hoc filters:

```bash
npx cypress run --expose grepTags="@forms+@smoke"
npx cypress run --expose grep="Modal"
npx cypress run --browser firefox --expose device=ipad-pro
node scripts/cross-browser.js --browsers chrome,firefox --devices desktop-fhd --tags @forms
```

## Cross-browser testing
1. **Real browsers:** Chrome, Edge, Firefox and Electron through `--browser`. The
   `scripts/cross-browser.js` runner detects the installed browsers, runs the matrix and writes
   one report per combination to `cypress/reports/<browser>-<device>/`.
2. **Device emulation:** `--expose device=<name>` applies the viewport and `userAgent` of the
   profile defined in `fixtures/devices.json` to the whole run.
3. **Responsive spec:** goes through every profile and checks the layout. The sidebar must be
   stacked or side by side depending on Bootstrap's `md` breakpoint. It also checks that there
   is no horizontal scroll and that the content stays reachable, and covers the modal, the
   carousel and the forms.
4. **Compatibility spec:** checks support for the input types, the CSS features (3D transforms,
   sticky), the validation and file APIs, the Bootstrap initialization and the icon font.
5. **CI:** `.github/workflows/cypress.yml` runs the browser × device matrix on the official
   `cypress/browsers` image.

> **Safari/WebKit:** Cypress supports it experimentally. To enable it, install
> `playwright-webkit`, add `experimentalWebKitSupport: true` and run with `--browser webkit`.

> **Cross-origin iframe:** reading the `example.com` content requires
> `chromeWebSecurity: false`, which only works in Chromium. That test is skipped automatically in
> Firefox (`{ browser: { family: 'chromium' } }`).

## Reports
After `cypress run`, the HTML report is written to `cypress/reports/index.html`, with the
screenshots of failed tests embedded.
