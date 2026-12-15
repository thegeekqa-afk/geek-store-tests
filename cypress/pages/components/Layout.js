const selectors = {
  header: 'header',
  headerTitle: 'header h1',
  headerSubtitle: 'header .lead',
  footer: 'footer',
  main: '#main',
  sections: '#main > section',
  activeSections: '#main > section.active',
};

/** Global page chrome: header, footer and the main container that hosts the sections. */
export default class Layout {
  static selectors = selectors;

  get header() {
    return cy.get(selectors.header);
  }

  get headerTitle() {
    return cy.get(selectors.headerTitle);
  }

  get headerSubtitle() {
    return cy.get(selectors.headerSubtitle);
  }

  get footer() {
    return cy.get(selectors.footer);
  }

  get main() {
    return cy.get(selectors.main);
  }

  get sections() {
    return cy.get(selectors.sections);
  }

  get activeSections() {
    return cy.get(selectors.activeSections);
  }

  /** Exactly one section must be displayed at a time and it must be `sectionId`. */
  shouldDisplayOnly(sectionId) {
    this.activeSections.should('have.length', 1).and('have.id', sectionId);
    this.sections.filter(':visible').should('have.length', 1).and('have.id', sectionId);
    return this;
  }
}
