const selectors = {
  root: '#sidebar',
  title: '#sidebar h5',
  links: '#sidebar .sidebar-link',
  linkBySection: (sectionId) => `#sidebar .sidebar-link[data-section="${sectionId}"]`,
};

export default class Sidebar {
  static selectors = selectors;

  get root() {
    return cy.get(selectors.root);
  }

  get title() {
    return cy.get(selectors.title);
  }

  get links() {
    return cy.get(selectors.links);
  }

  link(sectionId) {
    return cy.get(selectors.linkBySection(sectionId));
  }

  /**
   * Navigates to a section through the sidebar (the app is a single page and
   * sections are toggled client-side with the `active` class).
   */
  goTo(sectionId) {
    this.link(sectionId).click();
    cy.get(`#main > section#${sectionId}`).should('have.class', 'active');
    return this;
  }
}
