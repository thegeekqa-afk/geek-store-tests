import { MultiStepFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Multi-step form', { tags: ['@regression', '@forms'] }, () => {
  const page = new MultiStepFormPage();
  const { name, email } = data.validUser;

  beforeEach(() => {
    page.open();
  });

  it('starts on step 1', () => {
    page.shouldBeOnStep(1);
    page.step(1).find('h5').should('have.text', 'Paso 1: Datos');
    page.name.should('have.attr', 'placeholder', 'Nombre');
  });

  it('moves from step 1 to step 2', () => {
    page.fillName(name).nextFromStep1().shouldBeOnStep(2);
    page.step(2).find('h5').should('have.text', 'Paso 2: Contacto');
  });

  it('shows a summary of the entered data on step 3', { tags: '@smoke' }, () => {
    page.completeUntilConfirmation({ name, email });
    page.summary.should('have.text', `Nombre: ${name}, Email: ${email}`);
  });

  it('keeps the data when navigating back', () => {
    page.completeUntilConfirmation({ name, email });
    page.backFromStep3().shouldBeOnStep(2);
    page.email.should('have.value', email);
    page.backFromStep2().shouldBeOnStep(1);
    page.name.should('have.value', name);
  });

  it('updates the summary when the data is edited', () => {
    page.completeUntilConfirmation({ name, email });
    page.backFromStep3();
    page.fillEmail('new@geekqa.net').nextFromStep2();
    page.summary.should('have.text', `Nombre: ${name}, Email: new@geekqa.net`);
  });

  it('submits the form, notifies the user and resets to step 1', { tags: '@smoke' }, () => {
    // The app uses window.alert(); Cypress auto-accepts it and the stub captures the message.
    cy.on('window:alert', cy.stub().as('alert'));

    page.completeUntilConfirmation({ name, email });
    page.submit();

    cy.get('@alert').should('have.been.calledOnceWith', data.messages.multistepSubmitted);
    page.shouldBeOnStep(1);
    page.name.should('have.value', '');
    page.email.should('have.value', '');
  });

  context('Known defects', { tags: '@bug' }, () => {
    it('displays only the active step', () => {
      page.shouldOnlyDisplayStep(1);
      page.fillName(name).nextFromStep1();
      page.shouldOnlyDisplayStep(2);
    });

    it('does not move to step 2 with an empty name (required field)', () => {
      page.nextFromStep1();
      page.shouldBeOnStep(1);
    });

    it('does not move to step 3 with an invalid email', () => {
      page.fillName(name).nextFromStep1();
      page.fillEmail('not-an-email').nextFromStep2();
      page.shouldBeOnStep(2);
    });
  });
});
