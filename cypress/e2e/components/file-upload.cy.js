import { FileUploadPage, FIXTURE_FILES } from '../../pages';

describe('File Upload', { tags: ['@regression', '@components'] }, () => {
  const page = new FileUploadPage();

  beforeEach(() => {
    page.open();
  });

  it('accepts multiple selection', () => {
    page.input.should('be.visible').and('have.attr', 'multiple');
  });

  it('starts with no files selected', () => {
    page.shouldHaveFiles([]);
  });

  it('uploads a text file', { tags: '@smoke' }, () => {
    page.upload(FIXTURE_FILES.text).shouldHaveFiles(['sample.txt']);
  });

  it('uploads several files of different types at once', { tags: '@smoke' }, () => {
    page
      .upload([FIXTURE_FILES.text, FIXTURE_FILES.csv, FIXTURE_FILES.json, FIXTURE_FILES.image])
      .shouldHaveFiles(['sample.txt', 'users.csv', 'data.json', 'placeholder.png']);
  });

  it('supports drag & drop', () => {
    page.upload(FIXTURE_FILES.json, 'drag-drop').shouldHaveFiles(['data.json']);
  });

  it('replaces the previous selection when new files are chosen', () => {
    page.upload(FIXTURE_FILES.text).shouldHaveFiles(['sample.txt']);
    page.upload(FIXTURE_FILES.csv).shouldHaveFiles(['users.csv']);
  });

  it('exposes the size and MIME type of the uploaded file', () => {
    page.upload(FIXTURE_FILES.image);
    page.input.should(($input) => {
      const [file] = $input[0].files;
      expect(file.type).to.eq('image/png');
      expect(file.size).to.be.greaterThan(0);
    });
  });

  it('fires the change event when files are selected', () => {
    page.input.then(($input) => {
      const onChange = cy.stub().as('onChange');
      $input[0].addEventListener('change', onChange);
    });
    page.upload(FIXTURE_FILES.text);
    cy.get('@onChange').should('have.been.calledOnce');
  });
});
