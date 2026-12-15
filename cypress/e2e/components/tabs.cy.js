import { TabsPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Pestañas', { tags: ['@regression', '@components'] }, () => {
  const page = new TabsPage();
  const [home, profile] = ui.tabs;

  beforeEach(() => {
    page.open();
  });

  it('muestra las pestañas disponibles', () => {
    page.tabs.should('have.length', ui.tabs.length);
    page.tabs.each(($tab, index) => expect($tab.text().trim()).to.eq(ui.tabs[index].label));
  });

  it('inicia con la pestaña "Home" activa', { tags: '@smoke' }, () => {
    page.shouldHaveActiveTab(home.label, home.content);
  });

  it('cambia a "Profile" y oculta el contenido de "Home"', { tags: '@smoke' }, () => {
    page.select(profile.label).shouldHaveActiveTab(profile.label, profile.content);
    page.tab(home.label).should('not.have.class', 'active').and('have.attr', 'aria-selected', 'false');
    cy.get('#t1').should('not.be.visible');
  });

  it('permite volver a "Home"', () => {
    page.select(profile.label);
    page.select(home.label).shouldHaveActiveTab(home.label, home.content);
  });

  it('expone roles ARIA de tablist/tab', () => {
    page.tabs.first().parents('ul').should('have.attr', 'role', 'tablist');
    page.tabs.each(($tab) => expect($tab).to.have.attr('role', 'tab'));
  });
});
