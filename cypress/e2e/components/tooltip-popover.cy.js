import { TooltipPopoverPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Tooltip / Popover', { tags: ['@regression', '@components'] }, () => {
  const page = new TooltipPopoverPage();

  beforeEach(() => {
    page.open();
  });

  context('Tooltip', () => {
    it('is not displayed initially', () => {
      page.shouldNotShowTooltip();
    });

    it('shows the expected text on mouse hover', { tags: '@smoke' }, () => {
      page.hoverTooltip();
      page.tooltip.should('be.visible');
      page.tooltipInner.should('have.text', ui.tooltip);
    });

    it('hides when the mouse leaves', () => {
      page.hoverTooltip();
      page.tooltip.should('be.visible');
      page.unhoverTooltip().shouldNotShowTooltip();
    });

    it('is keyboard accessible: appears on focus and disappears on blur', () => {
      page.focusTooltip();
      page.tooltipInner.should('have.text', ui.tooltip);
      page.blurTooltip().shouldNotShowTooltip();
    });

    it('links the tooltip to its trigger through aria-describedby', () => {
      page.hoverTooltip();
      page.tooltip.invoke('attr', 'id').then((id) => {
        page.tooltipTrigger.should('have.attr', 'aria-describedby', id);
      });
    });
  });

  context('Popover', () => {
    it('is not displayed initially', () => {
      page.shouldNotShowPopover();
    });

    it('shows title and content on click', { tags: '@smoke' }, () => {
      page.togglePopover();
      page.popover.should('be.visible');
      page.popoverHeader.should('have.text', ui.popover.title);
      page.popoverBody.should('have.text', ui.popover.body);
    });

    it('hides when the trigger is clicked again', () => {
      page.togglePopover();
      page.popover.should('be.visible');
      page.togglePopover().shouldNotShowPopover();
    });
  });
});
