import { MultiStepFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Formulario Paso a Paso', { tags: ['@regression', '@forms'] }, () => {
  const page = new MultiStepFormPage();
  const { name, email } = data.validUser;

  beforeEach(() => {
    page.open();
  });

  it('inicia en el paso 1', () => {
    page.shouldBeOnStep(1);
    page.step(1).find('h5').should('have.text', 'Paso 1: Datos');
    page.name.should('have.attr', 'placeholder', 'Nombre');
  });

  it('avanza del paso 1 al paso 2', () => {
    page.fillName(name).nextFromStep1().shouldBeOnStep(2);
    page.step(2).find('h5').should('have.text', 'Paso 2: Contacto');
  });

  it('muestra el resumen con los datos ingresados en el paso 3', { tags: '@smoke' }, () => {
    page.completeUntilConfirmation({ name, email });
    page.summary.should('have.text', `Nombre: ${name}, Email: ${email}`);
  });

  it('conserva los datos al navegar hacia atrás', () => {
    page.completeUntilConfirmation({ name, email });
    page.backFromStep3().shouldBeOnStep(2);
    page.email.should('have.value', email);
    page.backFromStep2().shouldBeOnStep(1);
    page.name.should('have.value', name);
  });

  it('actualiza el resumen si se editan los datos', () => {
    page.completeUntilConfirmation({ name, email });
    page.backFromStep3();
    page.fillEmail('nuevo@geekqa.net').nextFromStep2();
    page.summary.should('have.text', `Nombre: ${name}, Email: nuevo@geekqa.net`);
  });

  it('envía el formulario, notifica y reinicia al paso 1', { tags: '@smoke' }, () => {
    // The app uses window.alert(); Cypress auto-accepts it, the stub lets us assert the message.
    cy.on('window:alert', cy.stub().as('alert'));

    page.completeUntilConfirmation({ name, email });
    page.submit();

    cy.get('@alert').should('have.been.calledOnceWith', data.messages.multistepSubmitted);
    page.shouldBeOnStep(1);
    page.name.should('have.value', '');
    page.email.should('have.value', '');
  });

  context('Defectos conocidos', { tags: '@bug' }, () => {
    it('solo debe mostrar el paso activo', () => {
      page.shouldOnlyDisplayStep(1);
      page.fillName(name).nextFromStep1();
      page.shouldOnlyDisplayStep(2);
    });

    it('no debe avanzar al paso 2 con el nombre vacío (campo required)', () => {
      page.nextFromStep1();
      page.shouldBeOnStep(1);
    });

    it('no debe avanzar al paso 3 con un email inválido', () => {
      page.fillName(name).nextFromStep1();
      page.fillEmail('no-es-un-email').nextFromStep2();
      page.shouldBeOnStep(2);
    });
  });
});
