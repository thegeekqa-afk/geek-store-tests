import { FlipCardsPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Text & Multimedia (flip cards)', { tags: ['@regression', '@components'] }, () => {
  const page = new FlipCardsPage();

  beforeEach(() => {
    page.open();
  });

  it('displays the cards with a front image', { tags: '@smoke' }, () => {
    page.cards.should('have.length', ui.flipCards.length);
    page.cards.find('.flip-card-front img').should('have.length', ui.flipCards.length);
  });

  ui.flipCards.forEach((description, index) => {
    it(`flips card ${index + 1} on click and reveals "${description}"`, () => {
      page.shouldNotBeFlipped(index);
      page.flip(index).shouldBeFlipped(index);
      page.card(index).find('.flip-card-back').should('contain.text', description);
    });
  });

  it('returns to its original state on a second click', () => {
    page.flip(0).shouldBeFlipped(0);
    page.flip(0).shouldNotBeFlipped(0);
  });

  it('flips each card independently', () => {
    page.flip(1).shouldBeFlipped(1);
    page.shouldNotBeFlipped(0);
    page.shouldNotBeFlipped(2);
  });

  it('applies a 3D rotation to the flipped card', { tags: '@visual' }, () => {
    page.flip(0);
    page.inner(0).should('have.css', 'transform').and('not.eq', 'none');
  });

  it('reserves layout height for the card content', { tags: '@bug' }, () => {
    page.cards.each(($card) => {
      expect($card.height(), 'flip-card height').to.be.greaterThan(0);
    });
  });
});
