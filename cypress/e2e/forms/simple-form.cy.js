import { SimpleFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Simple form', { tags: ['@regression', '@forms'] }, () => {
  const page = new SimpleFormPage();

  beforeEach(() => {
    page.open();
  });

  it('disables native validation (novalidate) and relies on Bootstrap validation', () => {
    page.form.should('have.attr', 'novalidate');
    page.email.should('have.attr', 'type', 'email').and('have.attr', 'required');
  });

  it('shows no errors before submitting', () => {
    page.form.should('not.have.class', 'was-validated');
    page.feedback.should('not.be.visible');
  });

  it('shows an error when submitting an empty email', { tags: '@smoke' }, () => {
    page.submit().shouldShowValidationError();
    page.feedback.should('have.text', data.messages.simpleEmailInvalid);
  });

  data.invalidEmails.forEach((email) => {
    it(`rejects the invalid email "${email}"`, () => {
      page.fillEmail(email).submit().shouldShowValidationError();
    });
  });

  data.validEmails.forEach((email) => {
    it(`accepts the valid email "${email}" and submits the form`, { tags: '@smoke' }, () => {
      // A valid submit performs a native form submission that unloads the page.
      cy.on('window:before:unload', cy.stub().as('unload'));
      page.fillEmail(email);
      page.email.should('match', ':valid');
      page.submit();
      cy.get('@unload').should('have.been.calledOnce');
      page.layout.shouldDisplayOnly('alertbox');
    });
  });

  it('clears the error once the email is fixed', () => {
    page.fillEmail('invalid').submit().shouldShowValidationError();
    page.fillEmail('valid@geekqa.net');
    page.email.should('match', ':valid');
    page.feedback.should('not.be.visible');
  });

  context('Known defects', { tags: '@bug' }, () => {
    it('accepts an email containing a space in the local part (BUG-08)', () => {
      // A space in the local part should fail HTML5 email validation but doesn't; see BUGS.md.
      cy.on('window:before:unload', cy.stub().as('unload'));
      page.fillEmail(data.invalidEmailWithSpace);
      page.email.should('match', ':valid');
      page.submit();
      cy.get('@unload').should('have.been.calledOnce');
    });
  });
});
