import { TabsPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Tabs', { tags: ['@regression', '@components'] }, () => {
  const page = new TabsPage();
  const [home, profile] = ui.tabs;

  beforeEach(() => {
    page.open();
  });

  it('displays the available tabs', () => {
    page.tabs.should('have.length', ui.tabs.length);
    page.tabs.each(($tab, index) => expect($tab.text().trim()).to.eq(ui.tabs[index].label));
  });

  it('starts with the "Home" tab active', { tags: '@smoke' }, () => {
    page.shouldHaveActiveTab(home.label, home.content);
  });

  it('switches to "Profile" and hides the "Home" content', { tags: '@smoke' }, () => {
    page.select(profile.label).shouldHaveActiveTab(profile.label, profile.content);
    page.tab(home.label).should('not.have.class', 'active').and('have.attr', 'aria-selected', 'false');
    cy.get('#t1').should('not.be.visible');
  });

  it('allows switching back to "Home"', () => {
    page.select(profile.label);
    page.select(home.label).shouldHaveActiveTab(home.label, home.content);
  });

  it('exposes tablist/tab ARIA roles', () => {
    page.tabs.first().parents('ul').should('have.attr', 'role', 'tablist');
    page.tabs.each(($tab) => expect($tab).to.have.attr('role', 'tab'));
  });
});
