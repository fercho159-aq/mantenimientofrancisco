# Mantenimiento Francisco — Sitio Web

Sitio web estático para **Mantenimiento Francisco**, empresa de construcción y mantenimiento en San Andrés Totoltepec, Ciudad de México.

---

## Estructura del proyecto

```
mantenimientofrancisco/
├── index.html               ← Página de inicio
├── nosotros.html            ← Quiénes somos
├── portafolio.html          ← Galería de trabajos
├── faq.html                 ← Preguntas frecuentes
├── contacto.html            ← Formulario y datos de contacto
├── servicios/
│   ├── plomeria.html        ← Servicio: Plomería
│   ├── electricidad.html    ← Servicio: Electricidad
│   ├── acabados.html        ← Servicio: Acabados y Remodelación
│   └── construccion.html    ← Servicio: Construcción en General
├── css/
│   └── styles.css           ← Hoja de estilos principal
├── js/
│   └── main.js              ← JavaScript (menú, lightbox, FAQ, formulario)
└── imagenes/
    ├── logo/
    │   └── logo.jpeg        ← Logo de la empresa
    └── WhatsApp Unknown .../← Imágenes del portafolio
```

---

## Despliegue en Vercel (recomendado)

### Opción 1 — Desde GitHub (recomendado)

1. **Crear repositorio en GitHub**
   - Entra a [github.com](https://github.com) y crea un repositorio nuevo (ej. `mantenimientofrancisco`)
   - Asegúrate de que sea **público** para Vercel gratuito

2. **Subir el código**
   ```bash
   cd C:\Users\alexi\Desktop\mantenimientofrancisco
   git init
   git add .
   git commit -m "Primer commit: sitio web Mantenimiento Francisco"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/mantenimientofrancisco.git
   git push -u origin main
   ```

3. **Conectar con Vercel**
   - Entra a [vercel.com](https://vercel.com) y regístrate con tu cuenta de GitHub
   - Haz clic en **"Add New Project"**
   - Selecciona tu repositorio `mantenimientofrancisco`
   - En la configuración del proyecto:
     - **Framework Preset:** `Other`
     - **Root Directory:** `./` (dejar en blanco)
     - **Build Command:** (dejar vacío)
     - **Output Directory:** (dejar vacío)
   - Haz clic en **"Deploy"**

4. **¡Listo!** Vercel te dará una URL tipo `mantenimientofrancisco.vercel.app`

### Opción 2 — Arrastrar y soltar en Vercel

1. Entra a [vercel.com/new](https://vercel.com/new)
2. Arrastra la carpeta completa `mantenimientofrancisco` al área de drop
3. Despliega sin configuración adicional

---

## Dominio personalizado (opcional)

Si tienes un dominio propio (ej. `mantenimientofrancisco.com.mx`):

1. En Vercel, ve a tu proyecto → **Settings** → **Domains**
2. Agrega tu dominio y sigue las instrucciones para apuntar los DNS

---

## Actualizar el sitio

Cada vez que hagas cambios y los subas a GitHub, Vercel los despliega automáticamente:

```bash
git add .
git commit -m "Descripción del cambio"
git push
```

---

## Personalización pendiente

- [ ] Conectar el formulario de contacto a un servicio real (recomendado: [Formspree](https://formspree.io) — gratis)
- [ ] Agregar dominio personalizado en Vercel
- [ ] Agregar Google Analytics o Clarity para métricas de visitas
- [ ] Reemplazar reseñas placeholder por reseñas reales de clientes
- [ ] Agregar imágenes "antes y después" en las páginas de servicios

---

## Contacto del negocio

- **WhatsApp:** 55 1197 7522
- **Correo:** mantenimientosfrancisco@gmail.com
- **Ubicación:** San Andrés Totoltepec, Tlalpan, Ciudad de México
