declare module 'cypress/e2e/fixtures/cypress' {
  interface CypressLocatorAssertions<T extends Locator> {
    toBeVisible(): Cypress.Chainable<T>;
    toBeHidden(): Cypress.Chainable<T>;
    toBeDisabled(): Cypress.Chainable<T>;
    toBeEnabled(): Cypress.Chainable<T>;
    toHaveText(value: string): Cypress.Chainable<T>;
    toHaveCount(n: number): Cypress.Chainable<T>;
    toHaveCSS(property: string, value: string): Cypress.Chainable<T>;
    isDisabled(): boolean;
    isEditable(): boolean;
    isFocused(): boolean;
    isHidden(): boolean;
    isVisible(): boolean;
    isChecked(): boolean;
    isReadonly(): boolean;
    isRequired(): boolean;
    isSelectable(): boolean;
  }

  interface Locator extends CypressLocatorAssertions<Locator> {
    click(options?: { timeout?: number }): Cypress.Chainable<Locator>;
    fill(value: string): Cypress.Chainable<Locator>;
    check(): Cypress.Chainable<Locator>;
    uncheck(): Cypress.Chainable<Locator>;
    type(text: string): Cypress.Chainable<Locator>;
    selectOption(option: string): Cypress.Chainable<Locator>;
    clickAndWait(): Cypress.Chainable<Locator>;
  }

  interface Cypress {
    locator(selector: string): Locator;
  }
}

export {};