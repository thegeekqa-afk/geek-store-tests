import { FlipCardsPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Texto & Multimedia (flip cards)', { tags: ['@regression', '@components'] }, () => {
  const page = new FlipCardsPage();

  beforeEach(() => {
    page.open();
  });

  it('muestra las tarjetas con imagen frontal', { tags: '@smoke' }, () => {
    page.cards.should('have.length', ui.flipCards.length);
    page.cards.find('.flip-card-front img').should('have.length', ui.flipCards.length);
  });

  ui.flipCards.forEach((description, index) => {
    it(`la tarjeta ${index + 1} se voltea al hacer clic y muestra "${description}"`, () => {
      page.shouldNotBeFlipped(index);
      page.flip(index).shouldBeFlipped(index);
      page.card(index).find('.flip-card-back').should('contain.text', description);
    });
  });

  it('vuelve a su estado original con un segundo clic', () => {
    page.flip(0).shouldBeFlipped(0);
    page.flip(0).shouldNotBeFlipped(0);
  });

  it('cada tarjeta se voltea de forma independiente', () => {
    page.flip(1).shouldBeFlipped(1);
    page.shouldNotBeFlipped(0);
    page.shouldNotBeFlipped(2);
  });

  it('aplica la rotación 3D a la tarjeta volteada', { tags: '@visual' }, () => {
    page.flip(0);
    page.card(0)
      .find('.flip-card-inner')
      .should('have.css', 'transform')
      .and('not.eq', 'none');
  });
});
