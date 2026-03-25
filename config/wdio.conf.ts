import type { Options } from '@wdio/types';
import dotenv from 'dotenv';
import path from 'path';

// Cargar variables de entorno
dotenv.config();

export const config: Options.Testrunner = {
  // ====================
  // BrowserStack Configuration
  // ====================
  user: process.env.BROWSERSTACK_USERNAME,
  key: process.env.BROWSERSTACK_ACCESS_KEY,
  hostname: 'hub.browserstack.com',

  // ====================
  // Specs & Features
  // ====================
  specs: [
    path.join(__dirname, '..', 'features', '*.feature')
  ],

  // ====================
  // Capabilities
  // ====================
  capabilities: [
    {
      platformName: 'Android',
      'appium:deviceName': 'Samsung Galaxy S24',
      'appium:platformVersion': '14.0',
      'appium:automationName': 'UiAutomator2',
      'appium:app': 'bs://5537a05d30d79b9b25fab454723b669572fe8a8f',
      'appium:autoGrantPermissions': true,
      'appium:noReset': false,
      'appium:fullReset': false,

      'bstack:options': {
        projectName: 'Patter Mobile Automation',
        buildName: `Android Build - ${new Date().toISOString()}`,
        sessionName: 'Android Test Session',
        debug: true,
        networkLogs: true,
        video: true,
        appiumLogs: true,
        deviceLogs: true,
        local: false,
        timezone: 'UTC'
      }
    }
  ],

  // ====================
  // Test Configurations
  // ====================
  logLevel: 'info',
  bail: 0,
  baseUrl: process.env.BASE_URL || 'https://hub.patter.com',
  waitforTimeout: 120000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,

  // ====================
  // Framework: Cucumber
  // ====================
  framework: 'cucumber',

  reporters: ['spec'],

  cucumberOpts: {
    require: [
      './support/hooks.ts',              // ← AGREGADO: hooks Before/After
      './features/step_definitions/**/*.ts'
    ],
    timeout: 120000,
    ignoreUndefinedDefinitions: false
  },

  // ====================
  // Services
  // ====================
  services: [
    [
      'browserstack',
      {
        browserstackLocal: false,
        opts: {
          forceLocal: false
        }
      }
    ]
  ],

  // ====================
  // Hooks WDIO (sesión general)
  // ====================
  onPrepare: function (config, capabilities) {
    console.log('🚀 Starting Patter Mobile Test Suite');
    console.log('📱 Platform:', process.env.PLATFORM || 'Android');
  },

  onWorkerStart: function (cid, caps, specs, args, execArgv) {
    console.log(`\n📲 Worker ${cid} started`);
  },

  onWorkerEnd: function (cid, exitCode, specs, retries) {
    console.log(`\n✅ Worker ${cid} ended with exit code: ${exitCode}`);
  },

  before: async function (capabilities, specs) {
    console.log('\n🔧 Initializing test session...');
    await driver.setImplicitTimeout(10000);

    if (driver.isAndroid) {
      console.log('📱 Running on Android');
    } else if (driver.isIOS) {
      console.log('📱 Running on iOS');
    }
  },

  after: async function (result, capabilities, specs) {
    console.log('\n🏁 Test session completed');
  },

  onComplete: function (exitCode, config, capabilities, results) {
    console.log('\n✨ All tests completed');
    console.log('📊 Exit code:', exitCode);
  }
};