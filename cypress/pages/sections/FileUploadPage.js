import BasePage from '../BasePage';

const selectors = {
  input: 'input[type="file"]',
};

export const FIXTURE_FILES = {
  text: 'cypress/fixtures/files/sample.txt',
  csv: 'cypress/fixtures/files/users.csv',
  json: 'cypress/fixtures/files/data.json',
  image: 'cypress/fixtures/files/placeholder.png',
};

export default class FileUploadPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('fileupload');
  }

  get input() {
    return this.find(selectors.input);
  }

  /**
   * @param {string|string[]} files paths relative to the project root
   * @param {'select'|'drag-drop'} [action='select']
   */
  upload(files, action = 'select') {
    this.input.selectFile(files, { action });
    return this;
  }

  clear() {
    this.input.selectFile([], { force: true });
    return this;
  }

  shouldHaveFiles(fileNames) {
    this.input.should(($input) => {
      const names = Array.from($input[0].files).map((f) => f.name);
      expect(names).to.deep.equal(fileNames);
    });
    return this;
  }
}
