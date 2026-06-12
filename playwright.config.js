// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config =({
  testDir: './tests',
  timeout: 40 *1000, //global timeout
  expect: {
    timeout: 40 *1000, //expect 4s timeout
  },

  reporter : 'html',

  use: {

    browserName : 'chromium',
    headless : false,
    args: ['--disable-http2'] //Launch browser with the flag to force HTTP/1.1 fallback as I got error net::ERR_HTTP2_PROTOCOL_ERROR
  }  

});

module.exports = config