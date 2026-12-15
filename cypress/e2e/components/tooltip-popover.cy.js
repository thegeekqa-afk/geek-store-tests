import { TooltipPopoverPage } from '../../pages';
import ui from '../../fixtures/uiContent.json';

describe('Tooltip / Popover', { tags: ['@regression', '@components'] }, () => {
  const page = new TooltipPopoverPage();

  beforeEach(() => {
    page.open();
  });

  context('Tooltip', () => {
    it('no se muestra inicialmente', () => {
      page.shouldNotShowTooltip();
    });

    it('se muestra al pasar el mouse con el texto esperado', { tags: '@smoke' }, () => {
      page.hoverTooltip();
      page.tooltip.should('be.visible');
      page.tooltipInner.should('have.text', ui.tooltip);
    });

    it('se oculta al retirar el mouse', () => {
      page.hoverTooltip();
      page.tooltip.should('be.visible');
      page.unhoverTooltip().shouldNotShowTooltip();
    });

    it('es accesible por teclado: aparece con focus y desaparece con blur', () => {
      page.focusTooltip();
      page.tooltipInner.should('have.text', ui.tooltip);
      page.blurTooltip().shouldNotShowTooltip();
    });

    it('vincula el tooltip al botón mediante aria-describedby', () => {
      page.hoverTooltip();
      page.tooltip.invoke('attr', 'id').then((id) => {
        page.tooltipTrigger.should('have.attr', 'aria-describedby', id);
      });
    });
  });

  context('Popover', () => {
    it('no se muestra inicialmente', () => {
      page.shouldNotShowPopover();
    });

    it('se muestra al hacer clic con título y contenido', { tags: '@smoke' }, () => {
      page.togglePopover();
      page.popover.should('be.visible');
      page.popoverHeader.should('have.text', ui.popover.title);
      page.popoverBody.should('have.text', ui.popover.body);
    });

    it('se oculta al hacer clic nuevamente en el botón', () => {
      page.togglePopover();
      page.popover.should('be.visible');
      page.togglePopover().shouldNotShowPopover();
    });
  });
});
