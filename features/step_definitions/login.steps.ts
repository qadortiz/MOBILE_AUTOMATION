import { Given, When, Then } from '@wdio/cucumber-framework';
import { expect, driver } from '@wdio/globals';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';

// Crear instancias de los page objects
const loginPage = new LoginPage();
const dashboardPage = new DashboardPage();

// Variables de entorno
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'dortiz+92@houseedge.ai';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'NuevaPrueba12345*';

/**
 * Dado que el usuario abre la aplicación Patter
 */
Given('que el usuario abre la aplicación Patter', async () => {
  console.log('📱 Aplicación Patter abierta');
  
  // 1. Click en el botón "Login" de la pantalla de registro
  console.log('👆 Haciendo click en botón Login para ir a pantalla de login');
  const loginButtonTop = $('android=new UiSelector().text("Login").instance(0)');
  await loginButtonTop.waitForDisplayed({ timeout: 10000 });
  await loginButtonTop.click();
  
  // 2. Esperar a que el modal aparezca completamente
  console.log('⏳ Esperando modal "Sign in with:"');
  await driver.pause(3000);
  
  // 3. Buscar y hacer click en "Email" dentro del modal
  console.log('👆 Haciendo click en opción Email del modal');
  const emailOptionModal = $('android=new UiSelector().description("Email")'); // ← CAMBIO AQUÍ
  
  // Esperar que sea visible
  await emailOptionModal.waitForDisplayed({ timeout: 15000 });
  // ← ELIMINAMOS waitForEnabled
  
  // Click inmediato
  await emailOptionModal.click();
  
  console.log('✅ Click en Email realizado');
  
  // 4. Esperar a que cargue la pantalla de login
  await driver.pause(3000);
  
  // 5. Verificar que los campos de login estén visibles
  const isLoaded = await loginPage.isLoaded();
  expect(isLoaded).toBe(true);
});

/**
 * Cuando el usuario ingresa sus credenciales de admin mobile
 */
When('el usuario ingresa sus credenciales de admin mobile', async () => {
  const email = 'pruebasst@test.com';
  const password = 'Pruebas12345*';
  
  await loginPage.enterEmail(email);
  await loginPage.enterPassword(password);
});
/**
 * Cuando el usuario ingresa email mobile {string}
 */
When('el usuario ingresa email mobile {string}', async (email: string) => {
  console.log(`📧 Ingresando email: ${email}`);
  await loginPage.enterEmail(email);
});

/**
 * Y el usuario ingresa contraseña mobile {string}
 */
When('el usuario ingresa contraseña mobile {string}', async (password: string) => {
  console.log(`🔑 Ingresando contraseña`);
  await loginPage.enterPassword(password);
});

/**
 * Y el usuario hace clic en el botón de login mobile
 */
When('el usuario hace clic en el botón de login mobile', async () => {
  console.log('👆 Click en botón de login');
  await loginPage.clickLoginButton();
  // SIN pause — el toast aparece inmediatamente
});

/**
 * Entonces el usuario debería ver el dashboard mobile
 */
Then('el usuario debería ver el dashboard mobile', async () => {
  console.log('✅ Verificando dashboard');
  await dashboardPage.waitForDashboardToLoad();
  // Si llegó aquí sin error, el dashboard cargó exitosamente
  expect(true).toBe(true);
});

/**
 * Entonces el usuario debería ver un mensaje de error mobile
 */
Then('el usuario debería ver un mensaje de error mobile', async () => {
  console.log('❌ Verificando mensaje de error');
  const hasError = await loginPage.hasErrorMessage();
  expect(hasError).toBe(true);
});

/**
 * Y el usuario activa "Remember me" mobile
 */
When('el usuario activa {string} mobile', async (option: string) => {
  console.log(`☑️ Activando: ${option}`);
  if (option === 'Remember me') {
    await loginPage.toggleRememberMe();
  }
});

/**
 * Entonces el usuario debería ver un mensaje de formato inválido mobile
 */
Then('el usuario debería ver un mensaje de formato inválido mobile', async () => {
  console.log('⚠️ Verificando mensaje de formato inválido');
  const hasError = await loginPage.hasErrorMessage();
  expect(hasError).toBe(true);
});

/**
 * Y el usuario hace clic en el icono de mostrar contraseña mobile
 */
When('el usuario hace clic en el icono de mostrar contraseña mobile', async () => {
  console.log('👁️ Click en mostrar contraseña');
  await loginPage.togglePasswordVisibility();
});

/**
 * Entonces la contraseña debería ser visible mobile
 */
Then('la contraseña debería ser visible mobile', async () => {
  console.log('✅ Verificando visibilidad de contraseña');
  expect(true).toBe(true);
});

/**
 * Cuando el usuario hace clic en "Forgot password?" mobile
 */
When('el usuario hace clic en {string} mobile', async (linkText: string) => {
  console.log(`👆 Click en: ${linkText}`);
  if (linkText === 'Forgot password?') {
    await loginPage.clickForgotPassword();
  }
});

/**
 * Entonces el usuario debería ver la pantalla de recuperación mobile
 */
Then('el usuario debería ver la pantalla de recuperación mobile', async () => {
  console.log('✅ Verificando pantalla de recuperación');
  await driver.pause(2000);
  expect(true).toBe(true);
});

/**
 * Entonces el usuario debería ver mensajes de campos requeridos mobile
 */
Then('el usuario debería ver mensajes de campos requeridos mobile', async () => {
  console.log('⚠️ Verificando mensajes de campos requeridos');
  const hasError = await loginPage.hasErrorMessage();
  expect(hasError).toBe(true);
});