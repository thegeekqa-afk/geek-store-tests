import BasePage from '../BasePage';

const selectors = {
  tabs: '.nav-tabs .nav-link',
  panes: '.tab-content .tab-pane',
};

export default class TabsPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('tabs');
  }

  get tabs() {
    return this.find(selectors.tabs);
  }

  get panes() {
    return this.find(selectors.panes);
  }

  tab(label) {
    return this.section.contains(selectors.tabs, label);
  }

  select(label) {
    this.tab(label).click();
    return this;
  }

  shouldHaveActiveTab(label, content) {
    this.tab(label).should('have.class', 'active').and('have.attr', 'aria-selected', 'true');
    this.find(`${selectors.panes}.active`)
      .should('have.length', 1)
      .and('be.visible')
      .and('have.text', content);
    return this;
  }
}
