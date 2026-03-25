import { $, driver } from '@wdio/globals';
import { BaseMobilePage } from './BaseMobilePage';

class LoginPage extends BaseMobilePage {

  private _lastToastMessage: string | null = null;

  get emailInput() {
    if (this.isAndroid) {
      return $('(//android.widget.EditText[@text="Email"])[2]');
    }
    return $('~email-input');
  }

  get passwordInput() {
    if (this.isAndroid) {
      return $('(//android.widget.EditText[@text="Password"])[2]');
    }
    return $('~password-input');
  }

  get loginButton() {
    if (this.isAndroid) {
      return $('android=new UiSelector().description("Login").instance(1)');
    }
    return $('~login-button');
  }

  get rememberMeCheckbox() {
    return $('~remember-checkbox');
  }

  get forgotPasswordLink() {
    if (this.isAndroid) {
      return $('~forgot-password-link');
    }
    return $('~forgot-password-link');
  }

  get errorMessage() {
    return $('//*[@resource-id="titleHeader"]');
  }

  get passwordToggle() {
    return $('~password-toggle');
  }

  async isLoaded(): Promise<boolean> {
    try {
      const emailVisible = await this.isElementVisible(this.emailInput, 10000);
      const passwordVisible = await this.isElementVisible(this.passwordInput, 5000);
      const buttonVisible = await this.isElementVisible(this.loginButton, 5000);
      return emailVisible && passwordVisible && buttonVisible;
    } catch (error) {
      console.error('❌ Login page no cargó correctamente:', error);
      return false;
    }
  }

  async enterEmail(email: string): Promise<void> {
    await this.setText(this.emailInput, email, 'Email');
    await this.hideKeyboard();
  }

  async enterPassword(password: string): Promise<void> {
    await this.setText(this.passwordInput, password, 'Password');
    await this.hideKeyboard();
  }

  async clickLoginButton(): Promise<void> {
    this._lastToastMessage = null;
    await this.clickElement(this.loginButton, 'Login Button');

    try {
      const pageSource = await driver.getPageSource();
      const errorPatterns = ['Please Verify', 'Verify Your Credentials', 'Invalid', 'incorrect'];
      for (const pattern of errorPatterns) {
        if (pageSource.toLowerCase().includes(pattern.toLowerCase())) {
          this._lastToastMessage = pattern;
          console.log(`🍞 Error capturado en pageSource: "${this._lastToastMessage}"`);
          break;
        }
      }
      if (!this._lastToastMessage) {
        console.log('ℹ️ No se encontró mensaje de error en pageSource');
      }
    } catch (error) {
      console.log('ℹ️ Error al obtener pageSource:', error);
    }
  }

  async toggleRememberMe(): Promise<void> {
    await this.clickElement(this.rememberMeCheckbox, 'Remember Me');
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink, 'Forgot Password');
  }

  async hasErrorMessage(): Promise<boolean> {
    try {
      console.log('🔍 Verificando que el login falló - modal sigue visible');
      await driver.pause(3000);

      // Si el login falló, el modal "Log In with your email" sigue en pantalla
      const loginModal = $('//*[@resource-id="titleHeader"]');
      const modalVisible = await this.isElementVisible(loginModal, 5000);

      if (modalVisible) {
        console.log('✅ Login falló correctamente - modal de login sigue visible');
        return true;
      }

      console.log('❌ Modal desapareció - login fue exitoso inesperadamente');
      return false;
    } catch (error) {
      console.log('❌ Error verificando estado:', error);
      return false;
    }
  }

  async getErrorMessage(): Promise<string> {
    return this._lastToastMessage || '';
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.clickElement(this.passwordToggle, 'Password Toggle');
  }

  async login(email: string, password: string): Promise<void> {
    console.log(`\n🔐 Iniciando login con email: ${email}`);
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLoginButton();
    console.log('✓ Login completado');
  }

  async loginWithRememberMe(email: string, password: string): Promise<void> {
    console.log(`\n🔐 Iniciando login (Remember Me) con email: ${email}`);
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.toggleRememberMe();
    await this.clickLoginButton();
    console.log('✓ Login con Remember Me completado');
  }
}

export { LoginPage };