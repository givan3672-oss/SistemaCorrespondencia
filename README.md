# 📋 DIRECCIÓN - COESPRINAY

Sistema de Gestión de Correspondencia desarrollado para el control y seguimiento de documentos oficiales.

## 🌟 Características

- **Sistema de Autenticación**: Login y registro de usuarios con validación
- **Gestión de Correspondencia**: Registro completo de documentos con múltiples campos
- **Sistema de Semáforo**: Indicadores visuales de estado (Vigente, Por Vencer, Vencido)
- **Alertas Automáticas**: Notificaciones de documentos vencidos o próximos a vencer
- **Visualización de PDF**: Visor integrado de archivos PDF
- **Exportación de Datos**: Exportar a Excel (CSV) y PDF
- **Envío por Email**: Compartir documentos vía correo electrónico
- **Registro de Actividad**: Seguimiento de actividad por usuario
- **Dashboard con Estadísticas**: Visualización de métricas en tiempo real
- **Búsqueda y Filtros**: Sistema avanzado de búsqueda y filtrado
- **Perfil de Usuario**: Gestión de perfil con avatar personalizado
- **Almacenamiento Local**: Los datos se guardan en el navegador (LocalStorage)

## 🚀 Instalación

### Opción 1: Uso Local
1. Descarga todos los archivos del repositorio
2. Abre el archivo `index.html` en tu navegador
3. ¡Listo! El sistema está funcionando

### Opción 2: GitHub Pages
1. Haz fork de este repositorio
2. Ve a Settings > Pages
3. Selecciona la rama `main` como fuente
4. Tu sitio estará disponible en `https://tu-usuario.github.io/nombre-repositorio`

### Opción 3: Servidor Web
Puedes alojar los archivos en cualquier servidor web (Apache, Nginx, etc.)

## 📁 Estructura del Proyecto

```
COESPRINAY/
│
├── index.html          # Página principal
├── styles.css          # Estilos del sistema
├── script.js           # Lógica y funcionalidad
├── README.md           # Este archivo
└── .gitignore          # Archivos ignorados por Git
```

## 🔐 Credenciales de Demo

- **Usuario**: admin
- **Contraseña**: admin123

## 💻 Uso del Sistema

### Registro de Usuario
1. En la pantalla de login, haz clic en "Regístrate aquí"
2. Completa el formulario con:
   - Nombre completo
   - Usuario (único)
   - Contraseña (mínimo 6 caracteres)
   - Confirmación de contraseña
3. Haz clic en "Registrarse"

### Iniciar Sesión
1. Ingresa tu usuario y contraseña
2. Haz clic en "Ingresar"

### Registrar Correspondencia
1. Completa el formulario con los datos del documento:
   - Número de documento
   - Fecha de recepción
   - Remitente
   - Asunto
   - Fecha de vencimiento
   - Prioridad (Alta, Media, Baja)
   - Archivo PDF (opcional)
2. Haz clic en "Agregar Documento"

### Buscar y Filtrar
- Usa la barra de búsqueda para encontrar documentos por número, remitente o asunto
- Filtra por estado: Vigentes, Por Vencer, Vencidos

### Exportar Datos
- **Excel**: Haz clic en "Exportar a Excel" para descargar un archivo CSV
- **PDF**: Haz clic en "Exportar a PDF" para imprimir o guardar como PDF

### Ver Alertas
El panel de alertas muestra automáticamente:
- 🔴 Documentos vencidos
- 🟡 Documentos próximos a vencer (7 días o menos)

## 🎨 Personalización

### Cambiar Colores
Edita el archivo `styles.css` y modifica las variables de color en los gradientes.

### Modificar Días de Alerta
En `script.js`, busca la función `calcularEstado()` y cambia el valor `7` por el número de días deseado:

```javascript
} else if (diferenciaDias <= 7) {  // Cambiar este número
    return 'por-vencer';
}
```

## 🔧 Tecnologías Utilizadas

- HTML5
- CSS3 (con Flexbox y Grid)
- JavaScript (Vanilla JS)
- LocalStorage API
- FileReader API

## 📱 Compatibilidad

- ✅ Chrome (recomendado)
- ✅ Firefox
- ✅ Edge
- ✅ Safari
- ✅ Opera
- 📱 Responsive (móviles y tablets)

## ⚠️ Limitaciones

- Los datos se almacenan localmente en el navegador (no hay sincronización entre dispositivos)
- El tamaño de almacenamiento está limitado por el LocalStorage del navegador (~5-10MB)
- Los archivos PDF se guardan en Base64, lo que puede aumentar el tamaño de almacenamiento

## 🔄 Sincronización Multi-Dispositivo

Para usar el sistema en múltiples dispositivos con datos sincronizados, considera:
- Implementar un backend con base de datos (MySQL, PostgreSQL, MongoDB)
- Usar servicios en la nube (Firebase, Supabase)
- Implementar una API REST

## 🐛 Solución de Problemas

### No puedo iniciar sesión
- Verifica que estés usando las credenciales correctas
- Usa el botón "Limpiar Todos los Datos" si hay problemas con el almacenamiento
- Abre la consola del navegador (F12) para ver errores

### Los datos no se guardan
- Verifica que tu navegador permita el uso de LocalStorage
- Asegúrate de no estar en modo incógnito/privado
- Limpia la caché del navegador

### El PDF no se visualiza
- Verifica que el archivo sea un PDF válido
- Algunos navegadores pueden bloquear la visualización de PDFs en iframes
- Intenta con otro navegador

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👥 Contribuciones

Las contribuciones son bienvenidas. Por favor:
1. Haz fork del proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, abre un issue en el repositorio.

## 🎯 Roadmap

- [ ] Implementar backend con base de datos
- [ ] Agregar notificaciones por email automáticas
- [ ] Sistema de roles y permisos
- [ ] Historial de cambios en documentos
- [ ] Firma digital de documentos
- [ ] Integración con servicios de almacenamiento en la nube
- [ ] App móvil nativa

---

Desarrollado con ❤️ para COESPRINAY
