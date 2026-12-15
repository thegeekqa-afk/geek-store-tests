import BasePage from '../BasePage';

const selectors = {
  tooltipTrigger: '[data-bs-toggle="tooltip"]',
  popoverTrigger: '[data-bs-toggle="popover"]',
  tooltip: '.tooltip[role="tooltip"]',
  tooltipInner: '.tooltip .tooltip-inner',
  popover: '.popover[role="tooltip"]',
  popoverHeader: '.popover .popover-header',
  popoverBody: '.popover .popover-body',
};

/**
 * Bootstrap renders tooltips/popovers at the end of <body>, outside the section,
 * so the floating elements are queried globally.
 */
export default class TooltipPopoverPage extends BasePage {
  static selectors = selectors;

  constructor() {
    super('tooltip');
  }

  get tooltipTrigger() {
    return this.find(selectors.tooltipTrigger);
  }

  get popoverTrigger() {
    return this.find(selectors.popoverTrigger);
  }

  get tooltip() {
    return cy.get(selectors.tooltip);
  }

  get tooltipInner() {
    return cy.get(selectors.tooltipInner);
  }

  get popover() {
    return cy.get(selectors.popover);
  }

  get popoverHeader() {
    return cy.get(selectors.popoverHeader);
  }

  get popoverBody() {
    return cy.get(selectors.popoverBody);
  }

  /** Bootstrap maps `mouseenter` to `mouseover` internally. */
  hoverTooltip() {
    this.tooltipTrigger.trigger('mouseover');
    return this;
  }

  unhoverTooltip() {
    this.tooltipTrigger.trigger('mouseout');
    return this;
  }

  focusTooltip() {
    this.tooltipTrigger.focus();
    return this;
  }

  blurTooltip() {
    this.tooltipTrigger.blur();
    return this;
  }

  togglePopover() {
    this.popoverTrigger.click();
    return this;
  }

  shouldNotShowTooltip() {
    cy.get(selectors.tooltip).should('not.exist');
    return this;
  }

  shouldNotShowPopover() {
    cy.get(selectors.popover).should('not.exist');
    return this;
  }
}
