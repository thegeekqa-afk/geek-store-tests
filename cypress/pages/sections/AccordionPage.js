import BasePage from '../BasePage';

const selectors = {
  items: '#acc .accordion-item',
  buttons: '#acc .accordion-button',
  panels: '#acc .accordion-collapse',
  openPanels: '#acc .accordion-collapse.show',
};

export default class AccordionPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('accordion');
  }

  get items() {
    return cy.get(selectors.items);
  }

  get buttons() {
    return cy.get(selectors.buttons);
  }

  get panels() {
    return cy.get(selectors.panels);
  }

  get openPanels() {
    return cy.get(selectors.openPanels);
  }

  button(title) {
    return cy.contains(selectors.buttons, title);
  }

  panel(index) {
    return this.panels.eq(index);
  }

  toggle(title) {
    this.button(title).click();
    return this;
  }

  shouldBeExpanded(index) {
    this.panel(index).should('have.class', 'show').and('be.visible');
    this.buttons.eq(index).should('not.have.class', 'collapsed');
    return this;
  }

  shouldBeCollapsed(index) {
    this.panel(index).should('not.have.class', 'show').and('not.be.visible');
    this.buttons.eq(index).should('have.class', 'collapsed');
    return this;
  }
}
