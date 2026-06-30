# 🚀 GioTech Ingenieria - Soluciones Tecnologicas

![GioTech Ingenieria](image/logo_1.png)

## 📋 Descripcion

Sitio web profesional para **GioTech Ingenieria**, empresa especializada en tres servicios tecnologicos:

1. **Desarrollo Web** — Paginas web profesionales y personalizadas
2. **Camaras de Seguridad** — Instalacion de sistemas de videovigilancia
3. **Soporte Tecnico** — Mantenimiento de equipos, redes y software

El sitio incluye demos interactivos de paginas web, cotizador en linea, chatbot virtual (Georgina) y multiples formas de contacto via WhatsApp.

## ✨ Caracteristicas Principales

### 🎨 Diseno Moderno
- Diseno oscuro (dark mode) profesional
- Animaciones suaves y transiciones fluidas
- Totalmente responsive (movil, tablet, desktop)
- Identidad visual diferenciada por servicio (azul, verde, purpura)

### 🤖 Chatbot Virtual "Georgina"
- Asesora virtual interactiva con 3 flujos de servicio
- Guia personalizada para web, camaras y soporte
- Recomendaciones de demos segun tipo de negocio
- Integracion directa con WhatsApp

### 💰 Cotizador Inteligente
- Seleccion de servicio (web, camaras, soporte)
- Funcionalidades adicionales
- Resumen dinamico en tiempo real
- Envio directo por WhatsApp

### 📱 Demos Interactivos (Desarrollo Web)
1. **Pagina Informativa** — Empresas y consultoras
2. **Landing Page** — Lanzamiento de productos
3. **Tienda Online** — E-commerce completo
4. **Sistema Web** — Paneles administrativos
5. **Restaurante** — Menu digital y reservas
6. **Negocio Local** — Tiendas y servicios

### 📷 Camaras de Seguridad
- Sistemas para negocios y hogares
- Camaras HD / 4K con vision nocturna
- Monitoreo remoto desde celular
- DVR/NVR con grabacion continua

### 🔧 Soporte Tecnico
- Mantenimiento preventivo y correctivo
- Configuracion de redes y WiFi
- Instalacion de software
- Atencion presencial o remota

### 💳 Metodos de Pago
- Nequi
- Daviplata
- Uala

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estructura semantica
- **CSS3** — Estilos con variables CSS y diseño responsive
- **JavaScript (ES5)** — Funcionalidad e interactividad
- **Bootstrap 5.3.0** — Framework responsive
- **Bootstrap Icons 1.11.0** — Iconografia
- **Google Fonts (Poppins)** — Tipografia

## 📁 Estructura del Proyecto

```
GioTech_Ingenieria/
│
├── index.html              # Pagina principal (3 servicios)
├── robots.txt              # Configuracion para buscadores
├── sitemap.xml             # Mapa del sitio para SEO
├── .gitignore              # Archivos excluidos de Git
│
├── css/
│   └── styles.css          # Estilos globales
│
├── js/
│   ├── app.js              # Funcionalidad principal
│   ├── chatbot.js          # Logica del chatbot Georgina
│   ├── cotizador.js        # Logica del cotizador
│   └── whatsapp.js         # Integracion WhatsApp
│
├── demos/
│   ├── informativa.html    # Demo pagina informativa
│   ├── landing.html        # Demo landing page
│   ├── tienda.html         # Demo tienda online
│   ├── sistema.html        # Demo sistema web
│   ├── restaurante.html    # Demo restaurante
│   └── negocio.html        # Demo negocio local
│
├── image/
│   ├── logo_1.png          # Logo principal
│   └── logo_2.png          # Logo alternativo (navbar)
│
└── README.md               # Este archivo
```

## 🚀 Instalacion y Uso

### Requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)

### Instalacion

1. **Clonar o descargar el proyecto**
   ```bash
   git clone https://github.com/YorchMorenola/giotech-ingenieria.git
   cd giotech-ingenieria
   ```

2. **Abrir en navegador**
   - Opcion 1: Doble clic en `index.html`
   - Opcion 2: Usar servidor local
     ```bash
     # Con Python 3
     python -m http.server 8000

     # Con Node.js
     npx http-server
     ```

3. **Acceder al sitio**
   - Directo: `file:///ruta/al/proyecto/index.html`
   - Servidor local: `http://localhost:8000`

## 🎨 Personalizacion

### Colores por servicio
```css
/* Desarrollo Web */  --accent-blue: #00d4ff;
/* Camaras */         --accent-green: #00ff95;
/* Soporte */         color: #a855f7;
```

### Numero de WhatsApp
Editar en `js/whatsapp.js`:
```javascript
var WA_NUMBER = '573502837223';
```

### Contenido
- Textos: Editar directamente en `index.html`
- Imagenes: Reemplazar en carpeta `image/`
- Demos: Modificar archivos en carpeta `demos/`

## 📱 Responsive Design

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Seguridad

- ✅ `rel="noopener noreferrer"` en todos los enlaces externos
- ✅ `aria-label` en botones flotantes
- ✅ `window.open` con parametros seguros
- ✅ Sin dependencias vulnerables
- ✅ HTTPS recomendado en produccion

## 📊 SEO

- ✅ Meta description
- ✅ Open Graph (Facebook/LinkedIn)
- ✅ Twitter Card
- ✅ Canonical URL
- ✅ robots.txt
- ✅ sitemap.xml
- ✅ Preconnect para CDNs

## 👤 Contacto

- **WhatsApp**: +57 350 283 7223
- **Portafolio**: [yorchmoreno.github.io/PORTAFOLIO](https://yorchmoreno.github.io/PORTAFOLIO/)
- **GitHub**: [YorchMorenola](https://github.com/YorchMorenola)

---

**Desarrollado por George Moreno | GioTech Ingenieria**
© 2026 Todos los derechos reservados
