import { Before, After } from '@wdio/cucumber-framework';
import { browser, driver } from '@wdio/globals';

const APP_ID = 'com.btiladg';

// ─────────────────────────────────────────────
// Antes de CADA escenario → reiniciar app
// ─────────────────────────────────────────────
Before(async function (scenario) {
  const scenarioName = scenario.pickle.name;
  console.log(`\n🔄 Reiniciando app para: "${scenarioName}"`);

  try {
    await driver.terminateApp(APP_ID, {});
    console.log('✅ App terminada');
  } catch (e) {
    console.log('⚠️ App no estaba corriendo, continuando...');
  }

  await browser.pause(1500);

  try {
    await driver.activateApp(APP_ID);
    console.log('✅ App relanzada — estado limpio');
  } catch (e) {
    console.log('⚠️ Intentando con launchApp...');
    await driver.launchApp();
  }

  await browser.pause(2000);
});

// ─────────────────────────────────────────────
// Después de CADA escenario → screenshot si falla
// ─────────────────────────────────────────────
After(async function (scenario) {
  const scenarioName = scenario.pickle.name;
  const status = scenario.result?.status;

  if (status === 'FAILED') {
    console.log(`❌ Fallido: "${scenarioName}" — tomando screenshot`);
    try {
      const screenshot = await browser.takeScreenshot();
      await this.attach(screenshot, 'image/png');
    } catch (e) {
      console.log('⚠️ No se pudo tomar screenshot');
    }

    await browser.execute(
      `browserstack_executor: {"action":"setSessionStatus","arguments":{"status":"failed","reason":"${scenarioName} falló"}}`
    );
  } else {
    console.log(`✅ Pasado: "${scenarioName}"`);
    await browser.execute(
      `browserstack_executor: {"action":"setSessionStatus","arguments":{"status":"passed","reason":"${scenarioName} pasó"}}`
    );
  }

  try {
    await driver.terminateApp(APP_ID, {});
  } catch (e) {
    // ignorar
  }
});

