import { defineConfig } from 'cypress';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:8081',
    viewportWidth: 1280,
    viewportHeight: 720,
    supportFile: false,
    env: {
      env: 'web',
    },
    specPattern: 'cypress/e2e/**/*.cy.ts',
    retries: {
      runMode: 2,
      openMode: 0,
    },
    defaultCommandTimeout: 10000,
    video: true,
    screenshotOnRunFailure: true,
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser: any = {}, launchOptions: any) => {
        if (browser.name === 'chrome' && browser.isHeadless) {
          launchOptions.args.push('--disable-gpu');
        }
        return launchOptions;
      });

      try {
        const mocksPath = path.join(process.cwd(), 'cypress/e2e/fixtures/mocks.js');
        fs.readFileSync(mocksPath, 'utf8');
        console.log('Mock file loaded successfully.');
      } catch (e) {
        console.log('Nenhum arquivo de mocks encontrado. Rodando sem mocks.');
      }

      return config;
    },
  },
});
