import { $, driver } from '@wdio/globals';
import { BaseMobilePage } from './BaseMobilePage';

class RegisterPage extends BaseMobilePage {

  // ─── Step 1: Información personal ─────────────────────────────────────────

  get fullNameInput() {
    return $('android=new UiSelector().text("Full Name").instance(0)');
  }

  get emailInput() {
    return $('android=new UiSelector().text("Email").instance(0)');
  }

  get passwordInput() {
    return $('(//android.widget.EditText[@text="Password"])[1]');
  }

  get confirmPasswordInput() {
    return $('android=new UiSelector().text("Confirm Password")');
  }

  get nextButtonScrollable() {
    return $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollIntoView(new UiSelector().description("Next"))');
  }

  // ─── Step 2: Selección de organización ────────────────────────────────────

  get organizationSearchInput() {
    return $('android=new UiSelector().resourceId("inputQrSearchID")');
  }

  get firstOrganizationResult() {
    return $('android=new UiSelector().className("android.view.ViewGroup").childSelector(new UiSelector().text("Giving Hope Foundation"))');
  }

  // ─── Step 3: Selección de etiquetas ───────────────────────────────────────

  get firstCheckbox() {
    return $('android=new UiSelector().resourceId("RNE__Checkbox__Icon").instance(0)');
  }

  get applyButton() {
    return $('android=new UiSelector().description("Apply").resourceId("basic-button")');
  }

  // ─── Verificación final ───────────────────────────────────────────────────

  get givingHopeOrg() {
    return $('android=new UiSelector().description("Giving Hope Foundation")');
  }

  // ─── Métodos de utilidad ──────────────────────────────────────────────────

  generateRandomName(): string {
    const firstNames = ['Alpha', 'Beta', 'Gamma', 'Delta', 'Sigma', 'Omega', 'Zeta', 'Theta'];
    const lastNames = ['Tester', 'Runner', 'Checker', 'Walker', 'Hunter', 'Finder', 'Maker'];
    const first = firstNames[Math.floor(Math.random() * firstNames.length)];
    const last = lastNames[Math.floor(Math.random() * lastNames.length)];
    return `${first}${last}`;
  }

  generateRandomEmail(): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 9999);
    return `patter.test${timestamp}${random}@mailinator.com`;
  }

  async isLoaded(): Promise<boolean> {
    try {
      await this.fullNameInput.waitForDisplayed({ timeout: 10000 });
      return true;
    } catch {
      return false;
    }
  }

  async enterFullName(name: string): Promise<void> {
    await this.setText(this.fullNameInput, name, 'Full Name');
    await this.hideKeyboard();
  }

  async enterEmail(email: string): Promise<void> {
    await this.setText(this.emailInput, email, 'Email');
    await this.hideKeyboard();
  }

  async enterPassword(password: string): Promise<void> {
    await this.setText(this.passwordInput, password, 'Password');
    await this.hideKeyboard();
  }

  async enterConfirmPassword(password: string): Promise<void> {
    await this.setText(this.confirmPasswordInput, password, 'Confirm Password');
    await this.hideKeyboard();
  }

  async scrollAndTapNext(): Promise<void> {
    await this.clickElement(this.nextButtonScrollable, 'Next Button Step 1');
    await driver.pause(2000);
  }

  async searchOrganization(orgName: string): Promise<void> {
    await this.setText(this.organizationSearchInput, orgName, 'Organization Search');
    await driver.pause(2000);
  }

  async selectFirstOrganization(): Promise<void> {
    await this.clickElement(this.firstOrganizationResult, 'Giving Hope Foundation');
    await driver.pause(1000);
  }

  async tapNextStep2(): Promise<void> {
    const nextBtn = $('android=new UiSelector().description("Next").resourceId("basic-button")');
    await this.clickElement(nextBtn, 'Next Step 2');
    await driver.pause(2000);
  }

  async selectFirstTag(): Promise<void> {
    await this.clickElement(this.firstCheckbox, 'First Tag Checkbox');
    await driver.pause(1000);
    await this.clickElement(this.applyButton, 'Apply Button');
    await driver.pause(2000);
  }

  /**
   * Usa pageSource para detectar pantalla actual y actuar en consecuencia
   */
  private async detectAndActOnCurrentScreen(): Promise<string> {
    const source = await driver.getPageSource();

    if (source.includes('permission_allow_button') ||
        source.includes('Allow') && source.includes('permissioncontroller')) {
      return 'notification_permission';
    }

    if (source.includes('permission_allow_foreground_only_button') ||
        source.includes('While using the app')) {
      return 'location_permission';
    }

    if (source.includes('alert_title') || source.includes('Icon change')) {
      return 'icon_change_modal';
    }

    if (source.includes('content-desc="Next"') || source.includes('Next →')) {
      return 'next_screen';
    }

    if (source.includes('Giving Hope Foundation')) {
      return 'registration_complete';
    }

    return 'unknown';
  }

  async tapFinish(): Promise<void> {
    await driver.pause(2000);

    // Ejecutar hasta 10 pasos para completar el flujo
    for (let i = 0; i < 10; i++) {
      const screen = await this.detectAndActOnCurrentScreen();
      console.log(`🔍 Pantalla detectada [${i}]: ${screen}`);

      if (screen === 'registration_complete') {
        console.log('✅ Registro completado');
        return;
      }

      if (screen === 'next_screen') {
        await $('//android.view.ViewGroup[@content-desc="Next"]').click();
        console.log('✓ Click en Next');
        await driver.pause(2000);
        continue;
      }

      if (screen === 'notification_permission') {
        await $('android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_button")').click();
        console.log('✓ Allow notificaciones');
        await driver.pause(2000);
        continue;
      }

      if (screen === 'location_permission') {
        await $('android=new UiSelector().resourceId("com.android.permissioncontroller:id/permission_allow_foreground_only_button")').click();
        console.log('✓ Allow ubicación');
        await driver.pause(2000);
        continue;
      }

      if (screen === 'icon_change_modal') {
        await $('android=new UiSelector().resourceId("android:id/button1")').click();
        console.log('✓ Accept icon change');
        await driver.pause(3000);
        continue;
      }

      // Pantalla desconocida — esperar y reintentar
      console.log('⏳ Esperando pantalla...');
      await driver.pause(2000);
    }
  }

  async isRegistrationComplete(): Promise<boolean> {
    try {
      await this.givingHopeOrg.waitForDisplayed({ timeout: 15000 });
      return true;
    } catch {
      return false;
    }
  }
}

export { RegisterPage };