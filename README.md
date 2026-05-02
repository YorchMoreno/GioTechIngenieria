# 🚀 GioTech Ingenieria - Sitio Web Profesional

![GioTech Ingenieria](image/logo_1.png)

## 📋 Descripción

Sitio web profesional para **GioTech Ingenieria**, empresa especializada en desarrollo web y soporte técnico. El sitio incluye demos interactivos, cotizador en línea, chatbot virtual y múltiples formas de contacto.

## ✨ Características Principales

### 🎨 Diseño Moderno
- Diseño oscuro (dark mode) con opción de tema claro
- Animaciones suaves y transiciones fluidas
- Totalmente responsive (móvil, tablet, desktop)
- Efectos visuales con gradientes y sombras

### 🤖 Chatbot Virtual "Georgina"
- Asesora virtual interactiva
- Guía personalizada según tipo de negocio
- Recomendaciones de demos
- Integración directa con WhatsApp

### 💰 Cotizador Inteligente
- Selección de tipo de página
- Funcionalidades adicionales
- Resumen dinámico en tiempo real
- Envío directo por WhatsApp

### 📱 Demos Interactivos
1. **Página Informativa** - Empresas y consultoras
2. **Landing Page** - Lanzamiento de productos
3. **Tienda Online** - E-commerce completo
4. **Sistema Web** - Paneles administrativos
5. **Restaurante** - Menú digital y reservas
6. **Negocio Local** - Tiendas y servicios

### 💳 Métodos de Pago
- Transferencia bancaria
- Nequi / Daviplata
- Planes de pago en cuotas

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos modernos con variables CSS
- **JavaScript (ES5)** - Funcionalidad e interactividad
- **Bootstrap 5.3.0** - Framework responsive
- **Bootstrap Icons 1.11.0** - Iconografía
- **Google Fonts (Poppins)** - Tipografía

## 📁 Estructura del Proyecto

```
GioTech_Ingenieria/
│
├── index.html              # Página principal
│
├── css/
│   └── styles.css          # Estilos globales
│
├── js/
│   ├── app.js              # Funcionalidad principal
│   ├── chatbot.js          # Lógica del chatbot
│   └── whatsapp.js         # Integración WhatsApp
│
├── demos/
│   ├── informativa.html    # Demo página informativa
│   ├── landing.html        # Demo landing page
│   ├── tienda.html         # Demo tienda online
│   ├── sistema.html        # Demo sistema web
│   ├── restaurante.html    # Demo restaurante
│   └── negocio.html        # Demo negocio local
│
├── image/
│   ├── logo_1.png          # Logo principal
│   └── logo_2.png          # Logo alternativo
│
└── README.md               # Este archivo
```

## 🚀 Instalación y Uso

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional para desarrollo)

### Instalación

1. **Clonar o descargar el proyecto**
   ```bash
   git clone https://github.com/tu-usuario/giotech-ingenieria.git
   cd giotech-ingenieria
   ```

2. **Abrir en navegador**
   - Opción 1: Doble clic en `index.html`
   - Opción 2: Usar servidor local
     ```bash
     # Con Python 3
     python -m http.server 8000
     
     # Con Node.js (http-server)
     npx http-server
     ```

3. **Acceder al sitio**
   - Directo: `file:///ruta/al/proyecto/index.html`
   - Servidor local: `http://localhost:8000`

## 🎯 Funcionalidades Detalladas

### Navegación
- Menú sticky con efecto de scroll
- Smooth scroll a secciones
- Menú hamburguesa responsive
- Cierre automático en móvil

### Tema Claro/Oscuro
- Botón de cambio de tema en navbar
- Persistencia en localStorage
- Transiciones suaves entre temas
- Iconos dinámicos (sol/luna)

### Cotizador
```javascript
// Uso del cotizador
1. Seleccionar tipo de página
2. Marcar funcionalidades deseadas
3. Agregar descripción (opcional)
4. Ver resumen en tiempo real
5. Enviar solicitud por WhatsApp
```

