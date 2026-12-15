import { SimpleFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Formulario Simple', { tags: ['@regression', '@forms'] }, () => {
  const page = new SimpleFormPage();

  beforeEach(() => {
    page.open();
  });

  it('desactiva la validación nativa (novalidate) y usa la de Bootstrap', () => {
    page.form.should('have.attr', 'novalidate');
    page.email.should('have.attr', 'type', 'email').and('have.attr', 'required');
  });

  it('no muestra errores antes de enviar', () => {
    page.form.should('not.have.class', 'was-validated');
    page.feedback.should('not.be.visible');
  });

  it('muestra error al enviar el email vacío', { tags: '@smoke' }, () => {
    page.submit().shouldShowValidationError();
    page.feedback.should('have.text', data.messages.simpleEmailInvalid);
  });

  data.invalidEmails.forEach((email) => {
    it(`rechaza el email inválido "${email}"`, () => {
      page.fillEmail(email).submit().shouldShowValidationError();
    });
  });

  data.validEmails.forEach((email) => {
    it(`acepta el email válido "${email}" y envía el formulario`, { tags: '@smoke' }, () => {
      // A valid submit performs a real (native) form submission that reloads the page.
      // A marker on window proves the document was replaced.
      cy.window().then((win) => {
        win.__beforeSubmit = true;
      });
      page.fillEmail(email);
      page.email.should('match', ':valid');
      page.submit();
      cy.window().its('__beforeSubmit').should('be.undefined');
      page.layout.shouldDisplayOnly('alertbox');
    });
  });

  it('el error desaparece al corregir el email', () => {
    page.fillEmail('invalido').submit().shouldShowValidationError();
    page.fillEmail('valido@geekqa.net');
    page.email.should('match', ':valid');
    page.feedback.should('not.be.visible');
  });
});
