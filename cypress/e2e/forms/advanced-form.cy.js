import { AdvancedFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Formulario Avanzado', { tags: ['@regression', '@forms'] }, () => {
  const page = new AdvancedFormPage();
  const { validUser, messages } = data;

  beforeEach(() => {
    page.open();
  });

  context('Estructura', () => {
    it('inicia vacío y sin mensaje de éxito', () => {
      page.shouldBeEmpty();
      page.shouldNotBeSubmitted();
    });

    it('lista los países disponibles con un placeholder', () => {
      page.countryOptions.first().should('have.value', '').and('have.text', 'Elige...');
      page.countryOptions.then(($options) => {
        const countries = Cypress._.map($options.slice(1), 'text');
        expect(countries).to.deep.equal(data.countries);
      });
    });

    it('asocia cada label con su control (for/id)', () => {
      ['adv-name', 'adv-email', 'adv-country'].forEach((id) => {
        cy.get(`label[for="${id}"]`).should('be.visible');
      });
      Object.entries(data.hobbies).forEach(([value, label]) => {
        cy.get(`label[for="adv-hobby-${value}"]`).should('have.text', label);
      });
    });
  });

  context('Envío exitoso', () => {
    it('envía el formulario con datos válidos y lo reinicia', { tags: '@smoke' }, () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.shouldBeEmpty();
    });

    data.countries.forEach((country) => {
      it(`acepta el país "${country}"`, () => {
        page.fillForm({ ...validUser, country }).submit();
        page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      });
    });

    Object.keys(data.hobbies).forEach((hobby) => {
      it(`acepta un único hobby "${hobby}"`, () => {
        page.fillForm({ ...validUser, hobbies: [hobby] }).submit();
        page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      });
    });

    it('acepta todos los hobbies seleccionados', () => {
      page.fillForm({ ...validUser, hobbies: Object.keys(data.hobbies) }).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
    });
  });

  context('Validaciones', () => {
    it('marca todos los campos obligatorios al enviar vacío', { tags: '@smoke' }, () => {
      page.submit();
      page.form.should('have.class', 'was-validated');
      page.shouldNotBeSubmitted();

      page.name.should('match', ':invalid');
      page.email.should('match', ':invalid');
      page.country.should('match', ':invalid');
      page.genderRadios.first().should('match', ':invalid');

      page.feedbackFor('name').should('be.visible').and('have.text', messages.advanced.name);
      page.feedbackFor('email').should('be.visible').and('have.text', messages.advanced.email);
      page.feedbackFor('country').should('be.visible').and('have.text', messages.advanced.country);
      page.hobbiesError.should('be.visible').and('have.text', messages.advanced.hobbies);
    });

    // Negative scenarios built from the valid fixture: one missing field at a time.
    const missingFieldCases = [
      { field: 'name', override: { name: null }, invalid: () => page.name },
      { field: 'email', override: { email: null }, invalid: () => page.email },
      { field: 'country', override: { country: null }, invalid: () => page.country },
      { field: 'gender', override: { gender: null }, invalid: () => page.genderRadios.first() },
    ];

    missingFieldCases.forEach(({ field, override, invalid }) => {
      it(`no envía si falta el campo "${field}"`, () => {
        page.fillForm({ ...validUser, ...override }).submit();
        page.shouldNotBeSubmitted();
        page.form.should('have.class', 'was-validated');
        invalid().should('match', ':invalid');
      });
    });

    it('no envía si no se selecciona ningún hobby', () => {
      page.fillForm({ ...validUser, hobbies: [] }).submit();
      page.shouldNotBeSubmitted();
      page.hobbiesError.should('be.visible').and('have.text', messages.advanced.hobbies);
    });

    data.invalidEmails.forEach((email) => {
      it(`rechaza el email inválido "${email}"`, () => {
        page.fillForm({ ...validUser, email }).submit();
        page.shouldNotBeSubmitted();
        page.email.should('match', ':invalid');
      });
    });

    it('permite corregir los errores y enviar', () => {
      page.submit();
      page.shouldNotBeSubmitted();
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
    });
  });

  context('Controles', () => {
    it('los radios de género son mutuamente excluyentes', () => {
      page.selectGender('M');
      page.gender('M').should('be.checked');
      page.selectGender('F');
      page.gender('F').should('be.checked');
      page.gender('M').should('not.be.checked');
    });

    it('los hobbies permiten selección múltiple y deselección', () => {
      page.checkHobbies(['reading', 'sports']);
      page.hobbies.filter(':checked').should('have.length', 2);
      page.uncheckHobbies(['reading']);
      page.hobbies.filter(':checked').should('have.length', 1);
      page.hobby('sports').should('be.checked');
    });
  });

  context('Cancelar', () => {
    it('limpia todos los campos', () => {
      page.fillForm(validUser).cancel();
      page.shouldBeEmpty();
    });

    it('limpia el estado de validación', () => {
      page.submit();
      page.form.should('have.class', 'was-validated');
      page.cancel();
      page.form.should('not.have.class', 'was-validated');
    });

    it('oculta el mensaje de éxito previo', () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.cancel();
      page.shouldNotBeSubmitted();
    });
  });

  context('Defectos conocidos', { tags: '@bug' }, () => {
    it('no debe mostrar errores de género/hobbies antes de interactuar', () => {
      page.genderError.should('not.be.visible');
      page.hobbiesError.should('not.be.visible');
    });

    it('debe ocultar el error de género tras un envío exitoso', () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.genderError.should('not.be.visible');
    });
  });
});
