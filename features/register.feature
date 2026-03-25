# language: es

@mobile @register
Característica: Registro de usuario en Patter Mobile App
  Como nuevo usuario de la aplicación móvil Patter
  Quiero poder registrarme en la aplicación
  Para acceder a las funcionalidades de mi organización

  @android @smoke @PM-REGISTER-001
  Escenario: Registro exitoso con organización Giving Hope
    Dado que la aplicación Patter está abierta en la pantalla de registro
    Cuando el usuario ingresa un nombre completo aleatorio
    Y el usuario ingresa un email aleatorio
    Y el usuario ingresa la contraseña de registro "Pruebas12345*"
    Y el usuario confirma la contraseña de registro "Pruebas12345*"
    Y el usuario hace scroll y presiona Next en registro
    Y el usuario busca la organización "giving"
    Y el usuario selecciona la primera organización de la lista
    Y el usuario presiona Next para continuar al paso de etiquetas
    Y el usuario selecciona cualquier etiqueta disponible
    Y el usuario finaliza el proceso de registro
    Entonces el usuario debería ver la pantalla principal de la organización