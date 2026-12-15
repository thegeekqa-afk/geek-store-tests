import BasePage from '../BasePage';

const selectors = {
  cards: '.flip-card',
  inner: '.flip-card-inner',
  front: '.flip-card-front',
  back: '.flip-card-back',
};

/** "Texto & Multimedia" section: cards that flip on click. */
export default class FlipCardsPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('random');
  }

  get cards() {
    return this.find(selectors.cards);
  }

  card(index) {
    return this.cards.eq(index);
  }

  flip(index) {
    this.card(index).click();
    return this;
  }

  shouldBeFlipped(index) {
    this.card(index).find(selectors.inner).should('have.class', 'flipped');
    return this;
  }

  shouldNotBeFlipped(index) {
    this.card(index).find(selectors.inner).should('not.have.class', 'flipped');
    return this;
  }
}
