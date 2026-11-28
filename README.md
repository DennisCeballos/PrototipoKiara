# Mis Patitas — demo web

Next.js 15, React 19, TypeScript y Tailwind CSS 3. Requiere Node.js 20 o superior.

## Ejecutar

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. Para verificar tipos: `npm run typecheck`. Para producción: `npm run build` y `npm start`.

## Vistas

- `/#/`: landing, navegación por secciones, invitación.
- `/#/demo`: selector de tres usuarios y panel privado simulado.
- `/#/pet/luna-a1`: perfil público de Luna. Los otros perfiles tienen sus propios identificadores.

La navegación usa hashes para simplificar la demo SPA. Los datos iniciales viven en `app/data.ts`; cambios, estados QR y visitas se guardan en localStorage del navegador. Para restablecer, elimina la clave `mis-patitas-v1` en las herramientas de desarrollo y recarga.

## Personalización

Copia `.env.example` como `.env.local` y configura `NEXT_PUBLIC_FORM_URL` con el enlace de Google Forms. Reinicia el servidor. El botón muestra un aviso mientras no exista URL.

Coloca tus imágenes en `public/images/`. En `app/page.tsx`, reemplaza las instancias de `Placeholder` por `<img src="/images/archivo.jpg" alt="Descripción" className="w-full rounded-2xl object-cover" />` o por Next Image. El componente `Brand` contiene el icono provisional de marca. La paleta se configura en `tailwind.config.ts`.

## Límites de la demo

No hay servidor de datos, autenticación, pagos ni envío real de mensajes. Los teléfonos y usuarios son ficticios. Los botones de contacto simulan sus acciones para evitar contactar a terceros; la ubicación requiere permiso y se obtiene localmente, sin transmitirla. El perfil público omite correo, teléfono, contraseña y contacto alternativo. El QR gráfico codifica el enlace del perfil. Para escanear desde otro dispositivo, publica la demo en una URL accesible (localhost no es accesible desde otro teléfono). El historial registra aperturas del perfil en este navegador, no escaneos verificados de un QR físico. La desactivación y edición solo afectan este navegador; no se sincronizan entre dispositivos. Para uso real se necesita backend, control de acceso y consentimiento para publicar datos.
