import BasePage from '../BasePage';

const selectors = {
  openButton: '[data-bs-target="#exampleModal"]',
  modal: '#exampleModal',
  title: '#exampleModal .modal-title',
  body: '#exampleModal .modal-body',
  image: '#exampleModal .modal-body img',
  closeIcon: '#exampleModal .modal-header .btn-close',
  closeButton: '#exampleModal .modal-footer .btn-secondary',
  saveButton: '#exampleModal .modal-footer .btn-primary',
  backdrop: '.modal-backdrop',
};

export default class ModalPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('modal');
  }

  get openButton() {
    return this.find(selectors.openButton);
  }

  get modal() {
    return cy.get(selectors.modal);
  }

  get title() {
    return cy.get(selectors.title);
  }

  get body() {
    return cy.get(selectors.body);
  }

  get image() {
    return cy.get(selectors.image);
  }

  get backdrop() {
    return cy.get(selectors.backdrop);
  }

  openModal() {
    this.openButton.click();
    this.shouldBeOpen();
    return this;
  }

  closeWithIcon() {
    cy.get(selectors.closeIcon).click();
    return this;
  }

  closeWithButton() {
    cy.get(selectors.closeButton).click();
    return this;
  }

  closeWithEscape() {
    this.modal.type('{esc}');
    return this;
  }

  closeWithBackdropClick() {
    // The .modal element covers the viewport; clicking outside .modal-dialog hits the backdrop area.
    this.modal.click('topLeft');
    return this;
  }

  save() {
    cy.get(selectors.saveButton).click();
    return this;
  }

  shouldBeOpen() {
    this.modal.should('have.class', 'show').and('be.visible').and('have.attr', 'aria-modal', 'true');
    cy.get('body').should('have.class', 'modal-open');
    return this;
  }

  shouldBeClosed() {
    this.modal.should('not.have.class', 'show').and('not.be.visible');
    cy.get(selectors.backdrop).should('not.exist');
    cy.get('body').should('not.have.class', 'modal-open');
    return this;
  }
}
