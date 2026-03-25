# 📱 Patter Mobile Automation

Automatización E2E para Patter Mobile App (Android + iOS) usando Appium, WebdriverIO, Cucumber y BrowserStack.

---

## 🎯 Stack Tecnológico

- **Framework**: WebdriverIO v8
- **Mobile Automation**: Appium 2.0
- **BDD**: Cucumber
- **Language**: TypeScript
- **Cloud Testing**: BrowserStack
- **Reporting**: Cucumber JSON

---

## 📁 Estructura del Proyecto

```
patter-mobile-automation/
├── config/
│   └── wdio.conf.ts              # Configuración WebdriverIO + BrowserStack
├── features/
│   ├── login.feature             # Scenarios en Gherkin (español)
│   └── step_definitions/
│       └── login.steps.ts        # Implementación de steps
├── pages/
│   ├── BaseMobilePage.ts         # Clase base con métodos reutilizables
│   ├── LoginPage.ts              # Page Object del Login
│   └── DashboardPage.ts          # Page Object del Dashboard
├── support/                      # Hooks, helpers, utilities
├── screenshots/                  # Screenshots automáticos en fallos
├── reports/                      # Reportes de ejecución
├── .env                          # Variables de entorno (NO commitear)
├── .env.example                  # Template de variables
└── package.json                  # Dependencias y scripts
```

---

## 🚀 Setup Inicial

### **1. Instalar Dependencias**

```bash
npm install
```

### **2. Configurar Variables de Entorno**

Copia `.env.example` a `.env`:

```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:

```env
# BrowserStack
BROWSERSTACK_USERNAME=tu_usuario_browserstack
BROWSERSTACK_ACCESS_KEY=tu_access_key

# App URLs (obtener después de subir APK/IPA)
ANDROID_APP_URL=bs://abc123def456
IOS_APP_URL=bs://xyz789abc123

# Credenciales de prueba
ADMIN_EMAIL=dortiz+92@houseedge.ai
ADMIN_PASSWORD=NuevaPrueba12345*
```

### **3. Subir APK/IPA a BrowserStack**

**Opción A: Via curl**

```bash
# Subir APK Android
curl -u "USERNAME:ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@/path/to/patter.apk"

# Subir IPA iOS
curl -u "USERNAME:ACCESS_KEY" \
  -X POST "https://api-cloud.browserstack.com/app-automate/upload" \
  -F "file=@/path/to/patter.ipa"
```

**Respuesta:**
```json
{
  "app_url": "bs://abc123def456",
  "custom_id": "PatterApp",
  "shareable_id": "shared123"
}
```

Copia el `app_url` y pégalo en `.env`.

**Opción B: Via BrowserStack Dashboard**

1. Ir a: https://app-automate.browserstack.com/dashboard
2. Upload App → Seleccionar APK/IPA
3. Copiar el app URL generado

---

## 🧪 Ejecutar Tests

### **Comandos Principales**

```bash
# Ejecutar TODOS los tests (Android + iOS)
npm test

# Solo Android
npm run test:android

# Solo iOS
npm run test:ios

# Solo smoke tests
npm run test:smoke
```

### **Comandos Específicos por Tag**

```bash
# Por ID de test
npx wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@PM-LOGIN-001'

# Por plataforma
npx wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@android'
npx wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@ios'

# Múltiples tags
npx wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@smoke and @android'
```

---

## 🗂️ Tests Implementados

| Test ID | Descripción | Tags | Comando |
|---------|-------------|------|---------|
| **PM-LOGIN-001** | Login exitoso Admin | `@smoke @android @ios` | `npm run test:smoke` |
| **PM-LOGIN-002** | Login fallido | `@android @ios` | Tag específico |
| **PM-LOGIN-003** | Remember Me | `@android @ios` | Tag específico |
| **PM-LOGIN-004** | Validación email (Android) | `@android` | `npm run test:android` |
| **PM-LOGIN-005** | Validación email (iOS) | `@ios` | `npm run test:ios` |
| **PM-LOGIN-006** | Mostrar contraseña | `@android @ios` | Tag específico |
| **PM-LOGIN-007** | Forgot password | `@android @ios` | Tag específico |
| **PM-LOGIN-008** | Campos vacíos | `@android @ios` | Tag específico |

---

## 🔍 Obtener Locators (IDs de Elementos)

### **Método 1: BrowserStack App Inspector** (RECOMENDADO)

1. Ir a: https://app-automate.browserstack.com/dashboard
2. Click en **"App Live"**
3. Seleccionar tu app
4. Usar el Inspector para ver Accessibility IDs y XPaths

### **Método 2: Appium Inspector (Local)**

Requiere emuladores/simuladores locales.

### **Método 3: Pedir a Desarrollo**

Solicitar que agreguen **testIDs/accessibilityLabels**:

```jsx
// React Native
<TextInput 
  testID="email-input"                    // Android
  accessibilityLabel="email-input"        // iOS
