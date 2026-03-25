import { $ } from '@wdio/globals';
import {BaseMobilePage} from './BaseMobilePage';

/**
 * DashboardPage Mobile - Page Object para la pantalla principal después del login
 * 
 * NOTA: Actualizar selectores con IDs reales usando BrowserStack App Inspector
 */
export class DashboardPage extends BaseMobilePage {
  
  /**
   * Locators
   */
  
  // Main dashboard container
  get dashboardContainer() {
  if (this.isAndroid) {
    return $('android=new UiSelector().resourceId("com.btiladg:id/action_bar_root")');
  }
  return $('~dashboard-home');
}

  // User profile icon/button
  get profileIcon() {
    if (this.isAndroid) {
      return $('~profile-icon');
    }
    return $('~profile-icon');
  }

  // Notifications icon
  get notificationsIcon() {
    if (this.isAndroid) {
      return $('~notifications-icon');
    }
    return $('~notifications-icon');
  }

  // Menu/Hamburger icon
  get menuIcon() {
    if (this.isAndroid) {
      return $('~menu-icon');
    }
    return $('~menu-icon');
  }

  // Welcome message or user name
  get welcomeMessage() {
    if (this.isAndroid) {
      return $('~welcome-message');
      // return $('//android.widget.TextView[contains(@text, "Welcome")]');
    }
    return $('~welcome-message');
    // return $('//XCUIElementTypeStaticText[contains(@name, "Welcome")]');
  }

  /**
   * Verifica si el dashboard está cargado
   */
  async isLoaded(): Promise<boolean> {
    try {
      const containerVisible = await this.isElementVisible(this.dashboardContainer, 15000);
      
      if (containerVisible) {
        console.log('✅ Dashboard cargado correctamente');
        return true;
      }
      
      console.warn('⚠️ Dashboard container no visible');
      return false;
    } catch (error) {
      console.error('❌ Error verificando dashboard:', error);
      return false;
    }
  }

  /**
   * Obtiene el mensaje de bienvenida
   */
  async getWelcomeMessage(): Promise<string> {
    const isVisible = await this.isElementVisible(this.welcomeMessage, 5000);
    
    if (isVisible) {
      return await this.getText(this.welcomeMessage);
    }
    
    return '';
  }

  /**
   * Verifica si el usuario está logueado
   */
  async isUserLoggedIn(): Promise<boolean> {
    const dashboardLoaded = await this.isLoaded();
    const profileVisible = await this.isElementVisible(this.profileIcon, 5000);
    
    return dashboardLoaded && profileVisible;
  }

  /**
   * Click en perfil de usuario
   */
  async openProfile(): Promise<void> {
    await this.clickElement(this.profileIcon, 'Profile Icon');
  }

  /**
   * Click en notificaciones
   */
  async openNotifications(): Promise<void> {
    await this.clickElement(this.notificationsIcon, 'Notifications Icon');
  }

  /**
   * Abrir menú lateral
   */
  async openMenu(): Promise<void> {
    await this.clickElement(this.menuIcon, 'Menu Icon');
  }

  /**
   * Espera a que el dashboard cargue completamente
   */
  async waitForDashboardToLoad(): Promise<void> {
    console.log('⏳ Esperando que el dashboard cargue...');
    
    await this.waitForElement(this.dashboardContainer, 20000);
    
    // Espera adicional para animaciones
    await this.wait(2000);
    
    console.log('✅ Dashboard completamente cargado');
  }
}

