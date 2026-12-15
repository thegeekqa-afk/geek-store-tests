import BasePage from '../BasePage';

const selectors = {
  nav: 'nav',
  list: 'ol.breadcrumb',
  items: '.breadcrumb-item',
  links: '.breadcrumb-item a',
  activeItem: '.breadcrumb-item.active',
};

export default class BreadcrumbPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('breadcrumb');
  }

  get nav() {
    return this.find(selectors.nav);
  }

  get items() {
    return this.find(selectors.items);
  }

  get links() {
    return this.find(selectors.links);
  }

  get activeItem() {
    return this.find(selectors.activeItem);
  }

  clickItem(label) {
    this.section.contains(selectors.links, label).click();
    return this;
  }
}
