import { ChainablePromiseElement } from 'webdriverio';

/**
 * BaseMobilePage - Clase base para todos los Page Objects Mobile
 * Contiene métodos reutilizables para interactuar con elementos
 */
class BaseMobilePage {
  
  /**
   * Espera a que un elemento esté visible
   */
  async waitForElement(
    element: ChainablePromiseElement<WebdriverIO.Element>,
    timeout: number = 15000
  ): Promise<void> {
    await element.waitForDisplayed({ timeout });
  }

  /**
   * Click en un elemento con espera
   */
  async clickElement(
    element: ChainablePromiseElement<WebdriverIO.Element>,
    elementName: string = 'element'
  ): Promise<void> {
    await this.waitForElement(element);
    await element.click();
    console.log(`✓ Click en: ${elementName}`);
  }

  /**
   * Ingresa texto en un campo
   */
  async setText(
    element: ChainablePromiseElement<WebdriverIO.Element>,
    text: string,
    fieldName: string = 'field'
  ): Promise<void> {
    await this.waitForElement(element);
    await element.clearValue();
    await element.setValue(text);
    console.log(`✓ Texto ingresado en ${fieldName}: ${text}`);
  }

  /**
   * Obtiene texto de un elemento
   */
  async getText(
    element: ChainablePromiseElement<WebdriverIO.Element>
  ): Promise<string> {
    await this.waitForElement(element);
    return await element.getText();
  }

  /**
   * Verifica si un elemento está visible
   */
  async isElementVisible(
    element: ChainablePromiseElement<WebdriverIO.Element>,
    timeout: number = 5000
  ): Promise<boolean> {
    try {
      await element.waitForDisplayed({ timeout });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Verifica si un elemento está habilitado
   */
  async isElementEnabled(
    element: ChainablePromiseElement<WebdriverIO.Element>
  ): Promise<boolean> {
    await this.waitForElement(element);
    return await element.isEnabled();
  }

  /**
   * Scroll hasta un elemento
   */
  async scrollToElement(
    element: ChainablePromiseElement<WebdriverIO.Element>
  ): Promise<void> {
    await element.scrollIntoView();
    console.log('✓ Scroll realizado');
  }

  /**
   * Espera un tiempo específico
   */
  async wait(milliseconds: number): Promise<void> {
    await driver.pause(milliseconds);
  }

  /**
   * Toma screenshot
   */
  async takeScreenshot(filename: string): Promise<void> {
    await driver.saveScreenshot(`./screenshots/${filename}.png`);
    console.log(`📸 Screenshot guardado: ${filename}.png`);
  }

  /**
   * Detecta si es Android
   */
  get isAndroid(): boolean {
    return driver.isAndroid;
  }

  /**
   * Detecta si es iOS
   */
  get isIOS(): boolean {
    return driver.isIOS;
  }

  /**
   * Swipe vertical (scroll)
   */
  async swipeUp(distance: number = 500): Promise<void> {
    const { width, height } = await driver.getWindowSize();
    const startX = width / 2;
    const startY = height * 0.8;
    const endY = startY - distance;
    
    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y: startY },
          { type: 'pointerDown' },
          { type: 'pause', duration: 100 },
          { type: 'pointerMove', duration: 500, x: startX, y: endY },
          { type: 'pointerUp' }
        ]
      }
    ]);
    
    await driver.releaseActions();
  }

  /**
   * Swipe horizontal
   */
  async swipeLeft(distance: number = 500): Promise<void> {
    const { width, height } = await driver.getWindowSize();
    const startX = width * 0.8;
    const endX = startX - distance;
    const y = height / 2;
    
    await driver.performActions([
      {
        type: 'pointer',
        id: 'finger1',
        parameters: { pointerType: 'touch' },
        actions: [
          { type: 'pointerMove', duration: 0, x: startX, y },
          { type: 'pointerDown' },
          { type: 'pause', duration: 100 },
          { type: 'pointerMove', duration: 500, x: endX, y },
          { type: 'pointerUp' }
        ]
      }
    ]);
    
    await driver.releaseActions();
  }

  /**
   * Oculta teclado (Android)
   */
  async hideKeyboard(): Promise<void> {
    if (this.isAndroid) {
      try {
        await driver.hideKeyboard();
      } catch {
        // Keyboard not shown
      }
    } else {
      // iOS: Click en área fuera del teclado
      await driver.touchAction({
        action: 'tap',
        x: 100,
        y: 100
      });
    }
  }
}

export { BaseMobilePage };