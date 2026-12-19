# Dulce + Félix · Nuestra historia

Diario web de pareja construido con React, TypeScript y Vite. Es completamente estático y está preparado para GitHub y Cloudflare Pages.

## Desarrollo

```bash
npm install
npm run dev
```

## Compilación

```bash
npm run build
```

El resultado se genera en `dist/`.

## Cloudflare Pages

Si este directorio `app` es la raíz del repositorio:

- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node.js:** 20 o superior

Si el repositorio contiene la carpeta `app`, usa `cd app && npm run build` como comando de compilación y `app/dist` como directorio de salida.

## Fotografías y datos

- Las portadas de ejemplo están en `public/images/`.
- Desde **Añadir recuerdo** puedes seleccionar fotografías propias; se comprimen antes de guardarse.
- Los cambios se guardan en `localStorage`, por lo que permanecen en el mismo navegador, pero no se sincronizan automáticamente entre dispositivos.
- Usa **Exportar copia** para descargar un archivo JSON e **Importar copia** para restaurarlo en otro navegador. Las copias incluyen las fotografías añadidas desde el formulario.

No se necesitan variables de entorno, claves ni servicios externos.
