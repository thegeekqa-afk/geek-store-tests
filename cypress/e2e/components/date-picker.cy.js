import { DatePickerPage } from '../../pages';

describe('Date Picker', { tags: ['@regression', '@components'] }, () => {
  const page = new DatePickerPage();

  beforeEach(() => {
    page.open();
  });

  it('renders a native date input with its associated label', () => {
    page.input.should('be.visible').and('have.attr', 'type', 'date');
    page.label.should('be.visible').and('contain.text', 'Selecciona una fecha');
  });

  it('is required: the field is invalid while empty', () => {
    page.input.should('have.attr', 'required');
    page.input.should('have.value', '');
    page.input.then(($input) => {
      expect($input[0].validity.valueMissing).to.be.true;
    });
  });

  ['2025-01-01', '2024-02-29', '1999-12-31', '2030-07-15'].forEach((date) => {
    it(`accepts the date ${date}`, { tags: date === '2025-01-01' ? '@smoke' : [] }, () => {
      page.selectDate(date).shouldHaveValue(date);
      page.input.then(($input) => {
        expect($input[0].checkValidity()).to.be.true;
      });
    });
  });

  it('allows changing an already selected date', () => {
    page.selectDate('2025-05-10').shouldHaveValue('2025-05-10');
    page.selectDate('2026-11-20').shouldHaveValue('2026-11-20');
  });

  it('becomes invalid again when the value is cleared', () => {
    page.selectDate('2025-05-10');
    page.clear();
    page.input.should('have.value', '').and('match', ':invalid');
  });
});
