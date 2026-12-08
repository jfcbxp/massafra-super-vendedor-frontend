import { Cypress } from 'cypress/e2e/fixtures/cypress';

declare module '../../fixtures/pos.html' {
  export default {
    goto: (url: string) => Promise.resolve(true),
    locator: (selector: string) => Cypress.locator(selector),
  };
}