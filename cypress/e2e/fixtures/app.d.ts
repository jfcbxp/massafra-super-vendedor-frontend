declare module '../../fixtures/app.html' {
  export default {
    goto: (url: string) => Promise.resolve(true),
    locator: (selector: string) => ({
      toBeVisible: () => Promise.resolve(true),
      toBeHidden: () => Promise.resolve(true),
      toBeDisabled: () => Promise.resolve(true),
      toBeEnabled: () => Promise.resolve(true),
      toHaveText: (text: string) => Promise.resolve(true),
      toHaveCount: (count: number) => Promise.resolve(true),
      toHaveCSS: (property: string, value: string) => Promise.resolve(true),
      click: (options?: any) => Promise.resolve(true),
      fill: (value: string) => Promise.resolve(true),
      check: () => Promise.resolve(true),
      uncheck: () => Promise.resolve(true),
      type: (text: string) => Promise.resolve(true),
      selectOption: (option: string) => Promise.resolve(true),
      clickAndWait: () => Promise.resolve(true),
      isDisabled: () => Promise.resolve(false),
      isEditable: () => Promise.resolve(true),
      isFocused: () => Promise.resolve(false),
      isHidden: () => Promise.resolve(false),
      isVisible: () => Promise.resolve(true),
      isChecked: () => Promise.resolve(false),
      isReadonly: () => Promise.resolve(false),
      isRequired: () => Promise.resolve(false),
      isSelectable: () => Promise.resolve(false),
    }),
  };
}

declare module 'cypress/types/cypress-event-emitter' {
  interface CypressEventEmitter<T> {
    intercept: (options: any) => any;
    visit: (url: string) => any;
    get: (selector: string) => any;
    contains: (selector: string, text: string) => any;
    should: (matcher: any) => any;
    click: () => any;
    type: (text: string) => any;
    typeWithDelay: (text: string) => any;
    scrollIntoView: () => any;
    triggerEvent: (eventName: string) => any;
    clear: () => any;
    wait: (ms: number) => any;
    then: (fn: any) => any;
    thenWithRetry: (fn: any, retries: number) => any;
    thenWithTimeout: (fn: any, timeout: number) => any;
    getRoot: () => any;
    getFrame: (indexOrName: number | string) => any;
    getCookie: (name: string) => any;
    setCookie: (name: string, value: string) => any;
    clearCookies: () => any;
    request: (options: any) => any;
    register: (alias: string, fn: any) => void;
    log: () => any;
    screenshot: () => any;
    video: () => any;
    log: () => any;
    clearLog: () => void;
    on: (eventName: string, callback: any) => void;
    off: (eventName: string, callback: any) => void;
    then: (fn: any) => any;
    thenWithRetry: (fn: any, retries: number) => any;
    thenWithTimeout: (fn: any, timeout: number) => any;
    get: (selector: string) => any;
    getVisible: () => any;
    getEnabled: () => any;
    getDisabled: () => any;
    getFocused: () => any;
    getHidden: () => any;
    getVisible: () => any;
    getSelected: () => any;
    getSelectedOption: () => any;
    getSelectedOptions: () => any;
    getSelectedText: () => any;
    getSelectedTexts: () => any;
    getSelectedValues: () => any;
    getSelectedValues: () => any;
    getSelectedText: () => any;
    getSelectedTexts: () => any;
    getSelectedValue: () => any;
    getSelectedValues: () => any;
    getSelectedText: () => any;
    getSelectedTexts: () => any;
    getSelectedOption: () => any;
    getSelectedOptions: () => any;
    getSelectedValue: () => any;
    getSelectedValues: () => any;
    getSelectedText: () => any;
    getSelectedTexts: () => any;
    getSelectedValue: () => any;
    getSelectedValues: () => any;
    getSelectedOption: () => any;
    getSelectedOptions: () => any;
    getSelectedText: () => any;
    getSelectedTexts: () => any;
    getSelectedValue: () => any;
    getSelectedValues: () => any;
  }
}