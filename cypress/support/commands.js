/**
 * Custom commands shared by every spec.
 * Keep them generic: anything that knows about a specific section belongs in a page object.
 */

const DISABLE_ANIMATIONS_CSS = `
  *, *::before, *::after {
    transition-duration: 0s !important;
    transition-delay: 0s !important;
    animation-duration: 0s !important;
    animation-delay: 0s !important;
  }
`;

/**
 * Serves the random picsum.photos images from a local fixture so tests do not depend
 * on a third-party CDN (speed + determinism). The <img> elements are still rendered.
 */
Cypress.Commands.add('stubThirdPartyImages', () => {
  cy.intercept({ method: 'GET', hostname: 'picsum.photos' }, { fixture: 'files/placeholder.png' }).as(
    'thirdPartyImage',
  );
});

/**
 * Opens the application in a deterministic state.
 * @param {object} [options]
 * @param {boolean} [options.animations=false] keep CSS transitions (needed only for visual checks)
 * @param {boolean} [options.stubImages=true] serve third-party images from fixtures
 * @param {(win: Window) => void} [options.onBeforeLoad] extra hook, e.g. to emulate navigator props
 */
Cypress.Commands.add('visitApp', (options = {}) => {
  const { animations = false, stubImages = true, onBeforeLoad } = options;

  if (stubImages) cy.stubThirdPartyImages();

  cy.visit('/', {
    onBeforeLoad(win) {
      if (onBeforeLoad) onBeforeLoad(win);
    },
    onLoad(win) {
      if (!animations) {
        const style = win.document.createElement('style');
        style.setAttribute('data-test-style', 'disable-animations');
        style.innerHTML = DISABLE_ANIMATIONS_CSS;
        win.document.head.appendChild(style);
      }
    },
  });

  // The app wires all its behaviour on DOMContentLoaded after Bootstrap loads from the CDN.
  cy.window({ log: false }).its('bootstrap').should('exist');
});

/**
 * Yields the <body> of an iframe once its document has loaded.
 * Works for cross-origin frames only in Chromium browsers with `chromeWebSecurity: false`.
 */
Cypress.Commands.add('getIframeBody', (selector) => {
  return cy
    .get(selector, { log: false })
    .its('0.contentDocument.body', { log: false })
    .should('not.be.empty')
    .then(cy.wrap);
});

/**
 * Asserts the page has no horizontal overflow (a common responsive defect).
 */
Cypress.Commands.add('assertNoHorizontalScroll', () => {
  cy.document().then((doc) => {
    const { scrollWidth, clientWidth } = doc.documentElement;
    expect(scrollWidth, 'document scrollWidth <= clientWidth').to.be.at.most(clientWidth);
  });
});