### Chatbot
```javascript
// Flujo del chatbot
1. Click en botón flotante
2. Saludo de Georgina
3. Selección de tipo de negocio
4. Recomendación personalizada
5. Acciones: Ver demo, Cotizar, WhatsApp
```

### Integración WhatsApp
```javascript
// Mensajes predefinidos
WA_MESSAGES = {
  general: 'Consulta general',
  informativa: 'Demo informativa',
  landing: 'Demo landing',
  tienda: 'Demo tienda',
  sistema: 'Demo sistema',
  restaurante: 'Demo restaurante',
  negocio: 'Demo negocio',
  personalizado: 'Proyecto personalizado'
}
```

## 🎨 Personalización

### Colores
Editar variables CSS en `css/styles.css`:
```css
:root {
  --bg-primary: #0a0f1c;
  --bg-secondary: #0d1526;
  --bg-card: #111827;
  --accent-blue: #00d4ff;
  --accent-green: #00ff95;
  --text-primary: #ffffff;
  --text-secondary: #a0aec0;
}
```

### Número de WhatsApp
Editar en `js/whatsapp.js`:
```javascript
const WA_NUMBER = '573502837223'; // Cambiar por tu número
```

### Contenido
- Textos: Editar directamente en `index.html`
- Imágenes: Reemplazar en carpeta `image/`
- Demos: Modificar archivos en carpeta `demos/`

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Características Responsive
- Grid adaptativo
- Menú hamburguesa en móvil
- Imágenes flexibles
- Tipografía escalable (clamp)
- Chatbot adaptado a pantalla

## 🔧 Mantenimiento

### Actualizar Año en Footer
```javascript
// Automático en js/app.js
document.querySelectorAll('.footer-year').forEach(function(el) {
  el.textContent = new Date().getFullYear();
});
```

### Agregar Nuevo Demo
1. Crear archivo en `demos/nuevo-demo.html`
2. Copiar estructura de demo existente
3. Personalizar contenido y estilos
4. Agregar card en sección demos de `index.html`
5. Agregar opción en chatbot (`js/chatbot.js`)

### Agregar Nueva Funcionalidad al Cotizador
1. Agregar checkbox en `index.html`
2. La función `actualizarResumen()` lo detectará automáticamente

## 🐛 Solución de Problemas

### El chatbot no se abre
- Verificar que `js/chatbot.js` esté cargado
- Revisar consola del navegador (F12)
- Verificar IDs: `chatbotToggle`, `chatbotWindow`

### WhatsApp no funciona
- Verificar número en `js/whatsapp.js`
- Formato correcto: `573502837223` (código país + número)
- Probar en dispositivo móvil

### Tema no persiste
- Verificar localStorage del navegador
- Limpiar caché y cookies
- Verificar función `toggleTheme()` en consola

## 📊 Performance

### Optimizaciones Implementadas
- ✅ CSS minificado
- ✅ Lazy loading de imágenes
- ✅ Intersection Observer para animaciones
- ✅ Código JavaScript optimizado
- ✅ CDN para librerías externas

### Métricas Objetivo
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Lighthouse Score**: > 90

## 🔒 Seguridad

- ✅ HTTPS recomendado en producción
- ✅ Validación de formularios
- ✅ Sanitización de inputs
- ✅ Sin dependencias vulnerables

## 📄 Licencia

Este proyecto es propiedad de **GioTech Ingenieria**.  
Desarrollado por George Moreno.

## 👤 Contacto

- **WhatsApp**: +57 350 283 7223
- **Portafolio**: [https://yorchmoreno.github.io/PORTAFOLIO/](https://yorchmoreno.github.io/PORTAFOLIO/)
- **Email**: Consultar por WhatsApp

## 🙏 Agradecimientos

- Bootstrap Team por el framework
- Bootstrap Icons por la iconografía
- Google Fonts por Poppins
- Unsplash por imágenes de demos

---

**Desarrollado con ❤️ por GioTech Ingenieria**  
© 2026 Todos los derechos reservados