/>

<Button
  testID="login-button"
  accessibilityLabel="login-button"
/>
```

---

## 📝 Actualizar Locators

Edita `pages/LoginPage.ts` con los IDs reales:

```typescript
get emailInput() {
  if (this.isAndroid) {
    return $('~email-input');  // ← Cambiar con ID real
  }
  return $('~email-input');
}
```

---

## 🎥 Ver Resultados en BrowserStack

Después de ejecutar los tests:

1. Ir a: https://app-automate.browserstack.com/dashboard
2. Ver videos, logs, screenshots de cada test
3. Debugging completo disponible

---

## 🐛 Debugging

### **Screenshots Automáticos**

Ubicación: `./screenshots/`

Screenshots se toman automáticamente:
- ✅ En tests exitosos (dashboard)
- ❌ En tests fallidos
- 📸 Manualmente con `takeScreenshot()`

### **Ver Logs en BrowserStack**

```bash
# Los logs se suben automáticamente a BrowserStack
# Ver en: Dashboard → Session → Logs tab
```

### **Ejecutar un Solo Test**

```bash
npx wdio run ./config/wdio.conf.ts --spec ./features/login.feature --cucumberOpts.tagExpression='@PM-LOGIN-001'
```

---

## 🏗️ Agregar Nuevos Tests

### **1. Crear Feature File**

```gherkin
# features/nueva-funcionalidad.feature

@mobile @nueva
Característica: Nueva Funcionalidad
  
  @android @ios @PM-NEW-001
  Escenario: Descripción del test
    Dado que [precondición]
    Cuando [acción]
    Entonces [verificación]
```

### **2. Crear Page Object**

```typescript
// pages/NuevaPage.ts
import { $ } from '@wdio/globals';
import { BaseMobilePage } from './BaseMobilePage';

export class NuevaPage extends BaseMobilePage {
  get elemento() {
    return $('~elemento-id');
  }
  
  async accion() {
    await this.clickElement(this.elemento);
  }
}
```

### **3. Crear Step Definitions**

```typescript
// features/step_definitions/nueva.steps.ts
import { Given, When, Then } from '@cucumber/cucumber';
import { NuevaPage } from '../pages/NuevaPage';

const nuevaPage = new NuevaPage();

Given('que [precondición]', async () => {
  // implementación
});
```

### **4. Ejecutar**

```bash
npx wdio run ./config/wdio.conf.ts --cucumberOpts.tagExpression='@PM-NEW-001'
```

---

## 🔧 CI/CD Integration

### **GitHub Actions**

Crear `.github/workflows/mobile-tests.yml`:

```yaml
name: Mobile E2E Tests

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  mobile-tests:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v4
      
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run smoke tests
        env:
          BROWSERSTACK_USERNAME: ${{ secrets.BROWSERSTACK_USERNAME }}
          BROWSERSTACK_ACCESS_KEY: ${{ secrets.BROWSERSTACK_ACCESS_KEY }}
          ANDROID_APP_URL: ${{ secrets.ANDROID_APP_URL }}
          IOS_APP_URL: ${{ secrets.IOS_APP_URL }}
        run: npm run test:smoke
      
      - name: Upload screenshots
        if: failure()
        uses: actions/upload-artifact@v4
        with:
          name: screenshots
          path: screenshots/
```

---

## 📊 Reportes

Los reportes se generan en: `./reports/`

Formatos disponibles:
- Cucumber JSON: `reports/json/`
- Spec Reporter: Console output

---

## 🆘 Troubleshooting

### **Error: "App not found"**

- Verificar que `ANDROID_APP_URL` y `IOS_APP_URL` estén correctos en `.env`
- Verificar que la app esté subida a BrowserStack

### **Error: "Element not found"**

- Usar BrowserStack App Inspector para obtener IDs correctos
- Verificar que los locators en Page Objects sean correctos

### **Tests muy lentos**

- BrowserStack puede tardar en iniciar dispositivos (~30-60 segundos)
- Esto es normal en la nube

---

## 📚 Recursos

- **WebdriverIO**: https://webdriver.io/
- **Appium**: https://appium.io/
- **BrowserStack**: https://www.browserstack.com/docs/app-automate
- **Cucumber**: https://cucumber.io/docs/cucumber/

---

## 👥 Equipo

- QA Lead: [Tu nombre]
- Proyecto: Patter Mobile Automation
- Stack: Appium + WebdriverIO + BrowserStack

---

## 📄 Licencia

ISC
