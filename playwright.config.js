import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './pw-tests',                              // dónde buscar los tests
  use: {
    baseURL: 'https://the-internet.herokuapp.com',    // permite goto('/login')
    headless: true,                                   // false para ver el navegador
  },
});