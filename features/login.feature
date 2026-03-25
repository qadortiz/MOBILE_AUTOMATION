@smoke
Feature: Login en Patter Mobile App
  Como usuario de la aplicación móvil Patter
  Quiero poder iniciar sesión desde mi dispositivo
  Para acceder a las funcionalidades de la app

  @smoke
  Scenario: Login exitoso como Admin en mobile
    Dado que el usuario abre la aplicación Patter
    Cuando el usuario ingresa sus credenciales de admin mobile
    Y el usuario hace clic en el botón de login mobile
    Entonces el usuario debería ver el dashboard mobile

  @smoke
  Scenario: Login fallido con credenciales incorrectas
    Dado que el usuario abre la aplicación Patter
    Cuando el usuario ingresa email mobile "dortiz+92@houseedge.ai"
    Y el usuario ingresa contraseña mobile "Pruebas123456*"
    Y el usuario hace clic en el botón de login mobile
    Entonces el usuario debería ver un mensaje de error mobile

  @smoke
  Scenario: Campos vacíos - validación
    Dado que el usuario abre la aplicación Patter
    Cuando el usuario hace clic en el botón de login mobile
    Entonces el usuario debería ver mensajes de campos requeridos mobile
