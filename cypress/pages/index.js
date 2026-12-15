// Single entry point for page objects: specs import from here, so moving/renaming a file
// only requires updating this barrel.
export { default as BasePage } from './BasePage';
export { default as Sidebar } from './components/Sidebar';
export { default as Layout } from './components/Layout';
export { default as AlertBoxPage } from './sections/AlertBoxPage';
export { default as DatePickerPage } from './sections/DatePickerPage';
export { default as IframePage } from './sections/IframePage';
export { default as ModalPage } from './sections/ModalPage';
export { default as CarouselPage } from './sections/CarouselPage';
export { default as AccordionPage } from './sections/AccordionPage';
export { default as TabsPage } from './sections/TabsPage';
export { default as ToastPage } from './sections/ToastPage';
export { default as TooltipPopoverPage } from './sections/TooltipPopoverPage';
export { default as BreadcrumbPage } from './sections/BreadcrumbPage';
export { default as PaginationPage } from './sections/PaginationPage';
export { default as ProgressSliderPage } from './sections/ProgressSliderPage';
export { default as ColorPickerPage } from './sections/ColorPickerPage';
export { default as FileUploadPage, FIXTURE_FILES } from './sections/FileUploadPage';
export { default as SimpleFormPage } from './sections/SimpleFormPage';
export { default as MultiStepFormPage } from './sections/MultiStepFormPage';
export { default as AdvancedFormPage } from './sections/AdvancedFormPage';
export { default as FlipCardsPage } from './sections/FlipCardsPage';
