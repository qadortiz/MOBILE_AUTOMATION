import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, driver } from '@wdio/globals';
import { RegisterPage } from '../../pages/RegisterPage';
import { DashboardPage } from '../../pages/DashboardPage';

// Instancias de page objects
const registerPage = new RegisterPage();
const dashboardPage = new DashboardPage();

// Variables para datos generados dinámicamente
let generatedName: string = '';
let generatedEmail: string = '';

/**
 * Dado que la aplicación está abierta en la pantalla de registro
 */
Given('que la aplicación Patter está abierta en la pantalla de registro', async () => {
  console.log('📱 Verificando pantalla de registro');
  const isLoaded = await registerPage.isLoaded();
  expect(isLoaded).toBe(true);
  console.log('✅ Pantalla de registro lista');
});

/**
 * Cuando el usuario ingresa un nombre completo aleatorio
 */
When('el usuario ingresa un nombre completo aleatorio', async () => {
  generatedName = registerPage.generateRandomName();
  console.log(`👤 Nombre generado: ${generatedName}`);
  await registerPage.enterFullName(generatedName);
});

/**
 * Y el usuario ingresa un email aleatorio
 */
When('el usuario ingresa un email aleatorio', async () => {
  generatedEmail = registerPage.generateRandomEmail();
  console.log(`📧 Email generado: ${generatedEmail}`);
  await registerPage.enterEmail(generatedEmail);
});

/**
 * Y el usuario ingresa la contraseña de registro
 */
When('el usuario ingresa la contraseña de registro {string}', async (password: string) => {
  console.log('🔑 Ingresando contraseña');
  await registerPage.enterPassword(password);
});

/**
 * Y el usuario confirma la contraseña de registro
 */
When('el usuario confirma la contraseña de registro {string}', async (password: string) => {
  console.log('🔑 Confirmando contraseña');
  await registerPage.enterConfirmPassword(password);
});

/**
 * Y el usuario hace scroll y presiona Next en registro
 */
When('el usuario hace scroll y presiona Next en registro', async () => {
  console.log('⬇️ Scroll y click en Next');
  await registerPage.scrollAndTapNext();
});

/**
 * Y el usuario busca la organización
 */
When('el usuario busca la organización {string}', async (orgName: string) => {
  console.log(`🔍 Buscando organización: ${orgName}`);
  await registerPage.searchOrganization(orgName);
});

/**
 * Y el usuario selecciona la primera organización de la lista
 */
When('el usuario selecciona la primera organización de la lista', async () => {
  console.log('🏢 Seleccionando primera organización');
  await registerPage.selectFirstOrganization();
});

/**
 * Y el usuario presiona Next para continuar al paso de etiquetas
 */
When('el usuario presiona Next para continuar al paso de etiquetas', async () => {
  console.log('👆 Click en Next - paso de etiquetas');
  await registerPage.tapNextStep2();
});

/**
 * Y el usuario selecciona cualquier etiqueta disponible
 */
When('el usuario selecciona cualquier etiqueta disponible', async () => {
  console.log('🏷️ Seleccionando etiqueta');
  await registerPage.selectFirstTag();
});

/**
 * Y el usuario finaliza el proceso de registro
 */
When('el usuario finaliza el proceso de registro', { timeout: 120000 }, async function () {
  console.log('✅ Finalizando registro');
  await registerPage.tapFinish();
});

/**
 * Entonces el usuario debería ver la pantalla principal de la organización
 */
Then('el usuario debería ver la pantalla principal de la organización', async () => {
  console.log('🏠 Verificando pantalla principal de la organización');
  const isComplete = await registerPage.isRegistrationComplete();
  expect(isComplete).toBe(true);
  console.log(`✅ Registro exitoso - Usuario: ${generatedName} / Email: ${generatedEmail}`);
});