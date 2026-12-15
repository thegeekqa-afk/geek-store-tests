import Sidebar from './components/Sidebar';
import Layout from './components/Layout';

/**
 * Base class for every section of the single-page app.
 * A section page only needs to declare its `sectionId` and its own selectors.
 */
export default class BasePage {
  /** @param {string} sectionId id of the <section> element inside #main */
  constructor(sectionId) {
    this.sectionId = sectionId;
    this.sidebar = new Sidebar();
    this.layout = new Layout();
  }

  get section() {
    return cy.get(`#main > section#${this.sectionId}`);
  }

  get heading() {
    return this.section.children('h2');
  }

  /** Scoped lookup inside the current section: keeps selectors short and collision-free. */
  find(selector, options) {
    return this.section.find(selector, options);
  }

  /**
   * Opens the app and navigates to this section.
   * @param {object} [visitOptions] forwarded to cy.visitApp
   */
  open(visitOptions) {
    cy.visitApp(visitOptions);
    if (this.sectionId) {
      this.sidebar.goTo(this.sectionId);
      this.shouldBeDisplayed();
    }
    return this;
  }

  shouldBeDisplayed() {
    this.section.should('have.class', 'active').and('be.visible');
    return this;
  }
}
