import { AdvancedFormPage } from '../../pages';
import data from '../../fixtures/formData.json';

describe('Advanced form', { tags: ['@regression', '@forms'] }, () => {
  const page = new AdvancedFormPage();
  const { validUser, messages } = data;

  beforeEach(() => {
    page.open();
  });

  context('Structure', () => {
    it('starts empty and without a success message', () => {
      page.shouldBeEmpty();
      page.shouldNotBeSubmitted();
    });

    it('lists the available countries with a placeholder option', () => {
      page.countryOptions.first().should('have.value', '').and('have.text', 'Elige...');
      page.countryOptions.then(($options) => {
        const countries = Cypress._.map($options.slice(1), 'text');
        expect(countries).to.deep.equal(data.countries);
      });
    });

    it('associates every label with its control (for/id)', () => {
      ['adv-name', 'adv-email', 'adv-country'].forEach((id) => {
        cy.get(`label[for="${id}"]`).should('be.visible');
      });
      Object.entries(data.hobbies).forEach(([value, label]) => {
        cy.get(`label[for="adv-hobby-${value}"]`).should('have.text', label);
      });
    });
  });

  context('Successful submission', () => {
    it('submits valid data and resets the form', { tags: '@smoke' }, () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.shouldBeEmpty();
    });

    data.countries.forEach((country) => {
      it(`accepts the country "${country}"`, () => {
        page.fillForm({ ...validUser, country }).submit();
        page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      });
    });

    Object.keys(data.hobbies).forEach((hobby) => {
      it(`accepts a single hobby "${hobby}"`, () => {
        page.fillForm({ ...validUser, hobbies: [hobby] }).submit();
        page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      });
    });

    it('accepts all hobbies selected', () => {
      page.fillForm({ ...validUser, hobbies: Object.keys(data.hobbies) }).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
    });
  });

  context('Validation', () => {
    it('flags every required field when submitted empty', { tags: '@smoke' }, () => {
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
      it(`is not submitted when "${field}" is missing`, () => {
        page.fillForm({ ...validUser, ...override }).submit();
        page.shouldNotBeSubmitted();
        page.form.should('have.class', 'was-validated');
        invalid().should('match', ':invalid');
      });
    });

    it('is not submitted when no hobby is selected', () => {
      page.fillForm({ ...validUser, hobbies: [] }).submit();
      page.shouldNotBeSubmitted();
      page.hobbiesError.should('be.visible').and('have.text', messages.advanced.hobbies);
    });

    data.invalidEmails.forEach((email) => {
      it(`rejects the invalid email "${email}"`, () => {
        page.fillForm({ ...validUser, email }).submit();
        page.shouldNotBeSubmitted();
        page.email.should('match', ':invalid');
      });
    });

    it('can be submitted after fixing the errors', () => {
      page.submit();
      page.shouldNotBeSubmitted();
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
    });
  });

  context('Controls', () => {
    it('makes the gender radios mutually exclusive', () => {
      page.selectGender('M');
      page.gender('M').should('be.checked');
      page.selectGender('F');
      page.gender('F').should('be.checked');
      page.gender('M').should('not.be.checked');
    });

    it('allows selecting several hobbies and unselecting them', () => {
      page.checkHobbies(['reading', 'sports']);
      page.hobbies.filter(':checked').should('have.length', 2);
      page.uncheckHobbies(['reading']);
      page.hobbies.filter(':checked').should('have.length', 1);
      page.hobby('sports').should('be.checked');
    });
  });

  context('Cancel', () => {
    it('clears every field', () => {
      page.fillForm(validUser).cancel();
      page.shouldBeEmpty();
    });

    it('clears the validation state', () => {
      page.submit();
      page.form.should('have.class', 'was-validated');
      page.cancel();
      page.form.should('not.have.class', 'was-validated');
    });

    it('hides a previous success message', () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.cancel();
      page.shouldNotBeSubmitted();
    });
  });

  context('Known defects', { tags: '@bug' }, () => {
    it('does not show gender/hobbies errors before any interaction', () => {
      page.genderError.should('not.be.visible');
      page.hobbiesError.should('not.be.visible');
    });

    it('hides the gender error after a successful submission', () => {
      page.fillForm(validUser).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
      page.genderError.should('not.be.visible');
    });

    it('accepts an email containing a space in the local part (BUG-08)', () => {
      page.fillForm({ ...validUser, email: data.invalidEmailWithSpace }).submit();
      page.shouldBeSubmittedSuccessfully(messages.advancedSuccess);
    });
  });
});
