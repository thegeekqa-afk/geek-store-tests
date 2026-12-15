import { DatePickerPage } from '../../pages';

describe('Date Picker', { tags: ['@regression', '@components'] }, () => {
  const page = new DatePickerPage();

  beforeEach(() => {
    page.open();
  });

  it('renderiza un input nativo de tipo fecha con su label asociado', () => {
    page.input.should('be.visible').and('have.attr', 'type', 'date');
    page.label.should('be.visible').and('contain.text', 'Selecciona una fecha');
  });

  it('es obligatorio: sin valor el campo es inválido', () => {
    page.input.should('have.attr', 'required');
    page.input.should('have.value', '');
    page.input.then(($input) => {
      expect($input[0].validity.valueMissing).to.be.true;
    });
  });

  ['2025-01-01', '2024-02-29', '1999-12-31', '2030-07-15'].forEach((date) => {
    it(`acepta la fecha ${date}`, { tags: date === '2025-01-01' ? '@smoke' : [] }, () => {
      page.selectDate(date).shouldHaveValue(date);
      page.input.then(($input) => {
        expect($input[0].checkValidity()).to.be.true;
      });
    });
  });

  it('permite cambiar una fecha ya seleccionada', () => {
    page.selectDate('2025-05-10').shouldHaveValue('2025-05-10');
    page.selectDate('2026-11-20').shouldHaveValue('2026-11-20');
  });

  it('vuelve a ser inválido al limpiar el valor', () => {
    page.selectDate('2025-05-10');
    page.clear();
    page.input.should('have.value', '').and('match', ':invalid');
  });
});
