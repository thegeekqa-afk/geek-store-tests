import { FileUploadPage, FIXTURE_FILES } from '../../pages';

describe('Carga de Archivos', { tags: ['@regression', '@components'] }, () => {
  const page = new FileUploadPage();

  beforeEach(() => {
    page.open();
  });

  it('acepta selección múltiple', () => {
    page.input.should('be.visible').and('have.attr', 'multiple');
  });

  it('inicia sin archivos seleccionados', () => {
    page.shouldHaveFiles([]);
  });

  it('carga un archivo de texto', { tags: '@smoke' }, () => {
    page.upload(FIXTURE_FILES.text).shouldHaveFiles(['sample.txt']);
  });

  it('carga varios archivos de distintos tipos a la vez', { tags: '@smoke' }, () => {
    page
      .upload([FIXTURE_FILES.text, FIXTURE_FILES.csv, FIXTURE_FILES.json, FIXTURE_FILES.image])
      .shouldHaveFiles(['sample.txt', 'users.csv', 'data.json', 'placeholder.png']);
  });

  it('soporta drag & drop', () => {
    page.upload(FIXTURE_FILES.json, 'drag-drop').shouldHaveFiles(['data.json']);
  });

  it('reemplaza la selección anterior al cargar nuevos archivos', () => {
    page.upload(FIXTURE_FILES.text).shouldHaveFiles(['sample.txt']);
    page.upload(FIXTURE_FILES.csv).shouldHaveFiles(['users.csv']);
  });

  it('expone tamaño y tipo MIME del archivo cargado', () => {
    page.upload(FIXTURE_FILES.image);
    page.input.should(($input) => {
      const [file] = $input[0].files;
      expect(file.type).to.eq('image/png');
      expect(file.size).to.be.greaterThan(0);
    });
  });

  it('dispara el evento change al seleccionar archivos', () => {
    page.input.then(($input) => {
      const onChange = cy.stub().as('onChange');
      $input[0].addEventListener('change', onChange);
    });
    page.upload(FIXTURE_FILES.text);
    cy.get('@onChange').should('have.been.calledOnce');
  });
});
